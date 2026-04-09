"use client";

import { useCallback, useEffect, useState } from "react";

import { APP_NAME } from "@redas/types";

import { fetchMobileMe } from "@/lib/api";
import { useAuth } from "@/lib/auth-provider";
import type { MobileMeOk } from "@/lib/types";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-[#f0f0f0] bg-card p-4 shadow-sm">
      <h2 className="mb-3 text-xs font-bold uppercase tracking-wide text-primary">{title}</h2>
      {children}
    </section>
  );
}

export function DashboardHome() {
  const { session } = useAuth();
  const [data, setData] = useState<MobileMeOk | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!session?.access_token) return;
    setError(null);
    try {
      const json = await fetchMobileMe(session.access_token);
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao carregar");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [session?.access_token]);

  useEffect(() => {
    setLoading(true);
    void load();
  }, [load]);

  function saudacao() {
    const h = new Date().getHours();
    if (h < 12) return "Bom dia";
    if (h < 18) return "Boa tarde";
    return "Boa noite";
  }

  if (loading && !data) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-muted border-t-primary"
          aria-label="Carregando"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center">
        <p className="text-lg font-semibold text-foreground">Não foi possível carregar</p>
        <p className="mt-2 text-sm text-red-600">{error}</p>
        <p className="mt-4 text-xs text-muted-foreground">
          Confira se o admin está em execução (porta 3000) e se o aluno existe no sistema.
        </p>
      </div>
    );
  }

  const nome = data?.user.nome ?? "Aluno";
  const aluno = data?.aluno;

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-primary">
          {APP_NAME.replace(" Admin", "")}
        </p>
        <h1 className="mt-1 text-2xl font-bold text-foreground">
          {saudacao()}, {nome.split(" ")[0]}
        </h1>
        {aluno ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Matrícula {aluno.matricula}
            {aluno.turmas.length
              ? ` · ${aluno.turmas.map((t) => `${t.nome} (${t.curso})`).join(", ")}`
              : ""}
          </p>
        ) : (
          <p className="mt-2 text-sm text-amber-800">
            Perfil sem ficha de aluno. Este portal é para alunos cadastrados no sistema.
          </p>
        )}
      </div>

      {aluno ? (
        <>
          <Card title="Próxima aula">
            {aluno.proximaAula ? (
              <>
                <p className="text-[15px] text-foreground">
                  {aluno.proximaAula.turma} ·{" "}
                  {new Date(aluno.proximaAula.data).toLocaleDateString("pt-BR")}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">Status: {aluno.proximaAula.status}</p>
                {aluno.proximaAula.tema ? (
                  <p className="text-sm text-muted-foreground">Tema: {aluno.proximaAula.tema}</p>
                ) : null}
              </>
            ) : (
              <p className="text-sm text-muted-foreground">Nenhuma aula futura agendada.</p>
            )}
          </Card>

          <Card title="Financeiro">
            {aluno.pagamentoEmDestaque ? (
              <>
                <p className="text-[15px] text-foreground">
                  {aluno.pagamentoEmDestaque.status} · R$ {aluno.pagamentoEmDestaque.valor}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Venc. {new Date(aluno.pagamentoEmDestaque.vencimento).toLocaleDateString("pt-BR")}
                </p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                Nenhum pagamento pendente ou vencido em destaque.
              </p>
            )}
          </Card>

          <Card title="Redação">
            {aluno.ultimaRedacao ? (
              <>
                <p className="text-[15px] text-foreground">{aluno.ultimaRedacao.tema}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {new Date(aluno.ultimaRedacao.data).toLocaleDateString("pt-BR")} ·{" "}
                  {aluno.ultimaRedacao.status.replace("_", " ")}
                </p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">Sem registro de redação ainda.</p>
            )}
          </Card>

          <Card title="Avisos">
            {aluno.avisos.length ? (
              <ul className="space-y-2">
                {aluno.avisos.map((a) => (
                  <li key={a.id} className="text-sm text-foreground">
                    • {a.titulo}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">Nenhum aviso no momento.</p>
            )}
          </Card>
        </>
      ) : null}
    </div>
  );
}
