"use server";

import { StatusRedacao } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auditFromUser } from "@/lib/audit";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/rbac";
import { requireSessionUser } from "@/lib/session";

const schema = z.object({
  alunoId: z.string().uuid(),
  turmaId: z.string().uuid(),
  tema: z.string().min(1),
  data: z.string().min(1),
  quantidade: z.coerce.number().int().optional(),
  status: z.nativeEnum(StatusRedacao),
});

export async function createRedacao(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const parsed = schema.safeParse({
    alunoId: String(formData.get("alunoId") ?? ""),
    turmaId: String(formData.get("turmaId") ?? ""),
    tema: String(formData.get("tema") ?? ""),
    data: String(formData.get("data") ?? ""),
    quantidade: formData.get("quantidade") ? formData.get("quantidade") : undefined,
    status: String(formData.get("status") ?? "") as StatusRedacao,
  });
  if (!parsed.success) throw new Error("Dados inválidos.");
  const d = new Date(parsed.data.data);
  d.setHours(12, 0, 0, 0);

  await prisma.redacao.create({
    data: {
      alunoId: parsed.data.alunoId,
      turmaId: parsed.data.turmaId,
      tema: parsed.data.tema,
      data: d,
      quantidade: parsed.data.quantidade ?? null,
      status: parsed.data.status,
    },
  });
  await auditFromUser(user, {
    action: "CREATE",
    entity: "Redacao",
    newValue: { alunoId: parsed.data.alunoId, tema: parsed.data.tema },
  });
  revalidatePath("/redacoes");
}
