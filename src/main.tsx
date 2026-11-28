import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import { installKeyPress, installPixelCursor } from "./lib/cursor";
import { installAnimationPause } from "./lib/perf";

installPixelCursor();
installAnimationPause();
installKeyPress();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
