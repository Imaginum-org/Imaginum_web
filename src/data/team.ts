export interface Member {
  slug: string;
  name: string;
  role: string;
  /** Portrait (transparent PNG). Without one, a pixel avatar is shown. */
  image?: string;
  short: string;
  bio: string;
  focus: string[];
  links: { label: "X" | "LinkedIn" | "GitHub" | "Portfolio"; href: string }[];
}

export const TEAM: Member[] = [
  {
    slug: "sarthak-krishak",
    name: "Sarthak Krishak",
    role: "Co-founder · CEO",
    image: "/team/sarthak.webp",
    short: "Leads the studio, the product roadmap and client partnerships.",
    bio: "Sarthak leads Imaginum, setting direction for our in-house products and working closely with clients from first call to launch. He's a hands-on developer who still ships code.",
    focus: ["Product strategy", "Client partnerships", "Full-stack development"],
    links: [
      { label: "X", href: "https://x.com/krishak_sarthak" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/sarthakkrishak/" },
    ],
  },
  {
    slug: "kamal-sinha",
    name: "Kamal Sinha",
    role: "Co-founder · CTO",
    image: "/team/kamal.webp",
    short: "Owns architecture, backend and infrastructure across our products.",
    bio: "Kamal is responsible for how everything we build works under the hood: system design, backend services, infrastructure and keeping things fast and reliable as they grow.",
    focus: ["System architecture", "Backend & APIs", "Infrastructure"],
    links: [
      { label: "X", href: "https://x.com/kamal_sinha_" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/kamal-sinha-48ba91351" },
    ],
  },
  {
    slug: "anurag-adarsh",
    name: "Anurag Adarsh",
    role: "CPO · Head of Design",
    image: "/team/anurag.webp",
    short: "Shapes product vision and every pixel of the experience.",
    bio: "Anurag leads product and design, turning ideas into flows and interfaces people enjoy using. He owns our design systems and makes sure every product feels considered.",
    focus: ["Product design", "UX research", "Design systems"],
    links: [
      { label: "X", href: "https://x.com/Anurag195869" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/adarshanurag/" },
    ],
  },
  {
    slug: "aditya-narayan",
    name: "Aditya Narayan",
    role: "Core team",
    image: "/team/aditya.webp",
    short: "Part of the Imaginum core team.",
    bio: "Aditya is part of the Imaginum core team, building across our in-house products and client work. A fuller profile is on the way.",
    focus: [],
    links: [],
  },
  {
    slug: "ashutosh-dash",
    name: "Ashutosh Dash",
    role: "Core team",
    image: "/team/ashutosh.webp",
    short: "Part of the Imaginum core team.",
    bio: "Ashutosh is part of the Imaginum core team, building across our in-house products and client work. A fuller profile is on the way.",
    focus: [],
    links: [],
  },
  {
    slug: "utkarsh-raj",
    name: "Utkarsh Raj",
    role: "Head of Development",
    image: "/team/utkarsh.webp",
    short: "Leads engineering delivery and keeps the code quality high.",
    bio: "Utkarsh leads development across projects, from front-end builds to code reviews and release. He makes sure what we promise gets shipped, on time and well built.",
    focus: ["Engineering delivery", "Front-end", "Code quality"],
    links: [
      { label: "X", href: "https://x.com/MrUtkarsh049" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/utkarsh49/" },
    ],
  },
];
