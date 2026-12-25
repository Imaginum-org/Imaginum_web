/**
 * The studio database (Supabase, Mumbai), shared with admin.imaginum.in.
 * This key is public by design: what it can reach is decided by the access
 * rules in the database. Visitors can only send a form and see busy times.
 */
const URL = "https://zhuunlpxoxqvtaucjgsl.supabase.co";
const KEY = "sb_publishable_FQ3tRDZwnkRNWgU2unil-g_vUJREcN8";

export class DbError extends Error {
  /** HTTP status, or 0 when the database couldn't be reached. */
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function post<T>(path: string, body: unknown, token?: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(URL + path, {
      method: "POST",
      headers: { apikey: KEY, "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(9000),
    });
  } catch {
    throw new DbError("unreachable", 0);
  }
  const json = await res.json().catch(() => null);
  if (!res.ok) throw new DbError(json?.message ?? json?.msg ?? "failed", res.status);
  return json as T;
}

export const rpc = <T>(name: string, args: object = {}, token?: string) => post<T>(`/rest/v1/rpc/${name}`, args, token);
