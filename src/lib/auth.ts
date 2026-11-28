import { useSyncExternalStore } from "react";
import { ACCOUNTS, type Account } from "@/data/portal";

/**
 * Client-side portal session. There is no backend: credentials are checked
 * against hashes in data/portal.ts and the session lives in localStorage.
 * This keeps casual visitors out; it is not real security.
 */
const KEY = "imaginum.session";
const DAYS = 7;

interface Session {
  username: string;
  exp: number;
}

const subs = new Set<() => void>();
const notify = () => subs.forEach((f) => f());

function read(): Session | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Session;
    return s.exp > Date.now() ? s : null;
  } catch {
    return null;
  }
}

let cached: { raw: string | null; account: Account | null } = { raw: null, account: null };
function snapshot(): Account | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    /* storage blocked */
  }
  if (raw === cached.raw) return cached.account;
  const s = read();
  cached = { raw, account: s ? (ACCOUNTS.find((a) => a.username === s.username) ?? null) : null };
  return cached.account;
}

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function login(username: string, password: string): Promise<Account | null> {
  const user = username.trim().toLowerCase();
  const hash = await sha256(`imaginum:${user}:${password}`);
  const account = ACCOUNTS.find((a) => a.username === user && a.hash === hash) ?? null;
  if (!account) return null;
  try {
    localStorage.setItem(KEY, JSON.stringify({ username: account.username, exp: Date.now() + DAYS * 864e5 } satisfies Session));
  } catch {
    /* storage blocked: the session will not persist */
  }
  notify();
  return account;
}

export function logout() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  notify();
}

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
    snapshot,
    () => null,
  );
}
