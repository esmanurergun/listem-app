import { useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTema } from "../context/TemaContext";

function Satir({ genislik, nokta }) {
  return (
    <View style={styles.satir}>
      <View style={[styles.nokta, { backgroundColor: nokta }]} />
      <View style={[styles.cubuk, { width: genislik }]} />
    </View>
  );
}

export default function Acilis() {
  const router = useRouter();
  const { renk: RENK } = useTema();

  useEffect(() => {
    const zamanlayici = setTimeout(() => router.replace("/liste"), 2000);
    return () => clearTimeout(zamanlayici);
  }, []);

  return (
    <View style={[styles.ekran, { backgroundColor: RENK.zemin }]}>
      <View style={[styles.logo, { backgroundColor: RENK.vurgu }]} accessible accessibilityLabel="Listem logosu">
        <Satir genislik={37} nokta="#F2B84B" />
        <Satir genislik={30} nokta="#FFFFFF" />
        <Satir genislik={22} nokta="#FFFFFF" />
      </View>
      <Text style={[styles.ad, { color: RENK.yazi }]}>Listem</Text>
      <Text style={[styles.alt, { color: RENK.soluk }]}>Kitap, film ve dizi takibi</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  logo: { width: 120, height: 120, borderRadius: 32, justifyContent: "center", paddingLeft: 30, gap: 14, marginBottom: 8 },
  satir: { flexDirection: "row", alignItems: "center", gap: 10 },
  nokta: { width: 12, height: 12, borderRadius: 6 },
  cubuk: { height: 9, borderRadius: 5, backgroundColor: "#FFFFFF" },
  ad: { fontSize: 36, fontWeight: "bold" },
  alt: { fontSize: 15 },
});