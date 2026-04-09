import { StatusFrequencia } from "@prisma/client";

import { upsertFrequencia } from "@/actions/frequencia";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { prisma } from "@/lib/prisma";
import { turmaIdsForUser } from "@/lib/scopes";
import { getSessionUser } from "@/lib/session";

export default async function FrequenciaPage() {
  const me = await getSessionUser();
  if (!me) return null;
  const isAdmin = me.role === "ADMIN";
  const ids = await turmaIdsForUser(me);

  const turmas = await prisma.turma.findMany({
    where: { id: { in: ids } },
    include: { curso: true },
    orderBy: { nome: "asc" },
  });

  const alunos = await prisma.aluno.findMany({
    where: {
      matriculas: { some: { turmaId: { in: ids } } },
    },
    include: { user: true },
    orderBy: { matricula: "asc" },
  });

  const registros = await prisma.frequencia.findMany({
    where: { turmaId: { in: ids } },
    include: { aluno: { include: { user: true } }, turma: true },
    orderBy: { data: "desc" },
    take: 150,
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Frequência</h2>
        <p className="text-sm text-muted-foreground">
          Lançamento por aluno, turma e data. Administrador grava; professor consulta.
        </p>
      </div>

      {isAdmin ? (
        <Card>
          <CardHeader>
            <CardTitle>Registrar / editar</CardTitle>
            <CardDescription>Mesmo dia + turma + aluno atualiza o registro existente.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={upsertFrequencia} className="grid max-w-xl gap-3">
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
                <Label htmlFor="data">Data</Label>
                <Input id="data" name="data" type="date" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <select
                  id="status"
                  name="status"
                  required
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                >
                  {Object.values(StatusFrequencia).map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="observacao">Observação</Label>
                <Input id="observacao" name="observacao" />
              </div>
              <Button type="submit">Salvar</Button>
            </form>
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Registros recentes</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-muted-foreground">
              <tr>
                <th className="py-2 pr-4">Data</th>
                <th className="py-2 pr-4">Aluno</th>
                <th className="py-2 pr-4">Turma</th>
                <th className="py-2 pr-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {registros.map((r) => (
                <tr key={r.id} className="border-b border-border/60">
                  <td className="py-2 pr-4">{r.data.toISOString().slice(0, 10)}</td>
                  <td className="py-2 pr-4">{r.aluno.user.nome}</td>
                  <td className="py-2 pr-4">{r.turma.nome}</td>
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
