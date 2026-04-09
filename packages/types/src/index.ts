/**
 * Tipos compartilhados alinhados à documentação (VISÃO DO NEGÓCIO + RBAC).
 * Os enums espelham `UserRole` do Prisma — manter sincronizados com `prisma/schema.prisma`.
 */
export type UserRole = "ADMIN" | "PROFESSOR" | "ALUNO" | "RESPONSAVEL";

export const APP_NAME = "Redação Nota Mil Admin";

export const BRAND = {
  primary: "#e91e8c",
  background: "#ffffff",
  foreground: "#0a0a0a",
  muted: "#737373",
} as const;
