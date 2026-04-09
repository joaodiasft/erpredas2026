"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auditFromUser } from "@/lib/audit";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/rbac";
import { requireSessionUser } from "@/lib/session";

const schema = z.object({
  nome: z.string().min(1),
  descricao: z.string().optional(),
});

export async function createCurso(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const parsed = schema.safeParse({
    nome: String(formData.get("nome") ?? ""),
    descricao: formData.get("descricao") ? String(formData.get("descricao")) : undefined,
  });
  if (!parsed.success) throw new Error("Dados inválidos.");
  const created = await prisma.curso.create({ data: parsed.data });
  await auditFromUser(user, {
    action: "CREATE",
    entity: "Curso",
    newValue: { id: created.id, nome: created.nome },
  });
  revalidatePath("/cursos");
}

export async function toggleCurso(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("ID ausente.");
  const cur = await prisma.curso.findUnique({ where: { id } });
  if (!cur) throw new Error("Curso não encontrado.");
  await prisma.curso.update({ where: { id }, data: { ativo: !cur.ativo } });
  await auditFromUser(user, {
    action: "UPDATE",
    entity: "Curso",
    oldValue: { id, ativo: cur.ativo },
    newValue: { id, ativo: !cur.ativo },
  });
  revalidatePath("/cursos");
}
