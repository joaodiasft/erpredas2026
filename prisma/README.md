# Prisma

- `schema.prisma` — modelo de dados PostgreSQL.
- Documentação detalhada: `documentação/SCHEMA_PRISMA.md`.
- Comandos na **raiz** do monorepo: `pnpm db:generate`, `pnpm db:push`, `pnpm db:migrate`, `pnpm db:seed`.
- `DATABASE_URL` no `.env` da raiz (e duplicado em `apps/admin/.env.local` para o Next).
