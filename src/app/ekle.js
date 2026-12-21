import { useState } from "react";
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useKayitlar } from "../context/KayitContext";
import SecenekSatiri from "../components/SecenekSatiri";
import Yildizlar from "../components/Yildizlar";
import { TURLER, DURUMLAR } from "../data/sabitler";
import { RENK } from "../data/tema";

export default function Ekle() {
  const router = useRouter();
  const { ekle } = useKayitlar();

  const [baslik, setBaslik] = useState("");
  const [tur, setTur] = useState("Kitap");
  const [durum, setDurum] = useState("Sırada");
  const [puan, setPuan] = useState(0);
  const [hata, setHata] = useState("");

  function kaydet() {
    if (baslik.trim() === "") {
      setHata("Başlık boş bırakılamaz.");
      return;
    }
    ekle({ baslik: baslik.trim(), tur, durum, puan });
    router.back();
  }

  return (
    <SafeAreaView style={styles.ekran}>
      <ScrollView contentContainerStyle={styles.icerik}>
        <View style={styles.ust}>
          <Pressable onPress={() => router.back()} accessibilityLabel="Geri" style={styles.geri}>
            <Text style={styles.geriYazi}>←</Text>
          </Pressable>
          <Text style={styles.baslik}>Yeni kayıt</Text>
        </View>

        <View>
          <Text style={styles.etiket}>Başlık</Text>
          <TextInput
            style={[styles.girdi, hata !== "" && styles.girdiHata]}
            value={baslik}
            onChangeText={(m) => {
              setBaslik(m);
              setHata("");
            }}
            placeholder="Örn. Dune"
          />
          {hata !== "" && <Text style={styles.hata}>{hata}</Text>}
        </View>

        <View>
          <Text style={styles.etiket}>Tür</Text>
          <SecenekSatiri secenekler={TURLER} secili={tur} onSec={setTur} />
        </View>

        <View>
          <Text style={styles.etiket}>Durum</Text>
          <SecenekSatiri secenekler={DURUMLAR} secili={durum} onSec={setDurum} />
        </View>

        <View>
          <Text style={styles.etiket}>Puan</Text>
          <Yildizlar puan={puan} onSec={setPuan} boyut={32} />
        </View>

        <Pressable style={styles.buton} onPress={kaydet}>
          <Text style={styles.butonYazi}>Kaydet</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: RENK.zemin },
  icerik: { padding: 20, gap: 18 },
  ust: { flexDirection: "row", alignItems: "center", gap: 14 },
  geri: {
    width: 44, height: 44, borderRadius: 22, borderWidth: 1,
    borderColor: "#6E7F90", backgroundColor: RENK.beyaz,
    alignItems: "center", justifyContent: "center",
  },
  geriYazi: { fontSize: 20, color: RENK.yazi },
  baslik: { fontSize: 28, fontWeight: "bold", color: RENK.yazi },
  etiket: { fontSize: 13, fontWeight: "bold", color: RENK.yazi, marginBottom: 6 },
  girdi: {
    height: 48, borderWidth: 1, borderColor: "#6E7F90", borderRadius: 12,
    paddingHorizontal: 14, fontSize: 15, backgroundColor: RENK.beyaz, color: RENK.yazi,
  },
  girdiHata: { borderColor: RENK.hata, borderWidth: 2 },
  hata: { color: RENK.hata, fontSize: 13, marginTop: 6 },
  buton: { height: 50, borderRadius: 12, backgroundColor: RENK.vurgu, alignItems: "center", justifyContent: "center" },
  butonYazi: { color: RENK.beyaz, fontSize: 16, fontWeight: "bold" },
});