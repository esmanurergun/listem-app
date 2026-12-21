import { Modal, View, Text, Pressable, StyleSheet } from "react-native";
import { RENK } from "../data/tema";

export default function OnayKutusu({ gorunur, baslik, mesaj, onOnay, onVazgec }) {
  return (
    <Modal visible={gorunur} transparent animationType="fade" onRequestClose={onVazgec}>
      <View style={styles.perde}>
        <View style={styles.kutu}>
          <Text style={styles.baslik}>{baslik}</Text>
          <Text style={styles.mesaj}>{mesaj}</Text>
          <View style={styles.satir}>
            <Pressable style={[styles.buton, styles.vazgec]} onPress={onVazgec}>
              <Text style={styles.vazgecYazi}>Vazgeç</Text>
            </Pressable>
            <Pressable style={[styles.buton, styles.sil]} onPress={onOnay}>
              <Text style={styles.silYazi}>Sil</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  perde: { flex: 1, backgroundColor: "rgba(0,0,0,0.45)", justifyContent: "center", padding: 24 },
  kutu: { backgroundColor: RENK.beyaz, borderRadius: 16, padding: 20, gap: 12, maxWidth: 420, width: "100%", alignSelf: "center" },
  baslik: { fontSize: 20, fontWeight: "bold", color: RENK.yazi },
  mesaj: { fontSize: 15, color: RENK.soluk },
  satir: { flexDirection: "row", gap: 12, marginTop: 8 },
  buton: { flex: 1, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  vazgec: { borderWidth: 2, borderColor: RENK.vurgu, backgroundColor: RENK.beyaz },
  vazgecYazi: { color: RENK.vurgu, fontWeight: "bold", fontSize: 15 },
  sil: { backgroundColor: RENK.hata },
  silYazi: { color: RENK.beyaz, fontWeight: "bold", fontSize: 15 },
});