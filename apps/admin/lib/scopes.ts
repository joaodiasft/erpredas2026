import type { Prisma, UserRole } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import type { SessionUser } from "@/lib/session";

export function turmaWhereForRole(
  role: UserRole,
  userId: string,
): Prisma.TurmaWhereInput {
  if (role === "ADMIN") return {};
  if (role === "PROFESSOR") return { professor: { userId } };
  return { id: "__none__" };
}

export async function turmaIdsForUser(user: SessionUser): Promise<string[]> {
  if (user.role === "ADMIN") {
    const rows = await prisma.turma.findMany({ select: { id: true } });
    return rows.map((r) => r.id);
  }
  if (user.role === "PROFESSOR") {
    const rows = await prisma.turma.findMany({
      where: { professor: { userId: user.id } },
      select: { id: true },
    });
    return rows.map((r) => r.id);
  }
  return [];
}
