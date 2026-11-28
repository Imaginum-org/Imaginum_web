/**
 * Site-wide pixel cursors, drawn as tiny pixel art (2 screen px per pixel):
 * a shaded arrow with a pixel drop shadow, and a pixel pointing hand for
 * anything clickable.
 *
 * Grid chars: O = outline, F = fill, H = highlight, S = shade, . = empty.
 */
const ARROW_SHAPE = ["1000000", "1100000", "1110000", "1111000", "1111100", "1111110", "1111000", "1001100", "0000110"];

/** Outline the arrow shape and shade its left edge. */
const ARROW: string[] = (() => {
  const w = ARROW_SHAPE[0].length + 2;
  const h = ARROW_SHAPE.length + 2;
  const on = (x: number, y: number) => ARROW_SHAPE[y - 1]?.[x - 1] === "1";
  return Array.from({ length: h }, (_, y) =>
    Array.from({ length: w }, (_, x) => {
      if (on(x, y)) return !on(x - 1, y) ? "H" : "F";
      const near = [-1, 0, 1].some((dx) => [-1, 0, 1].some((dy) => on(x + dx, y + dy)));
      return near ? "O" : ".";
    }).join(""),
  );
})();

const HAND = [
  "...OO......",
  "..OHFO.....",
  "..OHFO.....",
  "..OHFOOOOO.",
  "OOOHFOFFFSO",
  "OHFFFFFFFSO",
  "OHFFFFFFFSO",
  ".OFFFFFFFSO",
  ".OFFFFFFSO.",
  "..OFFFFFSO.",
  "..OFFFFFSO.",
  "..OOOOOOOO.",
];

function svg(grid: string[], palette: Record<string, string>, hotspot: [number, number]) {
  const px = 2;
  const w = grid[0].length + 1; // +1 for the drop shadow
  const h = grid.length + 1;
  const filled = (x: number, y: number) => (grid[y]?.[x] ?? ".") !== ".";
  let rects = "";
  // Pixel drop shadow, one pixel down-right
  grid.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c !== "." && !filled(x + 1, y + 1)) rects += `<rect x="${x + 1}" y="${y + 1}" width="1" height="1" fill="rgba(3,8,69,0.28)"/>`;
    }),
  );
  grid.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c !== ".") rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${palette[c]}"/>`;
    }),
  );
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * px}" height="${h * px}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${rects}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(markup)}") ${hotspot[0]} ${hotspot[1]}`;
}

export function installPixelCursor() {
  if (typeof window === "undefined" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const arrow = svg(ARROW, { O: "#ffffff", F: "#0a1a9c", H: "#3a55ff" }, [2, 2]);
  const hand = svg(HAND, { O: "#06106e", F: "#ffffff", H: "#ffffff", S: "#c9d2ff" }, [7, 1]);
  const style = document.createElement("style");
  style.textContent = `
    html, body { cursor: ${arrow}, auto; }
    a, button, [role="button"], summary, select, label[for], .cursor-pointer { cursor: ${hand}, pointer !important; }
    input, textarea { cursor: text; }
    button:disabled { cursor: ${arrow}, not-allowed !important; }
  `;
  document.head.appendChild(style);
}

/** Every .key bottoms out for a beat on click/Enter, even on a quick tap. */
export function installKeyPress() {
  if (typeof window === "undefined") return;
  const press = (el: Element | null) => {
    const key = el?.closest(".key") as HTMLElement | null;
    if (!key) return;
    key.dataset.pressed = "true";
    window.setTimeout(() => (key.dataset.pressed = "false"), 110);
  };
  window.addEventListener("pointerdown", (e) => press(e.target as Element), { passive: true });
  window.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && press(document.activeElement));
}
