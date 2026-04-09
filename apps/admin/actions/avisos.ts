"use server";

import { PrioridadeAviso, TipoAviso } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auditFromUser } from "@/lib/audit";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/rbac";
import { requireSessionUser } from "@/lib/session";

const schema = z.object({
  titulo: z.string().min(1),
  conteudo: z.string().min(1),
  tipo: z.nativeEnum(TipoAviso),
  prioridade: z.nativeEnum(PrioridadeAviso),
  fixado: z.boolean(),
  dataInicio: z.string().min(1),
  dataFim: z.string().optional(),
  cursoId: z.string().optional(),
  turmaId: z.string().optional(),
  alunoId: z.string().optional(),
});

export async function createAviso(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const parsed = schema.safeParse({
    titulo: String(formData.get("titulo") ?? ""),
    conteudo: String(formData.get("conteudo") ?? ""),
    tipo: String(formData.get("tipo") ?? "") as TipoAviso,
    prioridade: String(formData.get("prioridade") ?? "") as PrioridadeAviso,
    fixado: formData.get("fixado") === "on" || formData.get("fixado") === "true",
    dataInicio: String(formData.get("dataInicio") ?? ""),
    dataFim: formData.get("dataFim") ? String(formData.get("dataFim")) : undefined,
    cursoId: formData.get("cursoId") ? String(formData.get("cursoId")) : undefined,
    turmaId: formData.get("turmaId") ? String(formData.get("turmaId")) : undefined,
    alunoId: formData.get("alunoId") ? String(formData.get("alunoId")) : undefined,
  });
  if (!parsed.success) throw new Error("Dados inválidos.");

  const inicio = new Date(parsed.data.dataInicio);
  const fim = parsed.data.dataFim ? new Date(parsed.data.dataFim) : null;

  const created = await prisma.aviso.create({
    data: {
      titulo: parsed.data.titulo,
      conteudo: parsed.data.conteudo,
      tipo: parsed.data.tipo,
      prioridade: parsed.data.prioridade,
      fixado: parsed.data.fixado ?? false,
      dataInicio: inicio,
      dataFim: fim,
      cursoId: parsed.data.cursoId || null,
      turmaId: parsed.data.turmaId || null,
      alunoId: parsed.data.alunoId || null,
    },
  });
  await auditFromUser(user, {
    action: "CREATE",
    entity: "Aviso",
    newValue: { id: created.id, titulo: created.titulo },
  });
  revalidatePath("/avisos");
}

export async function toggleAvisoAtivo(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("ID ausente.");
  const a = await prisma.aviso.findUnique({ where: { id } });
  if (!a) throw new Error("Aviso não encontrado.");
  await prisma.aviso.update({ where: { id }, data: { ativo: !a.ativo } });
  await auditFromUser(user, {
    action: "UPDATE",
    entity: "Aviso",
    oldValue: { id, ativo: a.ativo },
    newValue: { id, ativo: !a.ativo },
  });
  revalidatePath("/avisos");
}
