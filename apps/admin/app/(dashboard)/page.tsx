import { endOfDay, startOfDay } from "date-fns";

import { APP_NAME } from "@redas/types";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";

async function getMetrics() {
  const today = new Date();
  const start = startOfDay(today);
  const end = endOfDay(today);

  const [
    alunosAtivos,
    inadimplentes,
    vencendoHoje,
    atrasados,
    avisosAtivos,
    redacoesHoje,
  ] = await Promise.all([
    prisma.aluno.count({ where: { ativo: true } }),
    prisma.pagamento.findMany({
      where: { status: { in: ["VENCIDO", "PENDENTE"] } },
      distinct: ["alunoId"],
      select: { alunoId: true },
    }),
    prisma.pagamento.count({
      where: {
        dataVencimento: { gte: start, lte: end },
        status: { in: ["PENDENTE"] },
      },
    }),
    prisma.pagamento.count({ where: { status: "VENCIDO" } }),
    prisma.aviso.count({
      where: {
        ativo: true,
        dataInicio: { lte: end },
        OR: [{ dataFim: null }, { dataFim: { gte: start } }],
      },
    }),
    prisma.redacao.count({
      where: { data: { gte: start, lte: end } },
    }),
  ]);

  const inadimplentesCount = inadimplentes.length;

  return {
    alunosAtivos,
    inadimplentes: inadimplentesCount,
    vencendoHoje,
    atrasados,
    avisosAtivos,
    redacoesHoje,
  };
}

export default async function DashboardPage() {
  const session = await getSessionUser();
  const metrics = await getMetrics();

  const cards = [
    {
      title: "Alunos ativos",
      value: String(metrics.alunosAtivos),
      hint: "Total de alunos com cadastro ativo",
      emoji: "👥",
    },
    {
      title: "Inadimplência (alunos)",
      value: String(metrics.inadimplentes),
      hint: "Alunos com ao menos um pagamento pendente ou vencido",
      emoji: "💳",
    },
    {
      title: "Vencendo hoje",
      value: String(metrics.vencendoHoje),
      hint: "Parcelas com vencimento hoje ainda pendentes",
      emoji: "📅",
    },
    {
      title: "Atrasados",
      value: String(metrics.atrasados),
      hint: "Parcelas com status vencido",
      emoji: "⚠️",
    },
    {
      title: "Avisos ativos",
      value: String(metrics.avisosAtivos),
      hint: "Dentro da vigência",
      emoji: "📣",
    },
    {
      title: "Redações (hoje)",
      value: String(metrics.redacoesHoje),
      hint: "Registros de redação com data de hoje",
      emoji: "📝",
    },
  ] as const;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 text-primary">
          <span className="text-xl" aria-hidden>
            🎓
          </span>
          <span className="text-sm font-medium uppercase tracking-wide">Dashboard</span>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">{APP_NAME}</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Olá, <strong>{session?.nome}</strong>. Indicadores consolidados do banco de dados (Prisma).
          Professores veem apenas dados das próprias turmas nas telas específicas.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((m) => (
          <Card key={m.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{m.title}</CardTitle>
              <span className="text-muted-foreground" aria-hidden>
                {m.emoji}
              </span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{m.value}</div>
              <CardDescription className="pt-1">{m.hint}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Operação</CardTitle>
          <CardDescription>Use o menu lateral para cadastros, financeiro e relatórios.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Pagamentos vencendo e atrasados seguem as regras documentadas (alertas automáticos podem ser
          configurados nas próximas iterações).
        </CardContent>
      </Card>
    </div>
  );
}
