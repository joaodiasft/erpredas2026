# Deploy na Vercel — Painel Admin (Next.js)

O monorepo usa **pnpm** e **Prisma** na raiz. O deploy do **admin** deve usar a pasta `apps/admin` como *Root Directory*, mas instalar dependências e gerar o Prisma a partir da **raiz** do repositório.

## 1. Projeto na Vercel

1. [Vercel Dashboard](https://vercel.com) → **Add New** → **Project** → importe o repositório Git (`erpredas2026` ou o seu).
2. **Root Directory:** `apps/admin`  
   (Framework: Next.js — detectado pelo `package.json`.)
3. **Install Command** e **Build Command** já vêm de `apps/admin/vercel.json`:
   - Install: `cd ../.. && pnpm install --frozen-lockfile`
   - Build: `cd ../.. && pnpm run vercel:build`  
     (`vercel:build` = `prisma generate` + `pnpm --filter admin build`)

## 2. Variáveis de ambiente (Production)

Configure no projeto Vercel (Settings → Environment Variables), **no mínimo**:

| Nome | Observação |
|------|------------|
| `DATABASE_URL` | Connection string PostgreSQL (Neon, Supabase Postgres, etc.) |
| `NEXT_PUBLIC_SUPABASE_URL` | URL do projeto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Chave anon |
| `SUPABASE_SERVICE_ROLE_KEY` | Apenas servidor (rotas/API) |
| `NEXT_PUBLIC_APP_URL` | URL pública do deploy, ex. `https://seu-projeto.vercel.app` |
| `ADMIN_SECRET_TOKEN` | Token do fluxo admin documentado |

Opcional: `SUPABASE_STORAGE_BUCKET`.

**Preview:** duplique as mesmas variáveis para *Preview* se quiser PRs funcionando (use DB de staging ou o mesmo com cuidado).

## 3. Build local (teste antes do push)

Na raiz do repo:

```bash
pnpm install
pnpm run vercel:build
```

## 4. Portal web do aluno (`apps/web`)

Crie um **segundo** projeto Vercel:

- **Root Directory:** `apps/web`
- Install: `cd ../.. && pnpm install --frozen-lockfile`
- Build: `cd ../.. && pnpm run vercel:build:web` (definido na raiz; `vercel.json` em `apps/web` já chama isso.)
- Defina `API_UPSTREAM` com a URL **HTTPS** do projeto **admin** (ex. `https://admin.vercel.app`), para o rewrite `/api/*` bater no backend com Prisma.

## 5. Mobile / Expo

Não sobe no mesmo fluxo Vercel do Next; use **EAS Build** ou Expo Application Services.

## 6. Prisma Migrate em produção

Para produção estável, prefira `prisma migrate deploy` em CI ou localmente apontando para o mesmo `DATABASE_URL`, antes ou após o deploy.
