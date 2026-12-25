import type { ProjectStatus } from "./projects";

/** What the client portal shows. Edit projects, updates and client logins at admin.imaginum.in. */
export type MilestoneState = "done" | "active" | "next";

export interface PortalProject {
  slug: string;
  name: string;
  /** Who the project is for. */
  client: string;
  status: ProjectStatus;
  /** Current phase, in a few words. */
  phase: string;
  summary: string;
  milestones: { title: string; state: MilestoneState; note?: string }[];
  /** Newest first. `date` is optional free text, e.g. "Week 6" or "12 Dec". */
  updates: { title: string; body: string; date?: string }[];
  links: { label: string; href: string }[];
}
