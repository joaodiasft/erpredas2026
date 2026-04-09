import { PrioridadeAviso, TipoAviso } from "@prisma/client";

import { createAviso, toggleAvisoAtivo } from "@/actions/avisos";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";

export default async function AvisosPage() {
  const me = await getSessionUser();
  if (!me) return null;
  const isAdmin = me.role === "ADMIN";

  const avisos = await prisma.aviso.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const cursos = await prisma.curso.findMany({ where: { ativo: true } });
  const turmas = await prisma.turma.findMany({ where: { ativo: true }, include: { curso: true } });
  const alunos = await prisma.aluno.findMany({
    where: { ativo: true },
    include: { user: true },
    orderBy: { matricula: "asc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Avisos</h2>
        <p className="text-sm text-muted-foreground">
          Tipos GERAL, CURSO, TURMA ou ALUNO — somente admin cria (documentação).
        </p>
      </div>

      {isAdmin ? (
        <Card>
          <CardHeader>
            <CardTitle>Novo aviso</CardTitle>
            <CardDescription>Preencha público conforme o tipo selecionado.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={createAviso} className="grid max-w-xl gap-3">
              <div className="space-y-2">
                <Label htmlFor="titulo">Título</Label>
                <Input id="titulo" name="titulo" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="conteudo">Conteúdo</Label>
                <Textarea id="conteudo" name="conteudo" required rows={5} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="tipo">Tipo</Label>
                  <select
                    id="tipo"
                    name="tipo"
                    required
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                  >
                    {Object.values(TipoAviso).map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prioridade">Prioridade</Label>
                  <select
                    id="prioridade"
                    name="prioridade"
                    required
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                  >
                    {Object.values(PrioridadeAviso).map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input id="fixado" name="fixado" type="checkbox" className="h-4 w-4" />
                <Label htmlFor="fixado">Fixar</Label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="dataInicio">Início</Label>
                  <Input id="dataInicio" name="dataInicio" type="datetime-local" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dataFim">Fim (opcional)</Label>
                  <Input id="dataFim" name="dataFim" type="datetime-local" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="cursoId">Curso (se tipo CURSO)</Label>
                <select
                  id="cursoId"
                  name="cursoId"
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                >
                  <option value="">—</option>
                  {cursos.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="turmaId">Turma (se tipo TURMA)</Label>
                <select
                  id="turmaId"
                  name="turmaId"
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                >
                  <option value="">—</option>
                  {turmas.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.nome} ({t.curso.nome})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="alunoId">Aluno (se tipo ALUNO)</Label>
                <select
                  id="alunoId"
                  name="alunoId"
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                >
                  <option value="">—</option>
                  {alunos.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.matricula} — {a.user.nome}
                    </option>
                  ))}
                </select>
              </div>
              <Button type="submit">Publicar</Button>
            </form>
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Mural</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-muted-foreground">
              <tr>
                <th className="py-2 pr-4">Título</th>
                <th className="py-2 pr-4">Tipo</th>
                <th className="py-2 pr-4">Ativo</th>
                {isAdmin ? <th className="py-2">Ações</th> : null}
              </tr>
            </thead>
            <tbody>
              {avisos.map((a) => (
                <tr key={a.id} className="border-b border-border/60">
                  <td className="py-2 pr-4">{a.titulo}</td>
                  <td className="py-2 pr-4">{a.tipo}</td>
                  <td className="py-2 pr-4">{a.ativo ? "Sim" : "Não"}</td>
                  {isAdmin ? (
                    <td className="py-2">
                      <form action={toggleAvisoAtivo}>
                        <input type="hidden" name="id" value={a.id} />
                        <Button type="submit" size="sm" variant="outline">
                          {a.ativo ? "Desativar" : "Reativar"}
                        </Button>
                      </form>
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
          {avisos.length === 0 ? (
            <p className="py-4 text-sm text-muted-foreground">Nenhum aviso cadastrado.</p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
