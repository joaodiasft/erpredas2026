import { prisma } from "@/lib/prisma";

/** Formato R0001, R0002... (documentação — incremental, sem reuso). */
export async function gerarProximaMatricula(): Promise<string> {
  const last = await prisma.aluno.findFirst({
    orderBy: { matricula: "desc" },
    select: { matricula: true },
  });
  const n = last ? Number.parseInt(last.matricula.replace(/\D/g, ""), 10) + 1 : 1;
  if (!Number.isFinite(n) || n < 1) {
    return "R0001";
  }
  return `R${String(n).padStart(4, "0")}`;
}
