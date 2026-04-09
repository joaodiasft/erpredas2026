import { createClient } from "@supabase/supabase-js";

/** Cria usuário no Auth (requer SUPABASE_SERVICE_ROLE_KEY no servidor). */
export async function createAuthUser(input: { email: string; password: string }) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return { ok: false as const, error: "Service role não configurada no servidor." };
  }
  const admin = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await admin.auth.admin.createUser({
    email: input.email,
    password: input.password,
    email_confirm: true,
  });
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const, userId: data.user?.id ?? null };
}
