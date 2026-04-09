import { Pressable, StyleSheet, Text, View } from "react-native";

import { BRAND } from "@redas/types";

import { useAuth } from "@/lib/auth-context";

export default function PerfilScreen() {
  const { session, signOut } = useAuth();

  return (
    <View style={styles.box}>
      <Text style={styles.title}>Perfil</Text>
      <Text style={styles.line}>
        <Text style={styles.label}>E-mail: </Text>
        {session?.user.email ?? "—"}
      </Text>
      <Text style={styles.line}>
        <Text style={styles.label}>ID: </Text>
        {session?.user.id?.slice(0, 8) ?? "—"}…
      </Text>

      <Pressable style={styles.button} onPress={() => void signOut()}>
        <Text style={styles.buttonText}>Sair</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, padding: 24, backgroundColor: BRAND.background },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 16, color: BRAND.foreground },
  line: { fontSize: 15, marginBottom: 10, color: BRAND.foreground },
  label: { fontWeight: "600", color: BRAND.muted },
  button: {
    marginTop: 24,
    backgroundColor: BRAND.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
