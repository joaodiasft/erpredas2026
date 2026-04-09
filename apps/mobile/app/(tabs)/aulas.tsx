import { StyleSheet, Text, View } from "react-native";

import { BRAND } from "@redas/types";

export default function AulasScreen() {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>Aulas</Text>
      <Text style={styles.muted}>Calendário e status das aulas (documentação).</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, padding: 24, backgroundColor: BRAND.background },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 8, color: BRAND.foreground },
  muted: { color: BRAND.muted, fontSize: 14 },
});
