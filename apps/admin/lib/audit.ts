import type { Prisma, User, UserRole } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export async function writeAuditLog(input: {
  userId: string;
  role: UserRole;
  action: string;
  entity: string;
  oldValue?: Prisma.InputJsonValue;
  newValue?: Prisma.InputJsonValue;
  ip?: string | null;
  userAgent?: string | null;
}) {
  await prisma.auditLog.create({
    data: {
      userId: input.userId,
      role: input.role,
      action: input.action,
      entity: input.entity,
      oldValue: input.oldValue ?? undefined,
      newValue: input.newValue ?? undefined,
      ip: input.ip ?? undefined,
      userAgent: input.userAgent ?? undefined,
    },
  });
}

export async function auditFromUser(
  user: Pick<User, "id" | "role">,
  rest: Omit<Parameters<typeof writeAuditLog>[0], "userId" | "role">,
) {
  await writeAuditLog({ userId: user.id, role: user.role, ...rest });
}
