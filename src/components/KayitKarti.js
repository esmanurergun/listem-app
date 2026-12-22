import { Pressable, StyleSheet, Text, View } from "react-native";
import { RENK } from "../data/tema";
import Yildizlar from "./Yildizlar";

export default function KayitKarti({ kayit, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.kart}>
      <View style={styles.metin}>
        <Text style={styles.baslik}>{kayit.baslik}</Text>
        <Text style={styles.alt}>{kayit.tur}</Text>
      </View>
      <View style={styles.sag}>
        <Text style={styles.durum}>{kayit.durum}</Text>
        <Yildizlar puan={kayit.puan} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    backgroundColor: RENK.yuzey,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: RENK.kenar,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  metin: { flex: 1, gap: 4 },
  baslik: { fontSize: 16, fontWeight: "bold", color: RENK.yazi },
  alt: { fontSize: 13, color: RENK.soluk },
  sag: { alignItems: "flex-end", gap: 6 },
  durum: { fontSize: 12, fontWeight: "bold", color: RENK.vurgu },
});