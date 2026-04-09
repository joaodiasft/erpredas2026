import type { MobileMeOk, MobileMeResponse } from "@/lib/types";

/** Mesma origem: rewrites em `next.config` encaminham `/api/*` para o app admin (API_UPSTREAM). */
function apiBase(): string {
  if (typeof window !== "undefined") return "";
  return process.env.API_UPSTREAM?.replace(/\/$/, "") ?? "http://127.0.0.1:3000";
}

export async function fetchMobileMe(accessToken: string): Promise<MobileMeOk> {
  const res = await fetch(`${apiBase()}/api/mobile/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json",
    },
    cache: "no-store",
  });
  const json = (await res.json()) as MobileMeResponse | { ok: false; error: string };
  if (!res.ok || ("ok" in json && json.ok === false)) {
    const msg = "error" in json && typeof json.error === "string" ? json.error : `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return json as MobileMeOk;
}
