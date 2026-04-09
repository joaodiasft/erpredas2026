import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { BRAND, APP_NAME } from "@redas/types";

import { fetchMobileMe } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import type { MobileMeOk } from "@/lib/types";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={cardStyles.wrap}>
      <Text style={cardStyles.title}>{title}</Text>
      {children}
    </View>
  );
}

const cardStyles = StyleSheet.create({
  wrap: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  title: {
    fontSize: 13,
    fontWeight: "700",
    color: BRAND.primary,
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
});

export default function HomeScreen() {
  const { session } = useAuth();
  const [data, setData] = useState<MobileMeOk | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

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
      setRefreshing(false);
    }
  }, [session?.access_token]);

  useEffect(() => {
    setLoading(true);
    void load();
  }, [load]);

  function onRefresh() {
    setRefreshing(true);
    void load();
  }

  const saudacao = () => {
    const h = new Date().getHours();
    if (h < 12) return "Bom dia";
    if (h < 18) return "Boa tarde";
    return "Boa noite";
  };

  if (loading && !data) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={BRAND.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errTitle}>Não foi possível carregar</Text>
        <Text style={styles.errMsg}>{error}</Text>
        <Text style={styles.errHint}>
          Confira EXPO_PUBLIC_API_URL (Next.js na mesma rede) e se o aluno existe no Prisma.
        </Text>
      </View>
    );
  }

  const nome = data?.user.nome ?? "Aluno";
  const aluno = data?.aluno;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={BRAND.primary} />}
    >
      <Text style={styles.badge}>{APP_NAME.replace(" Admin", "")}</Text>
      <Text style={styles.greeting}>
        {saudacao()}, {nome.split(" ")[0]}
      </Text>
      {aluno ? (
        <Text style={styles.meta}>
          Matrícula {aluno.matricula}
          {aluno.turmas.length
            ? ` · ${aluno.turmas.map((t) => `${t.nome} (${t.curso})`).join(", ")}`
            : ""}
        </Text>
      ) : (
        <Text style={styles.warn}>
          Perfil sem ficha de aluno. Este app é para alunos cadastrados no sistema.
        </Text>
      )}

      {aluno ? (
        <>
          <Card title="Próxima aula">
            {aluno.proximaAula ? (
              <>
                <Text style={styles.body}>
                  {aluno.proximaAula.turma} · {new Date(aluno.proximaAula.data).toLocaleDateString("pt-BR")}
                </Text>
                <Text style={styles.mutedSmall}>Status: {aluno.proximaAula.status}</Text>
                {aluno.proximaAula.tema ? (
                  <Text style={styles.mutedSmall}>Tema: {aluno.proximaAula.tema}</Text>
                ) : null}
              </>
            ) : (
              <Text style={styles.mutedSmall}>Nenhuma aula futura agendada.</Text>
            )}
          </Card>

          <Card title="Financeiro">
            {aluno.pagamentoEmDestaque ? (
              <>
                <Text style={styles.body}>
                  {aluno.pagamentoEmDestaque.status} · R$ {aluno.pagamentoEmDestaque.valor}
                </Text>
                <Text style={styles.mutedSmall}>
                  Venc. {new Date(aluno.pagamentoEmDestaque.vencimento).toLocaleDateString("pt-BR")}
                </Text>
              </>
            ) : (
              <Text style={styles.mutedSmall}>Nenhum pagamento pendente ou vencido em destaque.</Text>
            )}
          </Card>

          <Card title="Redação">
            {aluno.ultimaRedacao ? (
              <>
                <Text style={styles.body}>{aluno.ultimaRedacao.tema}</Text>
                <Text style={styles.mutedSmall}>
                  {new Date(aluno.ultimaRedacao.data).toLocaleDateString("pt-BR")} ·{" "}
                  {aluno.ultimaRedacao.status.replace("_", " ")}
                </Text>
              </>
            ) : (
              <Text style={styles.mutedSmall}>Sem registro de redação ainda.</Text>
            )}
          </Card>

          <Card title="Avisos">
            {aluno.avisos.length ? (
              aluno.avisos.map((a) => (
                <Text key={a.id} style={styles.avisoLine}>
                  • {a.titulo}
                </Text>
              ))
            ) : (
              <Text style={styles.mutedSmall}>Nenhum aviso no momento.</Text>
            )}
          </Card>
        </>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: BRAND.background },
  content: { padding: 20, paddingBottom: 40 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24, backgroundColor: BRAND.background },
  badge: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
    color: BRAND.primary,
    marginBottom: 8,
  },
  greeting: { fontSize: 22, fontWeight: "700", color: BRAND.foreground, marginBottom: 6 },
  meta: { fontSize: 14, color: BRAND.muted, marginBottom: 16 },
  warn: { fontSize: 14, color: "#b45309", marginBottom: 16 },
  body: { fontSize: 15, color: BRAND.foreground, marginBottom: 4 },
  mutedSmall: { fontSize: 13, color: BRAND.muted },
  avisoLine: { fontSize: 14, color: BRAND.foreground, marginBottom: 6 },
  errTitle: { fontSize: 18, fontWeight: "600", marginBottom: 8, color: BRAND.foreground },
  errMsg: { fontSize: 14, color: "#dc2626", textAlign: "center", marginBottom: 12 },
  errHint: { fontSize: 12, color: BRAND.muted, textAlign: "center", lineHeight: 18 },
});
