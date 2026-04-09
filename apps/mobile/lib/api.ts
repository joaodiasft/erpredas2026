import type { MobileMeOk, MobileMeResponse } from "@/lib/types";

function baseUrl(): string {
  const fromEnv = process.env.EXPO_PUBLIC_API_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  return "http://localhost:3000";
}

export async function fetchMobileMe(accessToken: string): Promise<MobileMeOk> {
  const res = await fetch(`${baseUrl()}/api/mobile/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json",
    },
  });
  const json = (await res.json()) as MobileMeResponse | { ok: false; error: string };
  if (!res.ok || ("ok" in json && json.ok === false)) {
    const msg = "error" in json && typeof json.error === "string" ? json.error : `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return json as MobileMeOk;
}
