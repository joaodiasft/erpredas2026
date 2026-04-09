"use server";

import { TipoNotificacao } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auditFromUser } from "@/lib/audit";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/rbac";
import { requireSessionUser } from "@/lib/session";

const schema = z.object({
  titulo: z.string().min(1),
  mensagem: z.string().min(1),
  tipo: z.nativeEnum(TipoNotificacao),
  userId: z.string().uuid(),
});

export async function createNotificacao(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const parsed = schema.safeParse({
    titulo: String(formData.get("titulo") ?? ""),
    mensagem: String(formData.get("mensagem") ?? ""),
    tipo: String(formData.get("tipo") ?? "") as TipoNotificacao,
    userId: String(formData.get("userId") ?? ""),
  });
  if (!parsed.success) throw new Error("Dados inválidos.");

  await prisma.notificacao.create({
    data: {
      userId: parsed.data.userId,
      titulo: parsed.data.titulo,
      mensagem: parsed.data.mensagem,
      tipo: parsed.data.tipo,
    },
  });
  await auditFromUser(user, {
    action: "CREATE",
    entity: "Notificacao",
    newValue: { userId: parsed.data.userId },
  });
  revalidatePath("/notificacoes");
}
