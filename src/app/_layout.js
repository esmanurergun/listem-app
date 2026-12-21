import { Stack } from "expo-router";
import { KayitProvider } from "../context/KayitContext";

export default function Layout() {
  return (
    <KayitProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </KayitProvider>
  );
}