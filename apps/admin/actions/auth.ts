"use server";

import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function finalizeServerSession(input: { adminToken: string }) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user?.email) {
    return { ok: false as const, error: "Sessão inválida. Faça login novamente." };
  }

  const dbUser = await prisma.user.findUnique({ where: { email: user.email } });
  if (!dbUser) {
    await supabase.auth.signOut();
    return { ok: false as const, error: "Usuário não cadastrado no sistema." };
  }

  if (dbUser.role === "ADMIN") {
    const expected = process.env.ADMIN_SECRET_TOKEN ?? "";
    if (!expected || input.adminToken !== expected) {
      await supabase.auth.signOut();
      return { ok: false as const, error: "Token administrativo inválido." };
    }
  }

  return { ok: true as const };
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/login");
}
