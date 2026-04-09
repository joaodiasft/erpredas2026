import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { canAccessAdminPanel } from "@/lib/rbac";

export async function GET() {
  const user = await getSessionUser();
  if (!user || !canAccessAdminPanel(user.role)) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  const rows = await prisma.aluno.findMany({
    include: { user: true },
    orderBy: { matricula: "asc" },
  });

  const header = ["matricula", "nome", "email", "ativo", "dataNascimento"];
  const lines = [
    header.join(","),
    ...rows.map((r) =>
      [
        r.matricula,
        `"${r.user.nome.replace(/"/g, '""')}"`,
        r.user.email,
        r.ativo ? "sim" : "nao",
        r.dataNascimento.toISOString().slice(0, 10),
      ].join(","),
    ),
  ];

  const body = lines.join("\n");
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="alunos-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
