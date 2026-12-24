import { FAQ, SITE } from "@/data/site";
import { PROJECTS, type Project } from "@/data/projects";
import { SERVICES } from "@/data/services";
import { TEAM } from "@/data/team";

/**
 * Structured data (schema.org JSON-LD) for search engines and AI crawlers.
 * Each page passes the relevant blocks to <Seo schema={...} />.
 */
const ORG_ID = `${SITE.url}/#organization`;

export const abs = (path: string) => `${SITE.url}${path === "/" ? "/" : path}`;

const personId = (slug: string) => `${SITE.url}/team#${slug}`;

export const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE.name,
  alternateName: "imaginum.in",
  url: abs("/"),
  logo: { "@type": "ImageObject", url: abs("/icon-512.png"), width: 512, height: 512 },
  image: abs("/og.png"),
  email: SITE.email,
  description: SITE.description,
  // The name is shared with a film, so say plainly which Imaginum this is
  disambiguatingDescription: "Software product studio from India. Not related to the 2005 animated film Imaginum.",
  foundingLocation: { "@type": "Country", name: "India" },
  areaServed: "Worldwide",
  knowsAbout: SERVICES.map((s) => s.title),
  founder: TEAM.filter((m) => m.role.startsWith("Co-founder")).map((m) => ({ "@type": "Person", "@id": personId(m.slug), name: m.name, url: abs("/team") })),
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: SITE.email, url: abs("/contact") },
  sameAs: [...SITE.socials.filter((s) => s.label !== "Discord").map((s) => s.href), "https://github.com/Imaginum-org"],
};

export const website = {
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  url: abs("/"),
  name: SITE.name,
  alternateName: "imaginum.in",
  description: SITE.description,
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
};

export const faqPage = (items: readonly { q: string; a: string }[] = FAQ) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })),
});

export const services = () =>
  SERVICES.map((s) => ({
    "@type": "Service",
    name: s.title,
    description: s.body,
    provider: { "@id": ORG_ID },
    areaServed: "Worldwide",
  }));

export const people = () =>
  TEAM.map((m) => ({
    "@type": "Person",
    "@id": personId(m.slug),
    name: m.name,
    jobTitle: m.role.replace(/ · /g, ", "),
    description: m.bio,
    worksFor: { "@id": ORG_ID },
    ...(m.image && { image: abs(m.image) }),
    ...(m.links.length > 0 && { sameAs: m.links.map((l) => l.href) }),
  }));

export const projectSchema = (p: Project) => ({
  "@type": p.kind === "Client work" ? "CreativeWork" : "SoftwareApplication",
  name: p.name,
  description: `${p.tagline} ${p.summary}`,
  url: abs(`/work/${p.slug}`),
  ...(p.url && p.status === "Live" && { sameAs: p.url }),
  ...(p.kind !== "Client work" && { applicationCategory: p.platform ? "DesktopApplication" : "WebApplication", operatingSystem: p.platform ?? "Web" }),
  creator: { "@id": ORG_ID },
});

export const projectList = () => ({
  "@type": "ItemList",
  itemListElement: PROJECTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/work/${p.slug}`), name: p.name })),
});

/** One JSON-LD graph per page: who we are, then whatever the page adds. */
export const graph = (...blocks: object[]) => ({ "@context": "https://schema.org", "@graph": [organization, website, ...blocks.flat()] });
