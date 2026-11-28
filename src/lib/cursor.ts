/**
 * Site-wide pixel cursor. "O" = outline, "F" = fill.
 * Default: cobalt arrow with a white outline (visible on blue and white).
 * Over links/buttons: inverted, a white arrow with a cobalt outline.
 */
const ARROW = [
  "O...........",
  "OO..........",
  "OFO.........",
  "OFFO........",
  "OFFFO.......",
  "OFFFFO......",
  "OFFFFFO.....",
  "OFFFFFFO....",
  "OFFFFFFFO...",
  "OFFFFFFFFO..",
  "OFFFFFOOOOO.",
  "OFFOFFO.....",
  "OFO.OFFO....",
  "OO..OFFO....",
  "O....OFFO...",
  ".....OFFO...",
  "......OO....",
];

function svg(fill: string, outline: string) {
  const scale = 1.75;
  const rects = ARROW.flatMap((row, y) =>
    [...row].map((c, x) => (c === "O" || c === "F" ? `<rect x="${x}" y="${y}" width="1" height="1" fill="${c === "O" ? outline : fill}"/>` : "")),
  ).join("");
  const w = Math.round(12 * scale);
  const h = Math.round(17 * scale);
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 12 17" shape-rendering="crispEdges">${rects}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(markup)}") 0 0`;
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
