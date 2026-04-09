import {
  PrismaClient,
  StatusMatricula,
  StatusPagamento,
  StatusRedacao,
  TipoAviso,
  TipoPagamento,
  UserRole,
} from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@redacao.local";
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { nome: "Administrador", role: UserRole.ADMIN, ativo: true },
    create: {
      email: adminEmail,
      nome: "Administrador",
      role: UserRole.ADMIN,
      ativo: true,
    },
  });

  const profEmail = "professor@redacao.local";
  const profUser = await prisma.user.upsert({
    where: { email: profEmail },
    update: { nome: "Professor Demo", role: UserRole.PROFESSOR, ativo: true },
    create: {
      email: profEmail,
      nome: "Professor Demo",
      role: UserRole.PROFESSOR,
      ativo: true,
    },
  });

  const professor = await prisma.professor.upsert({
    where: { userId: profUser.id },
    update: { ativo: true },
    create: { userId: profUser.id },
  });

  const cursosSeed = [
    { nome: "Redação", descricao: "Curso principal de redação nota mil" },
    { nome: "Exatas", descricao: "Base numérica e ciências" },
    { nome: "Matemática", descricao: "Matemática aplicada" },
  ];

  for (const c of cursosSeed) {
    const existing = await prisma.curso.findFirst({ where: { nome: c.nome } });
    if (!existing) {
      await prisma.curso.create({ data: { nome: c.nome, descricao: c.descricao } });
    }
  }

  const cursoRedacao = await prisma.curso.findFirstOrThrow({ where: { nome: "Redação" } });
  const cursoExatas = await prisma.curso.findFirstOrThrow({ where: { nome: "Exatas" } });

  const turmaR1Nome = "R1";
  let turmaR1 = await prisma.turma.findFirst({
    where: { nome: turmaR1Nome, cursoId: cursoRedacao.id },
  });
  if (!turmaR1) {
    turmaR1 = await prisma.turma.create({
      data: {
        nome: turmaR1Nome,
        cursoId: cursoRedacao.id,
        modalidade: "PRESENCIAL",
        professorId: professor.id,
        diasSemana: ["SEGUNDA", "QUARTA"],
        horarioInicio: "18:30",
        horarioFim: "20:30",
      },
    });
  }

  const turmaE1Nome = "E1";
  let turmaE1 = await prisma.turma.findFirst({
    where: { nome: turmaE1Nome, cursoId: cursoExatas.id },
  });
  if (!turmaE1) {
    turmaE1 = await prisma.turma.create({
      data: {
        nome: turmaE1Nome,
        cursoId: cursoExatas.id,
        modalidade: "ONLINE",
        professorId: null,
        diasSemana: ["TERCA", "QUINTA"],
        horarioInicio: "19:00",
        horarioFim: "21:00",
      },
    });
  }

  const alunoEmail = "aluno@redacao.local";
  const alunoUser = await prisma.user.upsert({
    where: { email: alunoEmail },
    update: { nome: "Aluno Demo", role: UserRole.ALUNO, ativo: true },
    create: {
      email: alunoEmail,
      nome: "Aluno Demo",
      role: UserRole.ALUNO,
      ativo: true,
    },
  });

  const aluno = await prisma.aluno.upsert({
    where: { userId: alunoUser.id },
    update: {},
    create: {
      userId: alunoUser.id,
      matricula: "R0001",
      dataNascimento: new Date("2008-05-15"),
    },
  });

  const matExistente = await prisma.matricula.findFirst({
    where: { alunoId: aluno.id, turmaId: turmaR1.id },
  });
  if (!matExistente) {
    await prisma.matricula.create({
      data: {
        alunoId: aluno.id,
        turmaId: turmaR1.id,
        cursoId: cursoRedacao.id,
        status: StatusMatricula.ATIVA,
        codigo: "MAT-2026-00001",
        dataInicio: new Date(),
      },
    });
  }

  const pagExiste = await prisma.pagamento.findFirst({ where: { alunoId: aluno.id } });
  if (!pagExiste) {
    await prisma.pagamento.create({
      data: {
        alunoId: aluno.id,
        valor: 350,
        tipo: TipoPagamento.MENSALIDADE,
        status: StatusPagamento.PENDENTE,
        dataVencimento: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });
  }

  const redExiste = await prisma.redacao.findFirst({ where: { alunoId: aluno.id } });
  if (!redExiste) {
    await prisma.redacao.create({
      data: {
        alunoId: aluno.id,
        turmaId: turmaR1.id,
        tema: "Democracia e participação",
        data: new Date(),
        status: StatusRedacao.ENTREGUE,
      },
    });
  }

  const avisoGeral = await prisma.aviso.findFirst({ where: { titulo: "Boas-vindas ao sistema" } });
  if (!avisoGeral) {
    await prisma.aviso.create({
      data: {
        titulo: "Boas-vindas ao sistema",
        conteudo: "Este é um aviso geral de demonstração (tipo GERAL).",
        tipo: TipoAviso.GERAL,
        prioridade: "NORMAL",
        fixado: true,
        dataInicio: new Date(),
        ativo: true,
      },
    });
  }

  console.info("Seed OK:", {
    adminEmail,
    professorUser: profEmail,
    professorId: professor.id,
    turmas: [turmaR1.nome, turmaE1.nome],
    alunoEmail,
    alunoMatricula: aluno.matricula,
  });
  console.info(
    "Crie os mesmos e-mails no Supabase Auth para login; perfil Professor requer registro em `Professor` (feito neste seed).",
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
