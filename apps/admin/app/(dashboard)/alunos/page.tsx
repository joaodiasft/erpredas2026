import { StatusMatricula } from "@prisma/client";

import { createAluno, criarMatricula, inativarAluno } from "@/actions/alunos";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { prisma } from "@/lib/prisma";
import { turmaIdsForUser } from "@/lib/scopes";
import { getSessionUser } from "@/lib/session";

export default async function AlunosPage() {
  const me = await getSessionUser();
  if (!me) return null;
  const isAdmin = me.role === "ADMIN";

  const ids = await turmaIdsForUser(me);
  const alunos = await prisma.aluno.findMany({
    where:
      me.role === "ADMIN"
        ? {}
        : {
            matriculas: { some: { turmaId: { in: ids }, status: StatusMatricula.ATIVA } },
          },
    include: {
      user: true,
      matriculas: { include: { turma: true, curso: true }, where: { status: StatusMatricula.ATIVA } },
    },
    orderBy: { matricula: "asc" },
  });

  const cursos = await prisma.curso.findMany({ where: { ativo: true } });
  const turmas = await prisma.turma.findMany({
    where: isAdmin ? { ativo: true } : { id: { in: ids } },
    include: { curso: true },
    orderBy: { nome: "asc" },
  });
  const responsaveis = await prisma.responsavel.findMany({ include: { user: true } });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Alunos</h2>
        <p className="text-sm text-muted-foreground">
          Matrícula automática no formato R0001. Professores veem apenas alunos das turmas vinculadas.
        </p>
      </div>

      {isAdmin ? (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Novo aluno</CardTitle>
              <CardDescription>
                Cria usuário com perfil ALUNO. Senha cria login no Supabase Auth se a service role
                estiver configurada no servidor.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form action={createAluno} className="grid max-w-xl gap-3">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome completo</Label>
                  <Input id="nome" name="nome" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail (login)</Label>
                  <Input id="email" name="email" type="email" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="telefone">Telefone</Label>
                  <Input id="telefone" name="telefone" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dataNascimento">Data de nascimento</Label>
                  <Input id="dataNascimento" name="dataNascimento" type="date" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endereco">Endereço</Label>
                  <Input id="endereco" name="endereco" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="senha">Senha inicial (Supabase Auth)</Label>
                  <Input id="senha" name="senha" type="password" minLength={6} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="responsavelId">Responsável (opcional)</Label>
                  <select
                    id="responsavelId"
                    name="responsavelId"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                  >
                    <option value="">—</option>
                    {responsaveis.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.user.nome}
                      </option>
                    ))}
                  </select>
                </div>
                <Button type="submit">Cadastrar</Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Nova matrícula</CardTitle>
              <CardDescription>Máximo de 2 cursos ativos por aluno (regra de negócio).</CardDescription>
            </CardHeader>
            <CardContent>
              <form action={criarMatricula} className="grid max-w-xl gap-3">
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
                <Button type="submit">Matricular</Button>
              </form>
            </CardContent>
          </Card>
        </>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Lista</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-muted-foreground">
              <tr>
                <th className="py-2 pr-4">Matrícula</th>
                <th className="py-2 pr-4">Nome</th>
                <th className="py-2 pr-4">E-mail</th>
                <th className="py-2 pr-4">Turmas ativas</th>
                <th className="py-2 pr-4">Ativo</th>
                {isAdmin ? <th className="py-2">Ações</th> : null}
              </tr>
            </thead>
            <tbody>
              {alunos.map((a) => (
                <tr key={a.id} className="border-b border-border/60">
                  <td className="py-2 pr-4 font-mono text-xs">{a.matricula}</td>
                  <td className="py-2 pr-4">{a.user.nome}</td>
                  <td className="py-2 pr-4">{a.user.email}</td>
                  <td className="py-2 pr-4">
                    {a.matriculas.map((m) => `${m.turma.nome} (${m.curso.nome})`).join(", ") || "—"}
                  </td>
                  <td className="py-2 pr-4">{a.ativo ? "Sim" : "Não"}</td>
                  {isAdmin ? (
                    <td className="py-2">
                      {a.ativo ? (
                        <form action={inativarAluno}>
                          <input type="hidden" name="id" value={a.id} />
                          <Button type="submit" size="sm" variant="destructive">
                            Inativar
                          </Button>
                        </form>
                      ) : (
                        "—"
                      )}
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
