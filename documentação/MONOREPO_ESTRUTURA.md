# Monorepo — estrutura de pastas e convenções

Gerado conforme `prompt/prompt2.md`: TypeScript, apps separados, packages compartilhados, camadas escaláveis.

---

## Árvore de pastas (visão geral)

```
.
├── apps/
│   ├── admin/                 # Next.js App Router — painel gestão
│   │   ├── app/               # rotas, layouts, API routes
│   │   ├── actions/           # Server Actions
│   │   ├── components/        # UI (admin): layout, auth, ui/*
│   │   ├── hooks/             # hooks React (use-*)
│   │   ├── lib/               # prisma, supabase, session, rbac*, utils locais
│   │   ├── repositories/      # acesso Prisma por agregado (evolução)
│   │   ├── services/          # orquestração domínio
│   │   ├── validators/        # Zod específico do admin
│   │   └── view-models/       # mapeamento domínio → UI
│   ├── mobile/                # Expo Router — app aluno/responsável
│   │   ├── app/               # rotas / tabs
│   │   ├── hooks/
│   │   ├── lib/               # supabase, api, auth-context
│   │   ├── repositories/
│   │   ├── services/
│   │   ├── validators/
│   │   └── view-models/
│   └── web/                   # Next.js — portal web do aluno
│       ├── app/
│       ├── components/
│       ├── hooks/
│       ├── lib/
│       ├── repositories/
│       ├── services/
│       ├── validators/
│       └── view-models/
├── packages/
│   ├── auth/                  # @redas/auth — RBAC compartilhado
│   ├── types/                 # @redas/types — tipos + marca
│   ├── utils/                 # @redas/utils — helpers puros
│   └── validators/            # @redas/validators — Zod comum
├── prisma/
│   ├── schema.prisma
│   ├── seed.ts
│   └── README.md
├── documentação/
├── package.json
└── pnpm-workspace.yaml
```

\* `apps/admin/lib/rbac.ts` reexporta `@redas/auth` para manter imports `@/lib/rbac` estáveis.

---

## Função de cada pasta

| Pasta / pacote | Função |
|----------------|--------|
| `apps/*/app` | Rotas e layouts (Next) ou Expo Router. |
| `apps/admin/actions` | Server Actions (mutações com Zod + sessão). |
| `apps/*/components` | Componentes de interface; `ui/` = primitivos reutilizáveis. |
| `apps/*/hooks` | Lógica de estado e efeitos React (`use-debounce`, etc.). |
| `apps/*/lib` | Infraestrutura do app: clientes Supabase, fetch, utilitários colados ao framework. |
| `apps/*/repositories` | Camada de persistência (Prisma no admin; REST/cache no mobile). |
| `apps/*/services` | Regras e orquestração entre repositório, validação e autorização. |
| `apps/*/validators` | Schemas Zod por tela/domínio no app. |
| `apps/*/view-models` | Funções puras que adaptam modelos para listas/formulários. |
| `packages/types` | Tipos e constantes de marca (`UserRole`, `BRAND`, `APP_NAME`). |
| `packages/auth` | Guards RBAC sem dependência de Next/Prisma. |
| `packages/utils` | Funções puras (formatação, strings). |
| `packages/validators` | Schemas Zod reutilizáveis (e-mail, paginação). |
| `prisma` | Schema único e seed na raiz (fonte de verdade do banco). |

---

## Padrões de nomeação

| Tipo | Convenção | Exemplo |
|------|-----------|---------|
| Pacotes npm | `@redas/<nome>` | `@redas/auth` |
| Hooks | `use` + PascalCase restante | `useDebouncedValue` |
| Componentes React | PascalCase | `AdminShell` |
| Server Actions | verbo + entidade | `createAluno`, `updateTurma` |
| Repositórios | `<entidade>.repository.ts` ou pasta por entidade | `aluno.repository.ts` |
| Services | `<entidade>.service.ts` | `pagamento.service.ts` |
| Validators | `<contexto>-schema.ts` | `aluno-schema.ts` |
| View models | `to<Algo>Row`, `map<Algo>ToForm` | `toAlunoRow` |
| Rotas Next | kebab-case em pastas | `app/(dashboard)/alunos/` |
| Variáveis ambiente | `NEXT_PUBLIC_*` (browser), resto servidor | `NEXT_PUBLIC_SUPABASE_URL` |

---

## Dependências entre camadas (recomendado)

```
components → hooks → services → repositories → Prisma
                ↘ validators (Zod)     ↗
view-models ← domínio (types Prisma / DTO)
```

- `packages/*` não importam `apps/*`.
- Apps importam `packages/*` e usam `transpilePackages` no Next onde necessário.

---

## Scripts úteis

- `pnpm dev:admin` — painel
- `pnpm dev:web` — portal aluno
- `pnpm dev:mobile` — Expo
- `pnpm db:generate` — cliente Prisma após mudar schema
