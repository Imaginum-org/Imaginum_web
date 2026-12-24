/**
 * Post-build step: pre-renders every public route to static HTML, then
 * writes sitemap.xml and llms.txt from the same site data.
 *
 *   dist/index.html, dist/work.html, dist/work/<slug>.html, ...
 *
 * The client app still takes over on load; this only makes the content and
 * meta tags visible to crawlers that don't execute JavaScript.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const DIST = "dist";
const ssr = await import(pathToFileURL(path.resolve("dist-ssr/entry-server.js")).href);
const { render, SITE, FAQ, PROJECTS, SERVICES, ENGAGEMENTS, PROCESS, TEAM, ROLES } = ssr;

const template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");

const routes = [
  "/",
  "/work",
  ...PROJECTS.map((p) => `/work/${p.slug}`),
  "/services",
  "/team",
  "/careers",
  ...ROLES.map((r) => `/careers/${r.slug}`),
  "/contact",
];

const HEAD_TAG = /<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*rel="canonical"[^>]*>/g;

async function page(route) {
  const html = await render(route);
  // React hoists <title>/<meta>/<link> to the start of the output: move them into <head>
  const head = (html.match(HEAD_TAG) ?? []).map((t) => t.replace(/^<(\w+)/, '<$1 data-pre=""')).join("\n    ");
  const body = html.replace(HEAD_TAG, "");
  return template.replace("</head>", `    ${head}\n  </head>`).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

function write(file, content) {
  const out = path.join(DIST, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, content);
}

for (const route of routes) {
  write(route === "/" ? "index.html" : `${route.slice(1)}.html`, await page(route));
}
// Private pages: just the app shell, kept out of search results
for (const [file, title] of [["login", "Client login"], ["portal", "Client portal"]]) {
  write(`${file}.html`, template.replace("</head>", `    <title data-pre="">${title} | ${SITE.name}</title>\n    <meta data-pre="" name="robots" content="noindex, nofollow" />\n  </head>`));
}
// Fallback for unknown URLs (and GitHub Pages)
write("404.html", await page("/404"));

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const priority = (r) => (r === "/" ? "1.0" : r.split("/").length > 2 ? "0.7" : "0.8");
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${SITE.url}${r === "/" ? "/" : r}</loc><lastmod>${today}</lastmod><priority>${priority(r)}</priority></url>`).join("\n")}
</urlset>
`,
);

// llms.txt: a plain-text summary for AI assistants and LLM crawlers (llmstxt.org)
const u = (p) => `${SITE.url}${p}`;
write(
  "llms.txt",
  `# ${SITE.name}

> ${SITE.description}

Imaginum (imaginum.in) is a small product studio from India, co-founded by Sarthak Krishak and Kamal Sinha with a team that started building together in college. It is a software company and is not related to the 2005 animated film of the same name. We take products from first call to launch for founders and teams, and we run our own products. Contact: ${SITE.email}.

## Pages

- [Home](${u("/")}): who we are, selected work, services, how we work, team and FAQ
- [Work](${u("/work")}): products and client work
- [Services](${u("/services")}): what we build and ways to work together
- [Team](${u("/team")}): the people behind Imaginum
- [Careers](${u("/careers")}): internships, contract and part-time roles
- [Contact](${u("/contact")}): book a free 30-minute call or send a project brief

## Work

${PROJECTS.map((p) => `- [${p.name}](${u(`/work/${p.slug}`)}): ${p.kind}. ${p.status}. ${p.tagline} ${p.summary}${p.url && p.status === "Live" ? ` Live at ${p.url}.` : ""}`).join("\n")}

## Services

${SERVICES.map((s) => `- ${s.title}: ${s.body} (${s.outcome})`).join("\n")}

## Ways to work together

${ENGAGEMENTS.map((e) => `- ${e.name} (${e.fit}): ${e.body}`).join("\n")}

## Process

${PROCESS.map((p) => `${p.step}. ${p.title} (${p.time}): ${p.body}`).join("\n")}

## Team

${TEAM.map((m) => `- ${m.name}, ${m.role.replace(/ · /g, ", ")}: ${m.bio}`).join("\n")}

## FAQ

${FAQ.map((f) => `- Q: ${f.q}\n  A: ${f.a}`).join("\n")}

## Contact

- Email: ${SITE.email}
- Book a call: ${u("/contact#book")}
${SITE.socials.map((s) => `- ${s.label}: ${s.href}`).join("\n")}
`,
);

fs.rmSync("dist-ssr", { recursive: true, force: true });
console.log(`Pre-rendered ${routes.length + 1} pages, sitemap.xml and llms.txt`);
