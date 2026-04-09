"use server";

import { Modalidade } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auditFromUser } from "@/lib/audit";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/rbac";
import { requireSessionUser } from "@/lib/session";

const schema = z.object({
  nome: z.string().min(1),
  cursoId: z.string().uuid(),
  modalidade: z.nativeEnum(Modalidade),
  professorId: z.string().uuid().optional().or(z.literal("")),
  diasSemana: z.string().min(1),
  horarioInicio: z.string().min(1),
  horarioFim: z.string().min(1),
});

function parseDias(raw: string): string[] {
  return raw
    .split(",")
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);
}

export async function createTurma(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const rawDias = parseDias(String(formData.get("diasSemana") ?? ""));
  const parsed = schema.safeParse({
    nome: String(formData.get("nome") ?? ""),
    cursoId: String(formData.get("cursoId") ?? ""),
    modalidade: String(formData.get("modalidade") ?? "") as Modalidade,
    professorId: String(formData.get("professorId") ?? ""),
    diasSemana: String(formData.get("diasSemana") ?? ""),
    horarioInicio: String(formData.get("horarioInicio") ?? ""),
    horarioFim: String(formData.get("horarioFim") ?? ""),
  });
  if (!parsed.success) throw new Error("Dados inválidos.");
  if (rawDias.length === 0) {
    throw new Error("Informe dias da semana (ex: SEGUNDA,QUARTA).");
  }

  const professorId =
    parsed.data.professorId && parsed.data.professorId.length > 0 ? parsed.data.professorId : null;

  const created = await prisma.turma.create({
    data: {
      nome: parsed.data.nome,
      cursoId: parsed.data.cursoId,
      modalidade: parsed.data.modalidade,
      professorId,
      diasSemana: rawDias,
      horarioInicio: parsed.data.horarioInicio,
      horarioFim: parsed.data.horarioFim,
    },
  });
  await auditFromUser(user, {
    action: "CREATE",
    entity: "Turma",
    newValue: { id: created.id, nome: created.nome },
  });
  revalidatePath("/turmas");
}

export async function toggleTurma(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("ID ausente.");
  const t = await prisma.turma.findUnique({ where: { id } });
  if (!t) throw new Error("Turma não encontrada.");
  await prisma.turma.update({ where: { id }, data: { ativo: !t.ativo } });
  await auditFromUser(user, {
    action: "UPDATE",
    entity: "Turma",
    oldValue: { id, ativo: t.ativo },
    newValue: { id, ativo: !t.ativo },
  });
  revalidatePath("/turmas");
}
