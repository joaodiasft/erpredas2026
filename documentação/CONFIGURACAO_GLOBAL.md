# ⚙️ CONFIGURAÇÃO GLOBAL DO PROJETO — REDAÇÃO NOTA MIL

---

## 🔐 1. CHAVES DE AMBIENTE

Valores reais ficam em `.env` na raiz (Prisma) e em `apps/<app>/.env` ou `.env.local` (veja `.env.example` em cada pasta). **Não commitar** segredos nem colar chaves reais neste ficheiro.

### Supabase (projeto único para Auth + API)

```env
SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
NEXT_PUBLIC_SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
```

> Chaves do painel Supabase (CLI / dashboard): guarde só em `.env` local ou no painel da Vercel.

### Banco (Neon ou Supabase Postgres)

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require"
```

### Admin (Next.js — porta 3000)

```env
NEXT_PUBLIC_APP_URL="http://localhost:3000"
ADMIN_SECRET_TOKEN="defina-um-token-forte"
SUPABASE_STORAGE_BUCKET="materiais"
```

### Mobile (Expo)

Use **URL do projeto Supabase** (não use URL do painel Vercel como `EXPO_PUBLIC_SUPABASE_URL`).

```env
EXPO_PUBLIC_API_URL="http://192.168.0.10:3000"
EXPO_PUBLIC_SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
EXPO_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
```

Ajuste `EXPO_PUBLIC_API_URL` para o IP da máquina onde roda o Next admin na sua rede.

### Web aluno (Next.js — porta 3001)

```env
NEXT_PUBLIC_SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
API_UPSTREAM="http://127.0.0.1:3000"
```

### Opcionais (futuro / integrações)

```env
EXPO_PUSH_TOKEN=""
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
```

Repositório de referência: `https://github.com/joaodiasft/erpredas2026.git`
