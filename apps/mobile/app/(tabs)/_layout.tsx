import { Tabs } from "expo-router";

import { BRAND } from "@redas/types";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerTintColor: BRAND.primary,
        tabBarActiveTintColor: BRAND.primary,
        tabBarInactiveTintColor: BRAND.muted,
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Início", tabBarLabel: "Início" }} />
      <Tabs.Screen name="aulas" options={{ title: "Aulas" }} />
      <Tabs.Screen name="frequencia" options={{ title: "Frequência" }} />
      <Tabs.Screen name="financeiro" options={{ title: "Financeiro" }} />
      <Tabs.Screen name="avisos" options={{ title: "Avisos" }} />
      <Tabs.Screen name="perfil" options={{ title: "Perfil" }} />
    </Tabs>
  );
}
