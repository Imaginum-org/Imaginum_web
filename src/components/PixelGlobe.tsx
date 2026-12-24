import { useEffect, useRef, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { LAND } from "@/data/land";

/** The canvas is GRID × GRID square tiles; the globe's radius leaves room for the flight arcs. */
const GRID = 68;
const RADIUS = 28.5;
const MID = GRID / 2;

const RAD = Math.PI / 180;
/** The camera looks down on 16°N, with the axis leaning a little. */
const TILT = 16 * RAD;
const LEAN = -14 * RAD;
/** Degrees per second: one turn takes a little over a minute. */
const SPIN = 5.5;
const FRAME = 1000 / 24;

const HOME: LonLat = [78, 22];
const PORTS: LonLat[] = [[-122, 37], [-74, 41], [0, 51], [13, 52], [55, 25], [104, 1], [140, 36], [151, -34], [-47, -23], [37, -1], [18, -34], [28, 41]];
const FLIGHT = 2600;
const TRAIL = 16;

type LonLat = [number, number];
type Vec = [number, number, number];

/** 4×4 Bayer matrix: shades the globe with dithering, like an old console. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => v / 16 - 0.5);

interface Tile {
  x: number;
  y: number;
  row: number;
  lon: number;
  land: number;
  sea: number;
  /** 0–1: when this tile drops in during the entrance. */
  order: number;
}

/** Every tile on the disc, with the latitude, base longitude and light it always has. */
const TILES: Tile[] = (() => {
  const out: Tile[] = [];
  const light = [-0.52, 0.55, 0.65];
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const sx = (x + 0.5 - MID) / RADIUS;
      const sy = -(y + 0.5 - MID) / RADIUS;
      const d = sx * sx + sy * sy;
      if (d > 1) continue;
      const sz = Math.sqrt(1 - d);
      const lit = sx * light[0] + sy * light[1] + sz * light[2] + BAYER[(y % 4) * 4 + (x % 4)] * 0.34;
      // Undo the lean, then the tilt, to get back to latitude and longitude
      const ux = sx * Math.cos(LEAN) + sy * Math.sin(LEAN);
      const uy = -sx * Math.sin(LEAN) + sy * Math.cos(LEAN);
      const gy = uy * Math.cos(TILT) + sz * Math.sin(TILT);
      const gz = sz * Math.cos(TILT) - uy * Math.sin(TILT);
      const lat = Math.asin(Math.max(-1, Math.min(1, gy))) / RAD;
      out.push({
        x,
        y,
        row: Math.min(89, Math.floor((90 - lat) / 2)),
        lon: Math.atan2(ux, gz) / RAD,
        land: lit > 0.42 ? 1 : lit > 0.08 ? 0.74 : 0.42,
        sea: lit > 0.62 ? 0.3 : lit > 0.25 ? 0.2 : 0.12,
        order: (y / GRID) * 0.62 + (((x * 73 + y * 151) % 97) / 97) * 0.38,
      });
    }
  }
  return out;
})();

const isLand = (row: number, lon: number) => {
  const col = Math.floor(((((lon + 180) % 360) + 360) % 360) / 2);
  return (parseInt(LAND[row][col >> 2], 16) >> (3 - (col & 3))) & 1;
};

const toVec = ([lon, lat]: LonLat): Vec => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];

/** Where a point lands on the tile grid when longitude `centre` faces us; null when it's behind the globe. */
function project([x0, y0, z0]: Vec, centre: number): [number, number] | null {
  const c = centre * RAD;
  const x1 = x0 * Math.cos(c) - z0 * Math.sin(c);
  const z1 = x0 * Math.sin(c) + z0 * Math.cos(c);
  const y2 = y0 * Math.cos(TILT) - z1 * Math.sin(TILT);
  const z2 = y0 * Math.sin(TILT) + z1 * Math.cos(TILT);
  const x3 = x1 * Math.cos(LEAN) - y2 * Math.sin(LEAN);
  const y3 = x1 * Math.sin(LEAN) + y2 * Math.cos(LEAN);
  if (z2 < 0 && x3 * x3 + y3 * y3 < 1) return null;
  return [Math.floor(MID + x3 * RADIUS), Math.floor(MID - y3 * RADIUS)];
}

/** A point `t` of the way along the arc from home to `to`, lifted off the surface. */
function along(to: Vec, t: number): Vec {
  const from = toVec(HOME);
  const angle = Math.acos(Math.min(1, from[0] * to[0] + from[1] * to[1] + from[2] * to[2]));
  const a = Math.sin((1 - t) * angle) / Math.sin(angle);
  const b = Math.sin(t * angle) / Math.sin(angle);
  const lift = 1 + Math.sin(Math.PI * t) * (0.05 + angle * 0.075);
  return [0, 1, 2].map((i) => (from[i] * a + to[i] * b) * lift) as Vec;
}

/**
 * The world in the site's own square tiles, spinning slowly. India glows, and
 * every couple of seconds something ships from it. Drag to spin it yourself.
 */
export default function PixelGlobe({ ready, className }: { ready: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const spin = useRef({ centre: 108, speed: -SPIN, held: false, lastX: 0, lastT: 0 });

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !ready) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = spin.current;
    let unit = 0;
    let frame = 0;
    let last = 0;
    let onScreen = true;
    const start = performance.now();
    const flights: { to: Vec; at: number }[] = [];
    let nextFlight = start + 2000;
    let port = 0;

    const cell = (x: number, y: number, size = 1) => {
      const gap = Math.max(1, Math.round(unit * 0.16));
      ctx.fillRect(x * unit, y * unit, unit * size - gap, unit * size - gap);
    };
    /** A square ring that grows out of a tile: a ping. */
    const ping = (p: [number, number] | null, t: number, color: string) => {
      if (!p || t < 0 || t > 1) return;
      const r = 1 + Math.floor(t * 3.5);
      ctx.fillStyle = color;
      ctx.globalAlpha = (1 - t) * 0.9;
      for (let i = -r; i <= r; i++) {
        cell(p[0] + i, p[1] - r);
        cell(p[0] + i, p[1] + r);
        if (Math.abs(i) < r) {
          cell(p[0] - r, p[1] + i);
          cell(p[0] + r, p[1] + i);
        }
      }
    };

    const draw = (now: number) => {
      const built = still ? 1 : Math.min(1, (now - start) / 1500);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const t of TILES) {
        if (t.order > built) continue;
        const land = isLand(t.row, t.lon + s.centre);
        ctx.fillStyle = land ? "#ffffff" : "#9fb0ff";
        ctx.globalAlpha = land ? t.land : t.sea;
        cell(t.x, t.y);
      }
      if (built < 1) return;

      const home = project(toVec(HOME), s.centre);
      if (!still) {
        ping(home, ((now - start) % 2000) / 1400, "#ffd166");
        for (const f of flights) {
          const t = (now - f.at) / FLIGHT;
          for (let i = TRAIL; i >= 0; i--) {
            const u = t - i * 0.016;
            if (u < 0 || u > 1) continue;
            const p = project(along(f.to, u), s.centre);
            if (!p) continue;
            ctx.fillStyle = i === 0 ? "#ffffff" : "#ffd166";
            ctx.globalAlpha = i === 0 ? 1 : 0.95 * (1 - i / (TRAIL + 1));
            cell(p[0], p[1]);
          }
          ping(project(f.to, s.centre), (now - f.at - FLIGHT) / 800, "#ffffff");
        }
      }
      if (home) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#ffd166";
        cell(home[0], home[1]);
        cell(home[0] + 1, home[1]);
        cell(home[0], home[1] + 1);
        cell(home[0] + 1, home[1] + 1);
      }
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const dt = now - last;
      if (dt < FRAME) return;
      last = now;
      if (!s.held) {
        // A flick keeps its momentum, then settles back to the steady turn
        s.speed += (-SPIN - s.speed) * Math.min(1, dt / 900);
        s.centre += (s.speed * Math.min(dt, 100)) / 1000;
      }
      if (now > nextFlight) {
        flights.push({ to: toVec(PORTS[port]), at: now });
        port = (port + 5) % PORTS.length;
        nextFlight = now + 1700;
        if (now - flights[0].at > FLIGHT + 900) flights.shift();
      }
      draw(now);
    };

    const run = () => {
      cancelAnimationFrame(frame);
      if (onScreen && !still) frame = requestAnimationFrame(loop);
    };
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const next = Math.max(2, Math.round((canvas.clientWidth * dpr) / GRID));
      if (next === unit) return;
      unit = next;
      canvas.width = canvas.height = unit * GRID;
      draw(performance.now());
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      run();
    });
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, [ready]);

  const grab = (e: PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    Object.assign(spin.current, { held: true, speed: 0, lastX: e.clientX, lastT: e.timeStamp });
  };
  const drag = (e: PointerEvent<HTMLCanvasElement>) => {
    const s = spin.current;
    if (!s.held) return;
    const turn = -((e.clientX - s.lastX) / ((e.currentTarget.clientWidth * RADIUS) / GRID)) / RAD;
    const dt = Math.max(8, e.timeStamp - s.lastT);
    s.centre += turn;
    s.speed = Math.max(-260, Math.min(260, (turn / dt) * 1000));
    s.lastX = e.clientX;
    s.lastT = e.timeStamp;
  };
  const release = () => {
    spin.current.held = false;
  };

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="A spinning pixel globe. Imaginum's home in India is lit up, with launches flying out across the world."
      className={cn("block aspect-square touch-pan-y select-none", className)}
      onPointerDown={grab}
      onPointerMove={drag}
      onPointerUp={release}
      onPointerCancel={release}
    />
  );
}
