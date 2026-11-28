import { StrictMode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App";

/**
 * Build-time renderer (see scripts/prerender.mjs): turns each public route
 * into real HTML so search engines and AI crawlers that don't run
 * JavaScript still read the full page.
 */
export async function render(url: string) {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  let html = "";
  for await (const chunk of prelude) html += chunk;
  return html;
}

export { SITE, FAQ, NAV } from "./data/site";
export { PROJECTS } from "./data/projects";
export { SERVICES, ENGAGEMENTS, PROCESS } from "./data/services";
export { TEAM } from "./data/team";
export { ROLES } from "./data/roles";
