import { useState } from "react";
import { View, Text, TextInput, FlatList, Pressable, ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useKayitlar } from "../context/KayitContext";
import KayitKarti from "../components/KayitKarti";
import SecenekSatiri from "../components/SecenekSatiri";
import { TURLER } from "../data/sabitler";
import { RENK } from "../data/tema";

export default function Liste() {
  const router = useRouter();
  const { kayitlar, yuklendi, hata } = useKayitlar();
  const [arama, setArama] = useState("");
  const [turFiltre, setTurFiltre] = useState("Tümü");

  const gorunen = kayitlar.filter(
    (k) =>
      k.baslik.toLocaleLowerCase("tr").includes(arama.toLocaleLowerCase("tr")) &&
      (turFiltre === "Tümü" || k.tur === turFiltre)
  );

  function icerik() {
    if (!yuklendi) return <ActivityIndicator size="large" color={RENK.vurgu} style={{ marginTop: 40 }} />;
    if (hata !== "") return <Text style={styles.mesaj}>{hata}</Text>;
    if (kayitlar.length === 0)
      return <Text style={styles.mesaj}>Henüz kayıt yok. Aşağıdaki "Ekle" butonuyla ilk kaydını ekle.</Text>;
    if (gorunen.length === 0) return <Text style={styles.mesaj}>Sonuç bulunamadı.</Text>;
    return (
      <FlatList
        data={gorunen}
        keyExtractor={(k) => k.id}
        contentContainerStyle={{ gap: 12, paddingBottom: 12 }}
        renderItem={({ item }) => (
          <KayitKarti kayit={item} onPress={() => router.push(`/kayit/${item.id}`)} />
        )}
      />
    );
  }

  return (
    <SafeAreaView style={styles.ekran}>
      <View style={styles.ust}>
        <Text style={styles.baslik}>Listem</Text>
        <TextInput
          style={styles.girdi}
          value={arama}
          onChangeText={setArama}
          placeholder="Başlık ara"
          accessibilityLabel="Başlık ara"
        />
        <SecenekSatiri secenekler={["Tümü", ...TURLER]} secili={turFiltre} onSec={setTurFiltre} />
      </View>

      <View style={styles.liste}>{icerik()}</View>

      <View style={styles.alt}>
        <Pressable style={styles.buton} onPress={() => router.push("/ekle")}>
          <Text style={styles.butonYazi}>+ Ekle</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: RENK.zemin },
  ust: { padding: 20, gap: 12 },
  baslik: { fontSize: 28, fontWeight: "bold", color: RENK.yazi },
  girdi: {
    height: 48, borderWidth: 1, borderColor: "#6E7F90", borderRadius: 12,
    paddingHorizontal: 14, fontSize: 15, backgroundColor: RENK.beyaz, color: RENK.yazi,
  },
  liste: { flex: 1, paddingHorizontal: 20 },
  mesaj: { textAlign: "center", marginTop: 40, fontSize: 15, color: RENK.soluk },
  alt: { padding: 20, backgroundColor: RENK.beyaz, borderTopWidth: 1, borderTopColor: RENK.kenar },
  buton: { height: 50, borderRadius: 12, backgroundColor: RENK.vurgu, alignItems: "center", justifyContent: "center" },
  butonYazi: { color: RENK.beyaz, fontSize: 16, fontWeight: "bold" },
});