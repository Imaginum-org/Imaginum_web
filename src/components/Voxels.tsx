import { useEffect, useRef, useState } from "react";
import { INK, type Model } from "@/data/voxels";
import { useIntroDone } from "@/lib/intro";
import { cn } from "@/lib/utils";

/**
 * A sculpture made of small cubes that keeps rebuilding itself: on the home
 * page an idea becomes a product, and the product ships. The graphics card
 * does all the moving (one draw call a frame), and it stops when off screen.
 */

/** How long each model stands, and how long the cubes take to become the next. */
const HOLD = 2800;
const MORPH = 1700;
/** The canvas is larger than its box, so cubes in flight aren't cut off. */
const BLEED = 0.24;
/** Cubes from the middle of the box to its edge. */
const REACH = 17;
const MAX_PIXELS = 1100;

const VERTEX = `#version 300 es
precision highp float;
in vec3 corner, normal;
in vec4 from, to, inkFrom, inkTo;
in vec2 seed;
uniform float t, time, scale;
uniform vec3 turn, mouse;
out vec3 tint;
out vec2 spot;

vec2 rot(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
vec3 face(vec3 v) { v.xy = rot(v.xy, turn.z); v.xz = rot(v.xz, turn.x); v.yz = rot(v.yz, turn.y); return v; }

void main() {
  // Each cube leaves in its own time, from the ground up
  float k = clamp(t * 1.75 - seed.x * 0.75, 0.0, 1.0);
  float e = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
  float fly = sin(3.14159 * e);
  vec4 ink = mix(inkFrom, inkTo, smoothstep(0.35, 0.65, e));
  vec3 c = mix(from.xyz, to.xyz, e);
  c.xz = rot(c.xz * (1.0 + fly * (0.25 + seed.y * 0.7)), fly * (0.5 + seed.y));
  c.y += fly * (seed.y - 0.42) * 13.0;
  float size = mix(from.w, to.w, e) * (1.0 - 0.3 * fly);
  if (ink.a > 0.95) {
    float f = 0.5 + 0.5 * sin(time * 17.0 + seed.y * 60.0);
    size *= 0.62 + 0.42 * f;
    c.y -= f * 0.7;
  }

  // Tumble in flight, then turn with the model
  vec3 p = corner * size, n = normal;
  spot = abs(n.x) > 0.5 ? corner.yz : abs(n.y) > 0.5 ? corner.xz : corner.xy;
  float spin = fly * (2.0 + seed.y * 3.0);
  p.yz = rot(p.yz, spin); n.yz = rot(n.yz, spin);
  p.xy = rot(p.xy, spin * 0.6); n.xy = rot(n.xy, spin * 0.6);
  c = face(c); p = face(p); n = face(n);

  // Cubes make way for the pointer
  vec2 away = c.xy - mouse.xy;
  float push = mouse.z * exp(-dot(away, away) / 16.0);
  c.xy += normalize(away + 0.001) * push * 2.6;
  c.z += push * (3.0 + seed.y * 6.0);

  vec3 v = c + p;
  float w = 1.0 - v.z / 95.0;
  gl_Position = vec4(v.xy * scale, -v.z / 70.0 * w, w);

  float light = clamp(dot(n, normalize(vec3(-0.38, 0.62, 0.72))), 0.0, 1.0);
  vec3 lit = ink.rgb * mix(vec3(0.36, 0.42, 0.86), vec3(1.0), smoothstep(0.05, 0.66, light));
  tint = mix(lit, ink.rgb, min(1.0, ink.a * 1.15));
  // What's further away sinks into the page's blue
  tint = mix(tint, vec3(0.05, 0.12, 0.66), smoothstep(3.0, -16.0, c.z) * 0.55 * (1.0 - ink.a));
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 tint;
in vec2 spot;
out vec4 color;
void main() {
  // The seam around each cube: drawn on, so you can't see through the cracks
  float d = 0.5 - max(abs(spot.x), abs(spot.y));
  float seam = 1.0 - smoothstep(0.025, 0.025 + max(fwidth(d), 0.02), d);
  color = vec4(mix(tint, tint * vec3(0.52, 0.6, 0.9), seam * 0.75), 1.0);
}`;

/** A cube's 36 corners, each with the direction its side faces. */
const CUBE = (() => {
  const out: number[] = [];
  for (let axis = 0; axis < 3; axis++)
    for (const s of [-0.5, 0.5]) {
      const quad = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
      if (s < 0) quad.reverse();
      for (const [a, b] of quad) {
        const p = [0, 0, 0];
        p[axis] = s;
        p[(axis + 1) % 3] = a;
        p[(axis + 2) % 3] = b;
        const n = [0, 0, 0];
        n[axis] = s * 2;
        out.push(...p, ...n);
      }
    }
  return new Float32Array(out);
})();

/** The same noise every time, so the sculpture never depends on luck. */
const noise = (i: number) => {
  const v = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};

/** Packs every model into one table with the same number of cubes; row 0 is empty space. */
function pack(models: readonly Model[]) {
  const n = Math.max(...models.map((m) => m.cubes.length));
  const place = new Float32Array((models.length + 1) * n * 4);
  const ink = new Uint8Array((models.length + 1) * n * 4);
  const seed = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    seed.set([Math.min(1, (i / n) * 0.72 + noise(i) * 0.28), noise(i + 9999)], i * 2);
    const a = noise(i + 333) * Math.PI * 2;
    const r = 12 + noise(i + 777) * 14;
    place.set([Math.cos(a) * r, -20 + noise(i + 555) * 26, Math.sin(a) * r, 0], i * 4);
    ink.set([255, 255, 255, 0], i * 4);
  }
  models.forEach((m, row) => {
    const cubes = m.cubes.map((c, i) => ({ c, rank: c[1] + noise(i) * 5 })).sort((a, b) => a.rank - b.rank);
    let last = -1;
    for (let i = 0; i < n; i++) {
      const j = Math.floor((i * cubes.length) / n);
      const [x, y, z, k, size] = cubes[j].c;
      const at = ((row + 1) * n + i) * 4;
      // Cubes this model doesn't need hide inside a neighbour
      place.set([x, y, z, j === last ? 0 : size], at);
      ink.set(INK[k], at);
      last = j;
    }
  });
  return { n, place, ink, seed };
}

function link(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Sets the scene up on a canvas; null when this browser can't. */
function stage(canvas: HTMLCanvasElement, models: readonly Model[]) {
  const context = (strict: boolean) => canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power", failIfMajorPerformanceCaveat: strict }) as WebGL2RenderingContext | null;
  // No graphics card: still draw it, but only as a still picture
  const fast = context(true);
  const gl = fast ?? context(false);
  const program = gl && link(gl);
  if (!gl || !program) return null;
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);

  const { n, place, ink, seed } = pack(models);
  const buffer = (data: AllowSharedBufferSource) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return b;
  };
  const read = (b: WebGLBuffer, name: string, size: number, type: number, stride: number, offset: number, each: number) => {
    const at = gl.getAttribLocation(program, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, size, type, type === gl.UNSIGNED_BYTE, stride, offset);
    gl.vertexAttribDivisor(at, each);
  };
  const cube = buffer(CUBE);
  read(cube, "corner", 3, gl.FLOAT, 24, 0, 0);
  read(cube, "normal", 3, gl.FLOAT, 24, 12, 0);
  read(buffer(seed), "seed", 2, gl.FLOAT, 8, 0, 1);
  const places = buffer(place);
  const inks = buffer(ink);
  const u = Object.fromEntries(["t", "time", "scale", "turn", "mouse"].map((k) => [k, gl.getUniformLocation(program, k)]));

  return {
    still: !fast,
    /** Row 0 is empty space, row 1 the first model. */
    between(from: number, to: number) {
      read(places, "from", 4, gl.FLOAT, 16, from * n * 16, 1);
      read(places, "to", 4, gl.FLOAT, 16, to * n * 16, 1);
      read(inks, "inkFrom", 4, gl.UNSIGNED_BYTE, 4, from * n * 4, 1);
      read(inks, "inkTo", 4, gl.UNSIGNED_BYTE, 4, to * n * 4, 1);
    },
    draw(t: number, time: number, turn: readonly number[], mouse: readonly number[]) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(u.t, t);
      gl.uniform1f(u.time, time);
      gl.uniform1f(u.scale, 1 / (REACH * (1 + BLEED * 2)));
      gl.uniform3f(u.turn, turn[0], turn[1], turn[2]);
      gl.uniform3f(u.mouse, mouse[0], mouse[1], mouse[2]);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, n);
    },
    end: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
}

export default function Voxels({ models, title, className, captionClassName }: { models: readonly Model[]; title: string; className?: string; captionClassName?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const ready = useIntroDone();
  const begun = useRef(ready);
  const go = useRef<(i: number) => void>(() => {});
  const [shown, setShown] = useState(0);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    begun.current = ready;
  }, [ready]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const canvas = document.createElement("canvas");
    canvas.style.cssText = `position:absolute;pointer-events:none;inset:${-BLEED * 100}%;width:${100 + BLEED * 200}%;height:${100 + BLEED * 200}%`;
    canvas.setAttribute("aria-hidden", "true");
    el.append(canvas);
    const scene = stage(canvas, models);
    if (!scene) {
      canvas.remove();
      setPlain(true);
      return;
    }

    const still = scene.still || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let onScreen = false;
    let last = 0;
    /** Our own clock: it stops while the sculpture is off screen. */
    let clock = 0;
    let since = 0;
    let from = 0;
    let to = 1;
    let t = 0;
    let lean = models[0].lean ?? 0;
    let wanted: number | null = null;
    const spin = { angle: 0, speed: 0, held: false, x: 0 };
    const look = { x: 0, y: 0, tx: 0, ty: 0 };
    const mouse = { x: 0, y: 0, on: 0, over: false };

    const become = (row: number) => {
      from = to;
      to = row;
      t = 0;
      since = clock;
      scene.between(from, to);
      setShown(row - 1);
    };
    const paint = () => {
      const turned = t < 1 && !still ? t * t * (3 - 2 * t) * Math.PI * 2 : 0;
      const yaw = 0.4 + Math.sin(clock * 0.6) * 0.3 + turned + spin.angle + look.x * 0.35;
      const pitch = 0.3 + Math.sin(clock * 0.43) * 0.05 + look.y * 0.18;
      scene.draw(still ? 1 : t, clock, [yaw, pitch, lean + Math.sin(clock * 0.9) * 0.02], [mouse.x, mouse.y, still ? 0 : mouse.on]);
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!begun.current) return;
      clock += dt;
      const ease = 1 - Math.exp(-dt * 5);
      t = Math.min(1, t + (dt * 1000) / MORPH);
      lean += ((models[to - 1].lean ?? 0) - lean) * ease;
      look.x += (look.tx - look.x) * ease;
      look.y += (look.ty - look.y) * ease;
      mouse.on += ((mouse.over && !spin.held ? 1 : 0) - mouse.on) * ease;
      if (!spin.held) {
        spin.angle += spin.speed * dt;
        spin.speed *= Math.exp(-dt * 2.2);
        // Drift back to the front, the short way round
        const home = Math.round(spin.angle / (Math.PI * 2)) * Math.PI * 2;
        if (Math.abs(spin.speed) < 0.6) spin.angle += (home - spin.angle) * (1 - Math.exp(-dt * 1.1));
      }
      if (t >= 1 && !spin.held) {
        if (wanted !== null) {
          const next = wanted;
          wanted = null;
          if (next !== to) become(next);
        } else if ((clock - since) * 1000 > MORPH + HOLD && models.length > 1) become((to % models.length) + 1);
      }
      paint();
    };

    const run = () => {
      cancelAnimationFrame(frame);
      if (still) paint();
      else if (onScreen) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    go.current = (i) => {
      if (still) {
        become(i + 1);
        lean = models[i].lean ?? 0;
        paint();
      } else wanted = i + 1;
    };

    const size = new ResizeObserver(() => {
      const css = el.offsetWidth * (1 + BLEED * 2);
      const px = Math.round(Math.min(MAX_PIXELS, css * Math.min(2, window.devicePixelRatio || 1)));
      if (!px || canvas.width === px) return;
      canvas.width = canvas.height = px;
      paint();
    });
    const view = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      run();
    });

    /** Pointer position in cubes, measured from the middle. */
    const locate = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width - 0.5) * 2 * REACH, (0.5 - (e.clientY - r.top) / r.height) * 2 * REACH];
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        look.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        look.ty = (e.clientY / window.innerHeight - 0.5) * 2;
        [mouse.x, mouse.y] = locate(e);
        mouse.over = Math.hypot(mouse.x, mouse.y) < REACH;
      }
      if (!spin.held) return;
      const dx = (e.clientX - spin.x) * 0.011;
      spin.angle += dx;
      spin.speed = dx * 40;
      spin.x = e.clientX;
    };
    const down = (e: PointerEvent) => {
      spin.held = true;
      spin.x = e.clientX;
      spin.speed = 0;
      el.setPointerCapture(e.pointerId);
    };
    const up = () => {
      spin.held = false;
    };

    scene.between(from, to);
    if (still) t = 1;
    size.observe(el);
    view.observe(el);
    window.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    const lost = () => {
      cancelAnimationFrame(frame);
      setPlain(true);
    };
    canvas.addEventListener("webglcontextlost", lost);

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      window.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      canvas.removeEventListener("webglcontextlost", lost);
      scene.end();
      canvas.remove();
    };
  }, [models]);

  return (
    <div className={cn("voxels select-none", className)}>
      <div ref={box} role="img" aria-label={`${title}: ${models.map((m) => m.name).join(", ")}`} className="relative aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing">
        {/* Warm light around whatever is lit: the filament, the engine */}
        {!plain && models.map((m, i) => m.halo && <span key={m.name} aria-hidden className={cn("pointer-events-none absolute rounded-full transition-opacity duration-1000", ready && i === shown ? "opacity-100 delay-500" : "opacity-0")} style={{ background: "radial-gradient(closest-side, rgba(255,209,102,0.42), rgba(255,170,80,0.12) 55%, transparent)", left: `${m.halo[0]}%`, top: `${m.halo[1]}%`, width: `${m.halo[2]}%`, aspectRatio: "1", translate: "-50% -50%" }} />)}
        {plain && <img src="/rocket.webp" alt="" className="size-full object-contain" />}
      </div>
      {!plain && (
        <div className={cn("relative flex items-center justify-center gap-3 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0", captionClassName)}>
          <div className="flex">
            {models.map((m, i) => (
              <button key={m.name} type="button" aria-label={`Show: ${m.name}`} aria-current={i === shown || undefined} onClick={() => go.current(i)} className="group grid h-7 w-[18px] place-items-center">
                <span className={cn("size-[7px] transition-colors duration-300 group-hover:bg-white", i === shown ? "bg-white" : "bg-white/30")} />
              </button>
            ))}
          </div>
          <span key={shown} className="voxel-name min-w-[9.5em] font-mono text-[12.5px] uppercase tracking-[0.14em] text-white/90">
            {models[shown].name}
          </span>
        </div>
      )}
    </div>
  );
}
