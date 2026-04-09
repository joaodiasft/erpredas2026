import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSessionUser } from "@/lib/session";

export default async function ConfiguracoesPage() {
  const me = await getSessionUser();
  const isAdmin = me?.role === "ADMIN";
  if (!isAdmin) {
    return <p className="text-sm text-muted-foreground">Configurações apenas para administradores.</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Configurações</h2>
        <p className="text-sm text-muted-foreground">Parâmetros de ambiente e operação.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ambiente</CardTitle>
          <CardDescription>Variáveis necessárias (ver `.env.example` na raiz e apps).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>
            <code className="rounded bg-muted px-1 py-0.5">DATABASE_URL</code> — PostgreSQL (Neon ou Supabase
            Postgres)
          </p>
          <p>
            <code className="rounded bg-muted px-1 py-0.5">NEXT_PUBLIC_SUPABASE_URL</code> e{" "}
            <code className="rounded bg-muted px-1 py-0.5">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> — Auth e APIs
            públicas
          </p>
          <p>
            <code className="rounded bg-muted px-1 py-0.5">SUPABASE_SERVICE_ROLE_KEY</code> — apenas servidor (seed /
            criação de usuários Auth)
          </p>
          <p>
            <code className="rounded bg-muted px-1 py-0.5">ADMIN_SECRET_TOKEN</code> — token adicional para login
            administrativo
          </p>
          <p>
            <code className="rounded bg-muted px-1 py-0.5">SUPABASE_STORAGE_BUCKET</code> — bucket de materiais
            (Storage)
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Backup</CardTitle>
          <CardDescription>Backup automático e manual estão previstos na documentação.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Utilize exportações CSV e dumps do provedor Postgres até a rotina de backup estar integrada ao painel.
        </CardContent>
      </Card>
    </div>
  );
}
