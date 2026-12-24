import { motion } from "framer-motion";
import { EASE } from "./ui/motion";
import { IM_MASK } from "./Pixel";
import { useFestive } from "./Festive";

/**
 * IMAGINUM, drawn from the logo: the word opens with the iM mark itself and
 * the other letters are cut the same way, with four-pixel stems, stepped
 * corners and the shaded fold ("o") on the right leg.
 */
const FOLD_LEG = "XXXX......oXXX";
const A = ["...XXXXXXXX...", "..XXXXXXXXXX..", ".XXXXXXXXXXXX.", "XXXXXXXXXXXXXX", ...Array(4).fill("XXXX......XXXX"), "XXXXXXXXXXXXXX", "XXXXXXXXXXXXXX", "XXXXXXXXXXXXXX", ...Array(4).fill(FOLD_LEG)];
const G = ["...XXXXXXXXXX", "..XXXXXXXXXXX", ".XXXXXXXXXXXX", "XXXXXXXXXXXXX", "XXXX.........", "XXXX.........", "XXXX..XXXXXXX", "XXXX..XXXXXXX", "XXXX..XXXXXXX", "XXXX.....oXXX", "XXXX.....oXXX", "XXXXXXXXXXXXX", ".XXXXXXXXXXXX", "..XXXXXXXXXXX", "...XXXXXXXXXX"];
const I = ["..XX", ".XXX", ...Array(13).fill("XXXX")];
const N = ["XXX.......XXXX", "XXXX......XXXX", "XXXXX.....XXXX", "XXXXXX....XXXX", "XXXXXXX...XXXX", "XXXXXXXX..XXXX", "XXXXXXXXX.XXXX", "XXXXXXXXXXXXXX", "XXXX.XXXXXXXXX", "XXXX..XXXXXXXX", "XXXX...XXXXXXX", "XXXX....XXXXXX", "XXXX.....XXXXX", FOLD_LEG, FOLD_LEG];
const U = [...Array(4).fill("XXXX......XXXX"), ...Array(6).fill(FOLD_LEG), "XXXXXXXXXXXXXX", "XXXXXXXXXXXXXX", ".XXXXXXXXXXXX.", "..XXXXXXXXXX..", "...XXXXXXXX..."];
const M = IM_MASK.slice(4);

const HEIGHT = IM_MASK.length;
const GAP = 3;

/** Merges each row's runs of `c` into one path, `top` pixels down. */
function trace(mask: string[], c: string, top: number) {
  let d = "";
  mask.forEach((row, y) => {
    for (const run of row.matchAll(new RegExp(`${c}+`, "g"))) d += `M${run.index} ${y + top}h${run[0].length}v1h-${run[0].length}z`;
  });
  return d;
}

/** Snow for every upward-facing edge, in half pixels: `depth` 0 is the first dusting, 1 the second layer. */
function snow(mask: string[], depth: 0 | 1, seed: number, top: number) {
  let d = "";
  const solid = (x: number, y: number) => (mask[y]?.[x] ?? ".") !== ".";
  mask.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (!solid(x, y) || solid(x, y - 1)) {
        x++;
        continue;
      }
      const from = x;
      while (x < row.length && solid(x, y) && !solid(x, y - 1)) x++;
      const halves = (x - from) * 2;
      for (let i = 0; i < halves; i++) {
        const edge = Math.min(i, halves - 1 - i);
        const r = Math.abs(Math.sin((from * 2 + i) * 12.9 + y * 7.3 + seed) * 43758.5) % 1;
        const left = from + i / 2;
        if (depth === 0) d += `M${left} ${y + top - 0.5}h.5v${r > 0.45 && edge > 0 ? 1 : 0.5}h-.5z`;
        else if (edge > 1 && r > 0.25) d += `M${left} ${y + top - 1}h.5v.5h-.5z`;
      }
    }
  });
  return d;
}

const LETTERS = (() => {
  let x = 0;
  return [IM_MASK, A, G, I, N, U, M].map((mask, i) => {
    const top = HEIGHT - mask.length;
    const letter = { x, body: trace(mask, "X", top), fold: trace(mask, "o", top), snow: [snow(mask, 0, i, top), snow(mask, 1, i, top)] };
    x += mask[0].length + GAP;
    return letter;
  });
})();
const WIDTH = [IM_MASK, A, G, I, N, U, M].reduce((w, m) => w + m[0].length + GAP, -GAP);

/** The letters climb up from behind the footer line, one after another. In December, snow settles on them. */
export default function Wordmark() {
  const festive = useFestive();
  return (
    <motion.svg
      viewBox={`0 -2 ${WIDTH} ${HEIGHT + 2}`}
      className="block h-auto w-full"
      role="img"
      aria-label="Imaginum"
      shapeRendering="crispEdges"
      initial="below"
      whileInView="up"
      viewport={{ once: true, amount: 0.25 }}
    >
      <defs>
        <linearGradient id="wordmark" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={HEIGHT}>
          <stop offset="0.1" stopColor="#c6d0ff" />
          <stop offset="1" stopColor="#3f59f5" />
        </linearGradient>
      </defs>
      {LETTERS.map((l, i) => (
        <g key={i} transform={`translate(${l.x} 0)`}>
          <motion.g variants={{ below: { y: HEIGHT + 2 }, up: { y: 0, transition: { duration: 0.9, ease: EASE, delay: 0.1 + i * 0.07 } } }}>
            <path d={l.body} fill="url(#wordmark)" />
            <path d={l.fold} fill="url(#wordmark)" opacity={0.45} />
            {festive &&
              l.snow.map((d, layer) => (
                <motion.path
                  key={layer}
                  d={d}
                  fill="#ffffff"
                  variants={{ below: { opacity: 0 }, up: { opacity: 1, transition: { duration: 0.6, delay: 1.6 + layer * 1.6 + i * 0.12 } } }}
                />
              ))}
          </motion.g>
        </g>
      ))}
    </motion.svg>
  );
}
