import { createCurso, toggleCurso } from "@/actions/cursos";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";

export default async function CursosPage() {
  const me = await getSessionUser();
  const isAdmin = me?.role === "ADMIN";
  const cursos = await prisma.curso.findMany({ orderBy: { nome: "asc" } });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Cursos</h2>
        <p className="text-sm text-muted-foreground">
          Redação, Exatas e Matemática (catálogo institucional — documentação).
        </p>
      </div>

      {isAdmin ? (
        <Card>
          <CardHeader>
            <CardTitle>Novo curso</CardTitle>
            <CardDescription>Apenas administradores podem criar ou inativar cursos.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={createCurso} className="grid max-w-xl gap-3">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome</Label>
                <Input id="nome" name="nome" required placeholder="Ex.: Redação" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="descricao">Descrição</Label>
                <Textarea id="descricao" name="descricao" rows={3} />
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
                <th className="py-2 pr-4">Nome</th>
                <th className="py-2 pr-4">Ativo</th>
                {isAdmin ? <th className="py-2">Ações</th> : null}
              </tr>
            </thead>
            <tbody>
              {cursos.map((c) => (
                <tr key={c.id} className="border-b border-border/60">
                  <td className="py-2 pr-4">{c.nome}</td>
                  <td className="py-2 pr-4">{c.ativo ? "Sim" : "Não"}</td>
                  {isAdmin ? (
                    <td className="py-2">
                      <form action={toggleCurso}>
                        <input type="hidden" name="id" value={c.id} />
                        <Button type="submit" size="sm" variant="outline">
                          {c.ativo ? "Inativar" : "Reativar"}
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
