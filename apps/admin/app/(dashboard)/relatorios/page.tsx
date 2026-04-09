import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSessionUser } from "@/lib/session";

export default async function RelatoriosPage() {
  const me = await getSessionUser();
  const isAdmin = me?.role === "ADMIN";
  if (!isAdmin) {
    return <p className="text-sm text-muted-foreground">Relatórios disponíveis apenas para administradores.</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Relatórios</h2>
        <p className="text-sm text-muted-foreground">Exportação inicial em CSV (Excel compatível).</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Exportações</CardTitle>
          <CardDescription>Baixe dados para análise externa.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 text-sm">
          <a
            className="text-primary underline underline-offset-4"
            href="/api/export/alunos"
            target="_blank"
            rel="noreferrer"
          >
            Exportar alunos (CSV)
          </a>
          <p className="text-muted-foreground">
            Relatórios financeiros, frequência e turmas podem seguir o mesmo padrão de API autenticada.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
