"use server";

import { StatusFrequencia } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auditFromUser } from "@/lib/audit";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/rbac";
import { requireSessionUser } from "@/lib/session";

const schema = z.object({
  alunoId: z.string().uuid(),
  turmaId: z.string().uuid(),
  data: z.string().min(1),
  status: z.nativeEnum(StatusFrequencia),
  observacao: z.string().optional(),
});

export async function upsertFrequencia(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const parsed = schema.safeParse({
    alunoId: String(formData.get("alunoId") ?? ""),
    turmaId: String(formData.get("turmaId") ?? ""),
    data: String(formData.get("data") ?? ""),
    status: String(formData.get("status") ?? "") as StatusFrequencia,
    observacao: formData.get("observacao") ? String(formData.get("observacao")) : undefined,
  });
  if (!parsed.success) throw new Error("Dados inválidos.");
  const day = new Date(parsed.data.data);
  day.setHours(12, 0, 0, 0);

  await prisma.frequencia.upsert({
    where: {
      alunoId_turmaId_data: {
        alunoId: parsed.data.alunoId,
        turmaId: parsed.data.turmaId,
        data: day,
      },
    },
    create: {
      alunoId: parsed.data.alunoId,
      turmaId: parsed.data.turmaId,
      data: day,
      status: parsed.data.status,
      observacao: parsed.data.observacao,
    },
    update: {
      status: parsed.data.status,
      observacao: parsed.data.observacao,
    },
  });
  await auditFromUser(user, {
    action: "UPSERT",
    entity: "Frequencia",
    newValue: { alunoId: parsed.data.alunoId, turmaId: parsed.data.turmaId },
  });
  revalidatePath("/frequencia");
}
