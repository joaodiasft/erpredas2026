"use server";

import { StatusAula } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auditFromUser } from "@/lib/audit";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/rbac";
import { requireSessionUser } from "@/lib/session";

const schema = z.object({
  turmaId: z.string().uuid(),
  data: z.string().min(1),
  tema: z.string().optional(),
  status: z.nativeEnum(StatusAula),
});

export async function createAula(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const parsed = schema.safeParse({
    turmaId: String(formData.get("turmaId") ?? ""),
    data: String(formData.get("data") ?? ""),
    tema: formData.get("tema") ? String(formData.get("tema")) : undefined,
    status: String(formData.get("status") ?? "") as StatusAula,
  });
  if (!parsed.success) throw new Error("Dados inválidos.");
  const d = new Date(parsed.data.data);
  d.setHours(12, 0, 0, 0);

  await prisma.aula.create({
    data: {
      turmaId: parsed.data.turmaId,
      data: d,
      tema: parsed.data.tema,
      status: parsed.data.status,
    },
  });
  await auditFromUser(user, {
    action: "CREATE",
    entity: "Aula",
    newValue: { turmaId: parsed.data.turmaId },
  });
  revalidatePath("/aulas");
}

export async function updateAulaStatus(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as StatusAula;
  if (!id) throw new Error("ID ausente.");
  const old = await prisma.aula.findUnique({ where: { id } });
  if (!old) throw new Error("Aula não encontrada.");
  await prisma.aula.update({ where: { id }, data: { status } });
  await auditFromUser(user, {
    action: "UPDATE",
    entity: "Aula",
    oldValue: { id, status: old.status },
    newValue: { id, status },
  });
  revalidatePath("/aulas");
}
