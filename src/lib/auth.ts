import { useSyncExternalStore } from "react";
import type { PortalProject } from "@/data/portal";
import { DbError, post, rpc } from "./db";

/**
 * Client portal login. Accounts, passwords and project data live in the
 * database, managed from admin.imaginum.in; a client only ever receives their
 * own projects. The last copy is kept in this browser so the portal opens
 * instantly, then refreshes.
 */
const STORE = "imaginum.portal";

export interface Account {
  username: string;
  name: string;
  kind: "admin" | "team" | "client";
  projects: PortalProject[];
}
interface Tokens {
  access_token: string;
  refresh_token: string;
  expires_at: number;
}
interface Session extends Tokens {
  account: Account;
}

const subs = new Set<() => void>();
let cached: { raw: string | null; session: Session | null } = { raw: null, session: null };

function read(): Session | null {
  try {
    const raw = localStorage.getItem(STORE);
    if (raw !== cached.raw) cached = { raw, session: raw ? (JSON.parse(raw) as Session) : null };
  } catch {
    /* storage blocked or damaged: keep what we have in memory */
  }
  return cached.session;
}

function write(session: Session | null) {
  const raw = session && JSON.stringify(session);
  cached = { raw, session };
  try {
    if (raw) localStorage.setItem(STORE, raw);
    else localStorage.removeItem(STORE);
  } catch {
    /* storage blocked: the login lasts until the page is closed */
  }
  subs.forEach((f) => f());
}

async function open(t: Tokens): Promise<Account | null> {
  const { me, projects } = await rpc<{ me: Omit<Account, "projects"> | null; projects: PortalProject[] }>("portal_load", {}, t.access_token);
  if (!me) return null;
  const account = { ...me, projects };
  write({ access_token: t.access_token, refresh_token: t.refresh_token, expires_at: t.expires_at, account });
  return account;
}

/** Null when the username or password is wrong. Throws when the login couldn't be checked. */
export async function login(username: string, password: string): Promise<Account | null> {
  try {
    const email = `${username.trim().toLowerCase()}@users.imaginum.in`;
    return await open(await post<Tokens>("/auth/v1/token?grant_type=password", { email, password }));
  } catch (e) {
    if (e instanceof DbError && e.status === 400) return null;
    throw e;
  }
}

/** Fetches the newest project data, and logs out if this login no longer works. */
export async function refreshAccount() {
  const s = read();
  if (!s) return;
  try {
    const fresh = s.expires_at * 1000 - Date.now() > 60_000 ? s : await post<Tokens>("/auth/v1/token?grant_type=refresh_token", { refresh_token: s.refresh_token });
    // Logged out while this was loading: stay logged out
    if (read() && !(await open(fresh))) logout();
  } catch (e) {
    if (e instanceof DbError && e.status >= 400 && e.status < 500 && e.status !== 429) logout();
  }
}

export const logout = () => write(null);

export function useAccount() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      window.addEventListener("storage", cb);
      return () => {
        subs.delete(cb);
        window.removeEventListener("storage", cb);
      };
    },
    () => read()?.account ?? null,
    () => null,
  );
}
