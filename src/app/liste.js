import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import KayitKarti from "../components/KayitKarti";
import OzetKarti from "../components/OzetKarti";
import SecenekSatiri from "../components/SecenekSatiri";
import { useKayitlar } from "../context/KayitContext";
import { useTema } from "../context/TemaContext";
import { TURLER } from "../data/sabitler";

const SIRALAMALAR = ["En yeni", "Puana göre", "A-Z"];

export default function Liste() {
  const router = useRouter();
  const { kayitlar, yuklendi, hata } = useKayitlar();
  const { renk: RENK, koyu, temaDegistir } = useTema();
  const styles = stiller(RENK);
  const [arama, setArama] = useState("");
  const [turFiltre, setTurFiltre] = useState("Tümü");
  const [siralama, setSiralama] = useState("En yeni");

  const gorunen = kayitlar
    .filter(
      (k) =>
        k.baslik.toLocaleLowerCase("tr").includes(arama.toLocaleLowerCase("tr")) &&
        (turFiltre === "Tümü" || k.tur === turFiltre)
    )
    .sort((a, b) => {
      if (siralama === "Puana göre") return b.puan - a.puan;
      if (siralama === "A-Z") return a.baslik.localeCompare(b.baslik, "tr");
      return b.eklenmeTarihi.localeCompare(a.eklenmeTarihi);
    });

  function siralamaDegistir() {
    const sira = (SIRALAMALAR.indexOf(siralama) + 1) % SIRALAMALAR.length;
    setSiralama(SIRALAMALAR[sira]);
  }

  function icerik() {
    if (!yuklendi) return <ActivityIndicator size="large" color={RENK.vurguYazi} style={{ marginTop: 40 }} />;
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
        <View style={styles.baslikSatiri}>
          <Text style={styles.baslik}>Listem</Text>
          <Pressable
            onPress={temaDegistir}
            accessibilityLabel={koyu ? "Açık temaya geç" : "Koyu temaya geç"}
            style={styles.temaButon}
          >
            <Text style={styles.temaIkon}>{koyu ? "☀" : "☾"}</Text>
          </Pressable>
        </View>

        <OzetKarti kayitlar={kayitlar} />

        <TextInput
          style={styles.girdi}
          value={arama}
          onChangeText={setArama}
          placeholder="Başlık ara"
          placeholderTextColor={RENK.soluk}
          accessibilityLabel="Başlık ara"
        />
        <SecenekSatiri secenekler={["Tümü", ...TURLER]} secili={turFiltre} onSec={setTurFiltre} />

        <View style={styles.siraSatiri}>
          <Text style={styles.siraYazi}>{gorunen.length} sonuç</Text>
          <Pressable
            onPress={siralamaDegistir}
            accessibilityLabel={`Sıralama: ${siralama}. Değiştirmek için dokun`}
            style={styles.siraButon}
          >
            <Text style={styles.siraButonYazi}>Sırala: {siralama}</Text>
          </Pressable>
        </View>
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

const stiller = (RENK) =>
  StyleSheet.create({
    ekran: { flex: 1, backgroundColor: RENK.zemin },
    ust: { padding: 20, paddingBottom: 8, gap: 12 },
    baslikSatiri: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    baslik: { fontSize: 28, fontWeight: "bold", color: RENK.yazi },
    temaButon: {
      width: 44, height: 44, borderRadius: 22, borderWidth: 1,
      borderColor: RENK.girdiKenar, backgroundColor: RENK.yuzey,
      alignItems: "center", justifyContent: "center",
    },
    temaIkon: { fontSize: 20, color: RENK.yazi },
    girdi: {
      height: 48, borderWidth: 1, borderColor: RENK.girdiKenar, borderRadius: 12,
      paddingHorizontal: 14, fontSize: 15, backgroundColor: RENK.yuzey, color: RENK.yazi,
    },
    siraSatiri: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    siraYazi: { fontSize: 13, color: RENK.soluk },
    siraButon: { minHeight: 44, justifyContent: "center" },
    siraButonYazi: { fontSize: 13, fontWeight: "bold", color: RENK.vurguYazi },
    liste: { flex: 1, paddingHorizontal: 20 },
    mesaj: { textAlign: "center", marginTop: 40, fontSize: 15, color: RENK.soluk },
    alt: { padding: 20, backgroundColor: RENK.yuzey, borderTopWidth: 1, borderTopColor: RENK.kenar },
    buton: { height: 50, borderRadius: 12, backgroundColor: RENK.vurgu, alignItems: "center", justifyContent: "center" },
    butonYazi: { color: RENK.beyaz, fontSize: 16, fontWeight: "bold" },
  });