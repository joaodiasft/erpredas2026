import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";

export default async function AuditoriaPage() {
  const me = await getSessionUser();
  const isAdmin = me?.role === "ADMIN";
  if (!isAdmin) {
    return <p className="text-sm text-muted-foreground">Auditoria restrita a administradores.</p>;
  }

  const logs = await prisma.auditLog.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Auditoria</h2>
        <p className="text-sm text-muted-foreground">Registro de ações críticas (documentação RBAC).</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Últimos eventos</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-muted-foreground">
              <tr>
                <th className="py-2 pr-4">Data</th>
                <th className="py-2 pr-4">Usuário</th>
                <th className="py-2 pr-4">Ação</th>
                <th className="py-2 pr-4">Entidade</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((l) => (
                <tr key={l.id} className="border-b border-border/60">
                  <td className="py-2 pr-4 whitespace-nowrap">{l.createdAt.toISOString()}</td>
                  <td className="py-2 pr-4">{l.user.nome}</td>
                  <td className="py-2 pr-4">{l.action}</td>
                  <td className="py-2 pr-4">{l.entity}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {logs.length === 0 ? (
            <p className="py-4 text-sm text-muted-foreground">Nenhum registro ainda.</p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
