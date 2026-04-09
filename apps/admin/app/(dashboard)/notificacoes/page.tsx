import { TipoNotificacao } from "@prisma/client";

import { createNotificacao } from "@/actions/notificacoes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";

export default async function NotificacoesPage() {
  const me = await getSessionUser();
  const isAdmin = me?.role === "ADMIN";
  if (!isAdmin) {
    return <p className="text-sm text-muted-foreground">Envio manual apenas para administradores.</p>;
  }

  const usuarios = await prisma.user.findMany({
    where: { ativo: true },
    orderBy: { nome: "asc" },
    take: 500,
  });

  const lista = await prisma.notificacao.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
    take: 80,
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Notificações</h2>
        <p className="text-sm text-muted-foreground">Disparo manual para um usuário do sistema.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Nova notificação</CardTitle>
          <CardDescription>Gravada no banco para o app (push em etapa futura).</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={createNotificacao} className="grid max-w-xl gap-3">
            <div className="space-y-2">
              <Label htmlFor="userId">Destinatário</Label>
              <select
                id="userId"
                name="userId"
                required
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
              >
                {usuarios.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.nome} ({u.email}) — {u.role}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="titulo">Título</Label>
              <Input id="titulo" name="titulo" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mensagem">Mensagem</Label>
              <Input id="mensagem" name="mensagem" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tipo">Tipo</Label>
              <select
                id="tipo"
                name="tipo"
                required
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
              >
                {Object.values(TipoNotificacao).map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <Button type="submit">Enviar</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recentes</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-muted-foreground">
              <tr>
                <th className="py-2 pr-4">Data</th>
                <th className="py-2 pr-4">Usuário</th>
                <th className="py-2 pr-4">Título</th>
                <th className="py-2 pr-4">Tipo</th>
                <th className="py-2 pr-4">Lida</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((n) => (
                <tr key={n.id} className="border-b border-border/60">
                  <td className="py-2 pr-4">{n.createdAt.toISOString().slice(0, 16)}</td>
                  <td className="py-2 pr-4">{n.user.nome}</td>
                  <td className="py-2 pr-4">{n.titulo}</td>
                  <td className="py-2 pr-4">{n.tipo}</td>
                  <td className="py-2 pr-4">{n.lida ? "Sim" : "Não"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
