import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import { installKeyPress, installPixelCursor } from "./lib/cursor";
import { installAnimationPause } from "./lib/perf";
import { startHeatmaps } from "./lib/analytics";

installPixelCursor();
installAnimationPause();
installKeyPress();
startHeatmaps();

// The pre-rendered HTML (for crawlers) is replaced by the live app; its head
// tags are dropped so React manages them from here.
document.querySelectorAll("[data-pre]").forEach((n) => n.remove());
const root = document.getElementById("root")!;
root.replaceChildren();
window.setTimeout(() => document.getElementById("boot")?.remove(), 4000);

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
