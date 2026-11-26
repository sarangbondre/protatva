import type { LeadListResult, StaffUser } from "@protatva/contracts";

const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(BASE + "/api" + path, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });

  const text = await res.text();
  const data: unknown = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const d = (data ?? {}) as Record<string, unknown>;
    const err = new Error(typeof d.message === "string" ? d.message : "Request failed");
    (err as Error & { status?: number }).status = res.status;
    throw err;
  }
  return data as T;
}

export const api = {
  me: () => request<{ user: StaffUser }>("/auth/staff/me"),

  login: (email: string, password: string) =>
    request<{ user: StaffUser }>("/auth/staff/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  logout: () => request<{ ok: true }>("/auth/staff/logout", { method: "POST" }),

  leads: (params: { q?: string; status?: string; limit?: number; offset?: number }) => {
    const search = new URLSearchParams();
    if (params.q) search.set("q", params.q);
    if (params.status) search.set("status", params.status);
    search.set("limit", String(params.limit ?? 50));
    search.set("offset", String(params.offset ?? 0));
    return request<LeadListResult>("/admin/leads?" + search.toString());
  },

  exportUrl: BASE + "/api/admin/leads/export.csv",
};
