export type RoleType = "Internship" | "Contract" | "Part-time" | "Full-time";

export interface Role {
  slug: string;
  title: string;
  type: RoleType;
  location: string;
  duration?: string;
  pay?: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave?: string[];
}

/**
 * Open roles. Add an object to publish a role; it appears on /careers and gets
 * its own page at /careers/<slug>. Remove it to close the role.
 *
 * Example:
 * {
 *   slug: "frontend-intern",
 *   title: "Frontend Developer Intern",
 *   type: "Internship",
 *   location: "Remote",
 *   duration: "3 months",
 *   pay: "Stipend",
 *   summary: "Build production UI for Unideals and client projects.",
 *   responsibilities: ["Build responsive pages in React/Next.js", "Ship features with code review"],
 *   requirements: ["Comfortable with React and Tailwind", "A project or GitHub you can show"],
 *   niceToHave: ["Framer Motion / GSAP"],
 * },
 */
export const ROLES: Role[] = [];

export const getRole = (slug?: string) => ROLES.find((r) => r.slug === slug);
