import { StatusPagamento, TipoPagamento } from "@prisma/client";

import { createPagamento, updatePagamentoStatus } from "@/actions/pagamentos";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";

export default async function PagamentosPage() {
  const me = await getSessionUser();
  const isAdmin = me?.role === "ADMIN";
  if (!isAdmin) {
    return <p className="text-sm text-muted-foreground">Apenas administradores acessam o financeiro.</p>;
  }

  const pagamentos = await prisma.pagamento.findMany({
    include: { aluno: { include: { user: true } } },
    orderBy: { dataVencimento: "desc" },
    take: 200,
  });

  const alunos = await prisma.aluno.findMany({
    where: { ativo: true },
    include: { user: true },
    orderBy: { matricula: "asc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Pagamentos</h2>
        <p className="text-sm text-muted-foreground">Lançamentos manuais — documentação financeira.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Novo lançamento</CardTitle>
          <CardDescription>Valor, vencimento e tipo de cobrança.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={createPagamento} className="grid max-w-xl gap-3">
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
              <Label htmlFor="valor">Valor (R$)</Label>
              <Input id="valor" name="valor" type="number" step="0.01" required />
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
                  {Object.values(TipoPagamento).map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <select
                  id="status"
                  name="status"
                  required
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                >
                  {Object.values(StatusPagamento).map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="dataVencimento">Vencimento</Label>
              <Input id="dataVencimento" name="dataVencimento" type="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="observacao">Observação</Label>
              <Input id="observacao" name="observacao" />
            </div>
            <Button type="submit">Salvar</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Últimos lançamentos</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-muted-foreground">
              <tr>
                <th className="py-2 pr-4">Aluno</th>
                <th className="py-2 pr-4">Valor</th>
                <th className="py-2 pr-4">Tipo</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 pr-4">Vencimento</th>
                <th className="py-2">Atualizar</th>
              </tr>
            </thead>
            <tbody>
              {pagamentos.map((p) => (
                <tr key={p.id} className="border-b border-border/60">
                  <td className="py-2 pr-4">{p.aluno.user.nome}</td>
                  <td className="py-2 pr-4">{p.valor.toString()}</td>
                  <td className="py-2 pr-4">{p.tipo}</td>
                  <td className="py-2 pr-4">{p.status}</td>
                  <td className="py-2 pr-4">{p.dataVencimento.toISOString().slice(0, 10)}</td>
                  <td className="py-2">
                    <form action={updatePagamentoStatus} className="flex flex-wrap items-end gap-2">
                      <input type="hidden" name="id" value={p.id} />
                      <select
                        name="status"
                        defaultValue={p.status}
                        className="h-9 rounded-md border border-input bg-transparent px-2 text-xs"
                      >
                        {Object.values(StatusPagamento).map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <Input
                        name="dataPagamento"
                        type="date"
                        className="h-9 w-36 text-xs"
                        defaultValue={
                          p.dataPagamento ? p.dataPagamento.toISOString().slice(0, 10) : ""
                        }
                      />
                      <Button type="submit" size="sm" variant="outline">
                        Aplicar
                      </Button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
