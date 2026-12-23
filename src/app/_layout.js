import { Stack, usePathname } from "expo-router";
import { View } from "react-native";
import { KayitProvider } from "../context/KayitContext";
import { TemaProvider, useTema } from "../context/TemaContext";

function Kabuk() {
  const { renk: RENK } = useTema();
  const yol = usePathname();
  const zemin = yol === "/" ? RENK.acilis : RENK.zemin; // "/" açılış ekranı

  return (
    <View style={{ flex: 1, backgroundColor: zemin, alignItems: "center" }}>
      <View style={{ flex: 1, width: "100%", maxWidth: 720 }}>
        <Stack
          screenOptions={{ headerShown: false, contentStyle: { backgroundColor: zemin } }}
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