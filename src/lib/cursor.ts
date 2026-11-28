/**
 * Site-wide pixel cursor: the same chunky arrow used as an object on the page
 * (7x9 big pixels), with a 1-pixel outline so it reads on blue and on white.
 * Over links and buttons the colors invert.
 */
const SHAPE = ["1000000", "1100000", "1110000", "1111000", "1111100", "1111110", "1111000", "1001100", "0000110"];

function svg(fill: string, outline: string) {
  const px = 3; // each big pixel = 3 screen px, crisp at any zoom
  const w = SHAPE[0].length + 2;
  const h = SHAPE.length + 2;
  const on = (x: number, y: number) => SHAPE[y - 1]?.[x - 1] === "1";
  const rect = (x: number, y: number, c: string) => `<rect x="${x}" y="${y}" width="1" height="1" fill="${c}"/>`;
  let rects = "";
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (on(x, y)) rects += rect(x, y, fill);
      else if ([-1, 0, 1].some((dx) => [-1, 0, 1].some((dy) => on(x + dx, y + dy)))) rects += rect(x, y, outline);
    }
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * px}" height="${h * px}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${rects}</svg>`;
  // Hotspot = tip of the arrow (first fill pixel, just inside the outline)
  return `url("data:image/svg+xml,${encodeURIComponent(markup)}") ${px} ${px}`;
}

export function installPixelCursor() {
  if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) return;
  const arrow = svg("#0a1a9c", "#ffffff");
  const hover = svg("#ffffff", "#0a1a9c");
  const style = document.createElement("style");
  style.textContent = `
    html, body { cursor: ${arrow}, auto; }
    a, button, [role="button"], summary, select, label[for], .cursor-pointer { cursor: ${hover}, pointer !important; }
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
    window.setTimeout(() => (key.dataset.pressed = "false"), 90);
  };
  window.addEventListener("pointerdown", (e) => press(e.target as Element), { passive: true });
  window.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && press(document.activeElement));
}
