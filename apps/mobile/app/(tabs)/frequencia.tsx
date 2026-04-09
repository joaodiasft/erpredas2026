import { StyleSheet, Text, View } from "react-native";

import { BRAND } from "@redas/types";

export default function FrequenciaScreen() {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>Frequência</Text>
      <Text style={styles.muted}>Percentual e histórico de presenças.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, padding: 24, backgroundColor: BRAND.background },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 8, color: BRAND.foreground },
  muted: { color: BRAND.muted, fontSize: 14 },
});
