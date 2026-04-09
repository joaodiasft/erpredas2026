import { StatusAula } from "@prisma/client";

import { createAula, updateAulaStatus } from "@/actions/aulas";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { prisma } from "@/lib/prisma";
import { turmaIdsForUser } from "@/lib/scopes";
import { getSessionUser } from "@/lib/session";

export default async function AulasPage() {
  const me = await getSessionUser();
  if (!me) return null;
  const isAdmin = me.role === "ADMIN";
  const ids = await turmaIdsForUser(me);

  const turmas = await prisma.turma.findMany({
    where: { id: { in: ids } },
    include: { curso: true },
    orderBy: { nome: "asc" },
  });

  const aulas = await prisma.aula.findMany({
    where: { turmaId: { in: ids } },
    include: { turma: { include: { curso: true } } },
    orderBy: { data: "desc" },
    take: 150,
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Aulas</h2>
        <p className="text-sm text-muted-foreground">Calendário por turma — status conforme documentação.</p>
      </div>

      {isAdmin ? (
        <Card>
          <CardHeader>
            <CardTitle>Nova aula</CardTitle>
            <CardDescription>Data, turma, tema opcional e status.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={createAula} className="grid max-w-xl gap-3">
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
                <Label htmlFor="tema">Tema</Label>
                <Input id="tema" name="tema" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <select
                  id="status"
                  name="status"
                  required
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                >
                  {Object.values(StatusAula).map((s) => (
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
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Próximas / recentes</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-muted-foreground">
              <tr>
                <th className="py-2 pr-4">Data</th>
                <th className="py-2 pr-4">Turma</th>
                <th className="py-2 pr-4">Tema</th>
                <th className="py-2 pr-4">Status</th>
                {isAdmin ? <th className="py-2">Alterar</th> : null}
              </tr>
            </thead>
            <tbody>
              {aulas.map((a) => (
                <tr key={a.id} className="border-b border-border/60">
                  <td className="py-2 pr-4">{a.data.toISOString().slice(0, 10)}</td>
                  <td className="py-2 pr-4">
                    {a.turma.nome} ({a.turma.curso.nome})
                  </td>
                  <td className="py-2 pr-4">{a.tema ?? "—"}</td>
                  <td className="py-2 pr-4">{a.status}</td>
                  {isAdmin ? (
                    <td className="py-2">
                      <form action={updateAulaStatus} className="flex flex-wrap gap-2">
                        <input type="hidden" name="id" value={a.id} />
                        <select
                          name="status"
                          defaultValue={a.status}
                          className="h-9 rounded-md border border-input bg-transparent px-2 text-xs"
                        >
                          {Object.values(StatusAula).map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        <Button type="submit" size="sm" variant="outline">
                          OK
                        </Button>
                      </form>
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
