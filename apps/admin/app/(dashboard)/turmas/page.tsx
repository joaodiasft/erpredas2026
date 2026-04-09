import { Modalidade } from "@prisma/client";

import { createTurma, toggleTurma } from "@/actions/turmas";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { prisma } from "@/lib/prisma";
import { turmaWhereForRole } from "@/lib/scopes";
import { getSessionUser } from "@/lib/session";

export default async function TurmasPage() {
  const me = await getSessionUser();
  if (!me) return null;
  const isAdmin = me.role === "ADMIN";

  const turmas = await prisma.turma.findMany({
    where: turmaWhereForRole(me.role, me.id),
    include: { curso: true, professor: { include: { user: true } } },
    orderBy: { nome: "asc" },
  });

  const cursos = await prisma.curso.findMany({ where: { ativo: true }, orderBy: { nome: "asc" } });
  const professores = await prisma.professor.findMany({
    where: { ativo: true, user: { ativo: true } },
    include: { user: true },
    orderBy: { user: { nome: "asc" } },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Turmas</h2>
        <p className="text-sm text-muted-foreground">
          Horários, modalidade e professor vinculado (documentação — turmas R1, R2…).
        </p>
      </div>

      {isAdmin ? (
        <Card>
          <CardHeader>
            <CardTitle>Nova turma</CardTitle>
            <CardDescription>Dias da semana: use códigos separados por vírgula (ex.: SEGUNDA,QUARTA).</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={createTurma} className="grid max-w-xl gap-3">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome</Label>
                <Input id="nome" name="nome" required placeholder="R1" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cursoId">Curso</Label>
                <select
                  id="cursoId"
                  name="cursoId"
                  required
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                >
                  {cursos.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="modalidade">Modalidade</Label>
                <select
                  id="modalidade"
                  name="modalidade"
                  required
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                >
                  {Object.values(Modalidade).map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="professorId">Professor (opcional)</Label>
                <select
                  id="professorId"
                  name="professorId"
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                >
                  <option value="">—</option>
                  {professores.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.user.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="diasSemana">Dias da semana</Label>
                <Input id="diasSemana" name="diasSemana" required placeholder="SEGUNDA,QUARTA" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="horarioInicio">Início</Label>
                  <Input id="horarioInicio" name="horarioInicio" required placeholder="18:30" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="horarioFim">Fim</Label>
                  <Input id="horarioFim" name="horarioFim" required placeholder="20:30" />
                </div>
              </div>
              <Button type="submit">Salvar</Button>
            </form>
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Lista</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-muted-foreground">
              <tr>
                <th className="py-2 pr-4">Turma</th>
                <th className="py-2 pr-4">Curso</th>
                <th className="py-2 pr-4">Modalidade</th>
                <th className="py-2 pr-4">Professor</th>
                <th className="py-2 pr-4">Ativo</th>
                {isAdmin ? <th className="py-2">Ações</th> : null}
              </tr>
            </thead>
            <tbody>
              {turmas.map((t) => (
                <tr key={t.id} className="border-b border-border/60">
                  <td className="py-2 pr-4">{t.nome}</td>
                  <td className="py-2 pr-4">{t.curso.nome}</td>
                  <td className="py-2 pr-4">{t.modalidade}</td>
                  <td className="py-2 pr-4">{t.professor?.user.nome ?? "—"}</td>
                  <td className="py-2 pr-4">{t.ativo ? "Sim" : "Não"}</td>
                  {isAdmin ? (
                    <td className="py-2">
                      <form action={toggleTurma}>
                        <input type="hidden" name="id" value={t.id} />
                        <Button type="submit" size="sm" variant="outline">
                          {t.ativo ? "Inativar" : "Reativar"}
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
