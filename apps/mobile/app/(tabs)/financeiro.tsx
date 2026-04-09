import { StyleSheet, Text, View } from "react-native";

import { BRAND } from "@redas/types";

export default function FinanceiroScreen() {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>Financeiro</Text>
      <Text style={styles.muted}>Mensalidades, vencimentos e status (somente leitura).</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, padding: 24, backgroundColor: BRAND.background },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 8, color: BRAND.foreground },
  muted: { color: BRAND.muted, fontSize: 14 },
});
