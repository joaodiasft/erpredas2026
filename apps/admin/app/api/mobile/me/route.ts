import type { Prisma } from "@prisma/client";
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return NextResponse.json({ ok: false, error: "Token ausente." }, { status: 401 });
  }
  const jwt = authHeader.slice(7);
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return NextResponse.json({ ok: false, error: "Servidor sem Supabase configurado." }, { status: 500 });
  }

  const supabase = createClient(url, anonKey);
  const {
    data: { user: authUser },
    error,
  } = await supabase.auth.getUser(jwt);
  if (error || !authUser?.email) {
    return NextResponse.json({ ok: false, error: "Sessão inválida." }, { status: 401 });
  }

  const dbUser = await prisma.user.findUnique({
    where: { email: authUser.email },
    include: {
      aluno: {
        include: {
          matriculas: {
            where: { status: "ATIVA" },
            include: { turma: { include: { curso: true } }, curso: true },
          },
        },
      },
    },
  });

  if (!dbUser) {
    return NextResponse.json(
      { ok: false, error: "Usuário não cadastrado no sistema." },
      { status: 403 },
    );
  }

  if (dbUser.role !== "ALUNO" || !dbUser.aluno) {
    return NextResponse.json({
      ok: true,
      user: {
        id: dbUser.id,
        nome: dbUser.nome,
        email: dbUser.email,
        role: dbUser.role,
      },
      aluno: null,
    });
  }

  const aluno = dbUser.aluno;
  const turmaIds = aluno.matriculas.map((m) => m.turmaId);
  const cursoIds = [...new Set(aluno.matriculas.map((m) => m.cursoId))];

  const now = new Date();

  const proximaAula = await prisma.aula.findFirst({
    where: {
      turmaId: { in: turmaIds },
      data: { gte: new Date(now.getFullYear(), now.getMonth(), now.getDate()) },
    },
    include: { turma: true },
    orderBy: { data: "asc" },
  });

  const pagamento = await prisma.pagamento.findFirst({
    where: { alunoId: aluno.id, status: { in: ["PENDENTE", "VENCIDO"] } },
    orderBy: { dataVencimento: "asc" },
  });

  const ultimaRedacao = await prisma.redacao.findFirst({
    where: { alunoId: aluno.id },
    orderBy: { data: "desc" },
  });

  const escopoAviso: Prisma.AvisoWhereInput[] = [{ tipo: "GERAL" }];
  if (turmaIds.length) escopoAviso.push({ turmaId: { in: turmaIds } });
  if (cursoIds.length) escopoAviso.push({ cursoId: { in: cursoIds } });
  escopoAviso.push({ alunoId: aluno.id });

  const avisos = await prisma.aviso.findMany({
    where: {
      AND: [
        { ativo: true },
        { dataInicio: { lte: now } },
        { OR: [{ dataFim: null }, { dataFim: { gte: now } }] },
        { OR: escopoAviso },
      ],
    },
    orderBy: { createdAt: "desc" },
    take: 8,
    select: { id: true, titulo: true, prioridade: true },
  });

  return NextResponse.json({
    ok: true,
    user: {
      id: dbUser.id,
      nome: dbUser.nome,
      email: dbUser.email,
      role: dbUser.role,
    },
    aluno: {
      id: aluno.id,
      matricula: aluno.matricula,
      turmas: aluno.matriculas.map((m) => ({
        nome: m.turma.nome,
        curso: m.curso.nome,
        modalidade: m.turma.modalidade,
      })),
      proximaAula: proximaAula
        ? {
            data: proximaAula.data.toISOString(),
            tema: proximaAula.tema,
            status: proximaAula.status,
            turma: proximaAula.turma.nome,
          }
        : null,
      pagamentoEmDestaque: pagamento
        ? {
            status: pagamento.status,
            valor: pagamento.valor.toString(),
            vencimento: pagamento.dataVencimento.toISOString(),
          }
        : null,
      ultimaRedacao: ultimaRedacao
        ? {
            tema: ultimaRedacao.tema,
            data: ultimaRedacao.data.toISOString(),
            status: ultimaRedacao.status,
          }
        : null,
      avisos: avisos.map((a) => ({
        id: a.id,
        titulo: a.titulo,
        prioridade: a.prioridade,
      })),
    },
  });
}
