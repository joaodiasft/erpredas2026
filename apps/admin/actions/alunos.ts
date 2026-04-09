"use server";

import { UserRole, StatusMatricula } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { auditFromUser } from "@/lib/audit";
import { gerarProximaMatricula } from "@/lib/matricula";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/rbac";
import { requireSessionUser } from "@/lib/session";
import { createAuthUser } from "@/lib/supabase/admin";

const createSchema = z.object({
  nome: z.string().min(1),
  email: z.string().email(),
  telefone: z.string().optional(),
  dataNascimento: z.string().min(1),
  endereco: z.string().optional(),
  senha: z.string().min(6).optional(),
  responsavelId: z.string().uuid().optional().or(z.literal("")),
});

export async function createAluno(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);

  const parsed = createSchema.safeParse({
    nome: String(formData.get("nome") ?? ""),
    email: String(formData.get("email") ?? "").toLowerCase(),
    telefone: formData.get("telefone") ? String(formData.get("telefone")) : undefined,
    dataNascimento: String(formData.get("dataNascimento") ?? ""),
    endereco: formData.get("endereco") ? String(formData.get("endereco")) : undefined,
    senha: formData.get("senha") ? String(formData.get("senha")) : undefined,
    responsavelId: String(formData.get("responsavelId") ?? ""),
  });
  if (!parsed.success) throw new Error("Dados inválidos.");

  const exists = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (exists) throw new Error("E-mail já cadastrado.");

  const matricula = await gerarProximaMatricula();
  const nasc = new Date(parsed.data.dataNascimento);

  let supabaseUserId: string | null = null;
  if (parsed.data.senha) {
    const auth = await createAuthUser({ email: parsed.data.email, password: parsed.data.senha });
    if (!auth.ok) {
      throw new Error(auth.error ?? "Falha ao criar usuário no Auth.");
    }
    supabaseUserId = auth.userId ?? null;
  }

  const responsavelId =
    parsed.data.responsavelId && parsed.data.responsavelId.length > 0
      ? parsed.data.responsavelId
      : null;

  await prisma.$transaction(async (tx) => {
    const u = await tx.user.create({
      data: {
        nome: parsed.data.nome,
        email: parsed.data.email,
        telefone: parsed.data.telefone,
        role: UserRole.ALUNO,
        supabaseUserId,
      },
    });
    await tx.aluno.create({
      data: {
        userId: u.id,
        matricula,
        dataNascimento: nasc,
        endereco: parsed.data.endereco,
        responsavelId,
      },
    });
  });

  await auditFromUser(user, {
    action: "CREATE",
    entity: "Aluno",
    newValue: { matricula, email: parsed.data.email },
  });
  revalidatePath("/alunos");
}

const matriculaSchema = z.object({
  alunoId: z.string().uuid(),
  turmaId: z.string().uuid(),
  cursoId: z.string().uuid(),
});

export async function criarMatricula(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const parsed = matriculaSchema.safeParse({
    alunoId: String(formData.get("alunoId") ?? ""),
    turmaId: String(formData.get("turmaId") ?? ""),
    cursoId: String(formData.get("cursoId") ?? ""),
  });
  if (!parsed.success) throw new Error("Dados inválidos.");

  const ativas = await prisma.matricula.count({
    where: { alunoId: parsed.data.alunoId, status: StatusMatricula.ATIVA },
  });
  if (ativas >= 2) {
    throw new Error("Aluno já possui o limite de 2 cursos ativos.");
  }

  const turma = await prisma.turma.findFirst({
    where: { id: parsed.data.turmaId, cursoId: parsed.data.cursoId },
  });
  if (!turma) throw new Error("Turma não pertence ao curso informado.");

  await prisma.matricula.create({
    data: {
      alunoId: parsed.data.alunoId,
      turmaId: parsed.data.turmaId,
      cursoId: parsed.data.cursoId,
      status: StatusMatricula.ATIVA,
      dataInicio: new Date(),
    },
  });
  await auditFromUser(user, {
    action: "CREATE",
    entity: "Matricula",
    newValue: parsed.data,
  });
  revalidatePath("/alunos");
  revalidatePath("/turmas");
}

export async function inativarAluno(formData: FormData): Promise<void> {
  const user = await requireSessionUser();
  requireAdmin(user);
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("ID ausente.");
  const aluno = await prisma.aluno.findUnique({ where: { id } });
  if (!aluno) throw new Error("Aluno não encontrado.");
  await prisma.aluno.update({ where: { id }, data: { ativo: false } });
  await prisma.user.update({ where: { id: aluno.userId }, data: { ativo: false } });
  await auditFromUser(user, {
    action: "UPDATE",
    entity: "Aluno",
    oldValue: { id, ativo: true },
    newValue: { id, ativo: false },
  });
  revalidatePath("/alunos");
}
