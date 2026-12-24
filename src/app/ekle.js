import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SecenekSatiri from "../components/SecenekSatiri";
import Yildizlar from "../components/Yildizlar";
import { useKayitlar } from "../context/KayitContext";
import { useTema } from "../context/TemaContext";
import { DURUMLAR, TURLER } from "../data/sabitler";

export default function Ekle() {
  const router = useRouter();
  const { id } = useLocalSearchParams(); // düzenlemede dolu, yeni kayıtta undefined
  const { kayitlar, yuklendi, ekle, guncelle } = useKayitlar();
  const { renk: RENK } = useTema();
  const styles = stiller(RENK);

  const duzenlenen = id ? kayitlar.find((k) => k.id === id) : null;

  const [baslik, setBaslik] = useState("");
  const [tur, setTur] = useState("Kitap");
  const [durum, setDurum] = useState("Sırada");
  const [puan, setPuan] = useState(0);
  const [hata, setHata] = useState("");
  const [doldu, setDoldu] = useState(false);

  // Düzenleme modunda form, kayıt okunur okunmaz bir kez doldurulur
  useEffect(() => {
    if (duzenlenen && !doldu) {
      setBaslik(duzenlenen.baslik);
      setTur(duzenlenen.tur);
      setDurum(duzenlenen.durum);
      setPuan(duzenlenen.puan);
      setDoldu(true);
    }
  }, [duzenlenen, doldu]);

  function geri() {
    if (router.canGoBack()) router.back();
    else router.replace("/liste");
  }

  function kaydet() {
    if (baslik.trim() === "") {
      setHata("Başlık boş bırakılamaz.");
      return;
    }
    const alanlar = { baslik: baslik.trim(), tur, durum, puan: durum === "Bitti" ? puan : 0 };
    if (duzenlenen) guncelle(duzenlenen.id, alanlar);
    else ekle(alanlar);
    geri();
  }

  // Düzenleme modunda kayıtlar okunana kadar bekle
  if (id && !yuklendi) {
    return (
      <SafeAreaView style={styles.ekran}>
        <ActivityIndicator size="large" color={RENK.vurguYazi} style={{ marginTop: 80 }} />
      </SafeAreaView>
    );
  }

  // Düzenlenecek kayıt bulunamadı
  if (id && !duzenlenen) {
    return (
      <SafeAreaView style={styles.ekran}>
        <View style={styles.icerik}>
          <Text style={styles.mesaj}>Kayıt bulunamadı.</Text>
          <Pressable style={styles.buton} onPress={() => router.replace("/liste")}>
            <Text style={styles.butonYazi}>Listeye dön</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.ekran}>
      <ScrollView contentContainerStyle={styles.icerik}>
        <View style={styles.ust}>
          <Pressable onPress={geri} accessibilityLabel="Geri" style={styles.geri}>
            <Text style={styles.geriYazi}>←</Text>
          </Pressable>
          <Text style={styles.baslik}>{duzenlenen ? "Kaydı düzenle" : "Yeni kayıt"}</Text>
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
            placeholderTextColor={RENK.soluk}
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
      
      {durum === "Bitti" && (
        <View>
          <Text style={styles.etiket}>Puan</Text>
          <Yildizlar puan={puan} onSec={setPuan} boyut={32} />
        </View>
      )}

        <Pressable style={styles.buton} onPress={kaydet}>
          <Text style={styles.butonYazi}>{duzenlenen ? "Değişiklikleri kaydet" : "Kaydet"}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const stiller = (RENK) =>
  StyleSheet.create({
    ekran: { flex: 1, backgroundColor: RENK.zemin },
    icerik: { padding: 20, gap: 18 },
    ust: { flexDirection: "row", alignItems: "center", gap: 14 },
    geri: {
      width: 44, height: 44, borderRadius: 22, borderWidth: 1,
      borderColor: RENK.girdiKenar, backgroundColor: RENK.yuzey,
      alignItems: "center", justifyContent: "center",
    },
    geriYazi: { fontSize: 20, color: RENK.yazi },
    baslik: { fontSize: 28, fontWeight: "bold", color: RENK.yazi },
    etiket: { fontSize: 13, fontWeight: "bold", color: RENK.yazi, marginBottom: 6 },
    girdi: {
      height: 48, borderWidth: 1, borderColor: RENK.girdiKenar, borderRadius: 12,
      paddingHorizontal: 14, fontSize: 15, backgroundColor: RENK.yuzey, color: RENK.yazi,
    },
    girdiHata: { borderColor: RENK.hata, borderWidth: 2 },
    hata: { color: RENK.hata, fontSize: 13, marginTop: 6 },
    mesaj: { fontSize: 16, color: RENK.soluk, textAlign: "center", marginTop: 20 },
    buton: { height: 50, borderRadius: 12, backgroundColor: RENK.vurgu, alignItems: "center", justifyContent: "center" },
    butonYazi: { color: RENK.beyaz, fontSize: 16, fontWeight: "bold" },
  });