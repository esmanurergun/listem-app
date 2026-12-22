import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import OnayKutusu from "../../components/OnayKutusu";
import Yildizlar from "../../components/Yildizlar";
import { useKayitlar } from "../../context/KayitContext";
import { useTema } from "../../context/TemaContext";
import { DURUMLAR } from "../../data/sabitler";

export default function Detay() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { kayitlar, yuklendi, durumIlerlet, sil, puanVer } = useKayitlar();
  const { renk: RENK } = useTema();
  const styles = stiller(RENK);
  const [onayAcik, setOnayAcik] = useState(false);

  const kayit = kayitlar.find((k) => k.id === id);

  function geri() {
    // Sayfa yenilenince geri gidilecek bir sayfa kalmayabilir
    if (router.canGoBack()) router.back();
    else router.replace("/liste");
  }

  function silOnayla() {
    setOnayAcik(false);
    router.replace("/liste"); // önce sayfadan çık, sonra sil
    sil(kayit.id);
  }

  const ustBar = (
    <Pressable onPress={geri} accessibilityLabel="Geri" style={styles.geri}>
      <Text style={styles.geriYazi}>←</Text>
    </Pressable>
  );

  // 1. Veri henüz okunmadı
  if (!yuklendi) {
    return (
      <SafeAreaView style={styles.ekran}>
        <ActivityIndicator size="large" color={RENK.vurguYazi} style={{ marginTop: 80 }} />
      </SafeAreaView>
    );
  }

  // 2. Bu id'ye ait kayıt yok
  if (!kayit) {
    return (
      <SafeAreaView style={styles.ekran}>
        <View style={styles.icerik}>
          {ustBar}
          <Text style={styles.mesaj}>Kayıt bulunamadı. Silinmiş olabilir.</Text>
          <Pressable style={styles.buton} onPress={() => router.replace("/liste")}>
            <Text style={styles.butonYazi}>Listeye dön</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const sira = DURUMLAR.indexOf(kayit.durum);
  const sonraki = DURUMLAR[sira + 1]; // son durumdaysa undefined olur
  const tarih = new Date(kayit.eklenmeTarihi).toLocaleDateString("tr-TR", {
    day: "numeric", month: "long", year: "numeric",
  });

  return (
    <SafeAreaView style={styles.ekran}>
      <View style={styles.icerik}>
        {ustBar}

        <View style={{ gap: 4 }}>
          <Text style={styles.baslik}>{kayit.baslik}</Text>
          <Text style={styles.alt}>{kayit.tur}</Text>
        </View>

        <View style={styles.satir}>
          <Text style={styles.durum}>{kayit.durum}</Text>
          <Yildizlar puan={kayit.puan} onSec={(n) => puanVer(kayit.id, n)} boyut={28} />
        </View>

        <Text style={styles.alt}>{tarih} tarihinde eklendi</Text>

        <View style={styles.alt2}>
          {sonraki ? (
            <Pressable style={styles.buton} onPress={() => durumIlerlet(kayit.id)}>
              <Text style={styles.butonYazi}>Durumu ilerlet: {sonraki}</Text>
            </Pressable>
          ) : (
            <Text style={styles.tamam}>Bu kayıt tamamlandı.</Text>
          )}
          <Pressable style={styles.silButon} onPress={() => setOnayAcik(true)}>
            <Text style={styles.silYazi}>Sil</Text>
          </Pressable>
        </View>
      </View>

      <OnayKutusu
        gorunur={onayAcik}
        baslik="Kaydı sil"
        mesaj={`"${kayit.baslik}" kalıcı olarak silinecek. Emin misin?`}
        onOnay={silOnayla}
        onVazgec={() => setOnayAcik(false)}
      />
    </SafeAreaView>
  );
}

const stiller = (RENK) =>
  StyleSheet.create({
    ekran: { flex: 1, backgroundColor: RENK.zemin },
    icerik: { flex: 1, padding: 20, gap: 20 },
    geri: {
      width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: RENK.girdiKenar,
      backgroundColor: RENK.yuzey, alignItems: "center", justifyContent: "center",
    },
    geriYazi: { fontSize: 20, color: RENK.yazi },
    baslik: { fontSize: 28, fontWeight: "bold", color: RENK.yazi },
    alt: { fontSize: 14, color: RENK.soluk },
    satir: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    durum: { fontSize: 14, fontWeight: "bold", color: RENK.vurguYazi },
    mesaj: { fontSize: 16, color: RENK.soluk, textAlign: "center", marginTop: 20 },
    alt2: { marginTop: "auto", gap: 12 },
    tamam: { textAlign: "center", color: RENK.soluk, fontSize: 15 },
    buton: { height: 50, borderRadius: 12, backgroundColor: RENK.vurgu, alignItems: "center", justifyContent: "center" },
    butonYazi: { color: RENK.beyaz, fontSize: 16, fontWeight: "bold" },
    silButon: {
      height: 50, borderRadius: 12, borderWidth: 2, borderColor: RENK.hata,
      backgroundColor: RENK.yuzey, alignItems: "center", justifyContent: "center",
    },
    silYazi: { color: RENK.hata, fontSize: 15, fontWeight: "bold" },
  });