import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTema } from "../context/TemaContext";
import Rozet from "./Rozet";
import TurIkonu from "./TurIkonu";
import Yildizlar from "./Yildizlar";

export default function KayitKarti({ kayit, onPress }) {
  const { renk: RENK } = useTema();
  const styles = stiller(RENK);

  return (
    <Pressable onPress={onPress} style={styles.kart}>
      <TurIkonu tur={kayit.tur} />
      <View style={styles.metin}>
        <Text style={styles.baslik}>{kayit.baslik}</Text>
        <Text style={styles.alt}>{kayit.tur}</Text>
      </View>
      <View style={styles.sag}>
        <Rozet durum={kayit.durum} />
        {kayit.durum === "Bitti" && <Yildizlar puan={kayit.puan} />}
      </View>
    </Pressable>
  );
}

const stiller = (RENK) =>
  StyleSheet.create({
    kart: {
      backgroundColor: RENK.yuzey,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: RENK.kenar,
      padding: 14,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    metin: { flex: 1, gap: 4 },
    baslik: { fontSize: 16, fontWeight: "bold", color: RENK.yazi },
    alt: { fontSize: 13, color: RENK.soluk },
    sag: { alignItems: "flex-end", gap: 8 },
  });