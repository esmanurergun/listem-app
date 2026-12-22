import { Stack } from "expo-router";
import { KayitProvider } from "../context/KayitContext";
import { TemaProvider } from "../context/TemaContext";

export default function Layout() {
  return (
    <TemaProvider>
      <KayitProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </KayitProvider>
    </TemaProvider>
  );
}