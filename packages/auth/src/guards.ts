import type { UserRole } from "@redas/types";

export type RoleHolder = { role: UserRole };

export function isAdmin(user: RoleHolder): boolean {
  return user.role === "ADMIN";
}

export function isProfessor(user: RoleHolder): boolean {
  return user.role === "PROFESSOR";
}

/** Painel web: apenas ADMIN e PROFESSOR (documentação). */
export function canAccessAdminPanel(role: UserRole): boolean {
  return role === "ADMIN" || role === "PROFESSOR";
}

export function requireAdmin(user: RoleHolder): void {
  if (!isAdmin(user)) {
    throw new Error("Apenas administradores podem executar esta ação.");
  }
}

export function requireAdminOrReadonlyProfessor(user: RoleHolder, action: "read" | "write"): void {
  if (action === "write") {
    requireAdmin(user);
    return;
  }
  if (!canAccessAdminPanel(user.role)) {
    throw new Error("Sem permissão.");
  }
}
