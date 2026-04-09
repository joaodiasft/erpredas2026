import { StatusRedacao } from "@prisma/client";

import { createRedacao } from "@/actions/redacoes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";

export default async function RedacoesPage() {
  const me = await getSessionUser();
  const isAdmin = me?.role === "ADMIN";
  if (!isAdmin) {
    return <p className="text-sm text-muted-foreground">Registro de redações apenas pelo administrador.</p>;
  }

  const alunos = await prisma.aluno.findMany({
    where: { ativo: true },
    include: { user: true },
    orderBy: { matricula: "asc" },
  });
  const turmas = await prisma.turma.findMany({
    where: { ativo: true },
    include: { curso: true },
    orderBy: { nome: "asc" },
  });

  const lista = await prisma.redacao.findMany({
    include: {
      aluno: { include: { user: true } },
      turma: true,
    },
    orderBy: { data: "desc" },
    take: 100,
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Redações</h2>
        <p className="text-sm text-muted-foreground">Entrega na recepção — status ENTREGUE / NÃO_ENTREGUE.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Registrar</CardTitle>
          <CardDescription>Associe aluno, turma, tema e data.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={createRedacao} className="grid max-w-xl gap-3">
            <div className="space-y-2">
              <Label htmlFor="alunoId">Aluno</Label>
              <select
                id="alunoId"
                name="alunoId"
                required
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
              >
                {alunos.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.matricula} — {a.user.nome}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="turmaId">Turma</Label>
              <select
                id="turmaId"
                name="turmaId"
                required
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
              >
                {turmas.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.nome} ({t.curso.nome})
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tema">Tema</Label>
              <Input id="tema" name="tema" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="data">Data</Label>
              <Input id="data" name="data" type="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantidade">Quantidade (opcional)</Label>
              <Input id="quantidade" name="quantidade" type="number" min={0} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <select
                id="status"
                name="status"
                required
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
              >
                {Object.values(StatusRedacao).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <Button type="submit">Salvar</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Histórico recente</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-muted-foreground">
              <tr>
                <th className="py-2 pr-4">Data</th>
                <th className="py-2 pr-4">Aluno</th>
                <th className="py-2 pr-4">Turma</th>
                <th className="py-2 pr-4">Tema</th>
                <th className="py-2 pr-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((r) => (
                <tr key={r.id} className="border-b border-border/60">
                  <td className="py-2 pr-4">{r.data.toISOString().slice(0, 10)}</td>
                  <td className="py-2 pr-4">{r.aluno.user.nome}</td>
                  <td className="py-2 pr-4">{r.turma.nome}</td>
                  <td className="py-2 pr-4">{r.tema}</td>
                  <td className="py-2 pr-4">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
