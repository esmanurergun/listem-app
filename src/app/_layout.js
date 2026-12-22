import { Stack } from "expo-router";
import { View } from "react-native";
import { KayitProvider } from "../context/KayitContext";
import { TemaProvider, useTema } from "../context/TemaContext";

function Kabuk() {
  const { renk: RENK } = useTema();

  return (
    <View style={{ flex: 1, backgroundColor: RENK.zemin, alignItems: "center" }}>
      <View style={{ flex: 1, width: "100%", maxWidth: 700 }}>
        <Stack
          screenOptions={{ headerShown: false, contentStyle: { backgroundColor: RENK.zemin } }}
        />
      </View>
    </View>
  );
}

export default function Layout() {
  return (
    <TemaProvider>
      <KayitProvider>
        <Kabuk />
      </KayitProvider>
    </TemaProvider>
  );
}