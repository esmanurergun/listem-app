import { StyleSheet, Text, View } from "react-native";
import { useTema } from "../context/TemaContext";

export default function OzetKarti({ kayitlar }) {
  const { renk: RENK } = useTema();
  const styles = stiller(RENK);

  const say = (durum) => kayitlar.filter((k) => k.durum === durum).length;
  const maddeler = [
    { etiket: "Kayıt", sayi: kayitlar.length },
    { etiket: "Bitti", sayi: say("Bitti") },
    { etiket: "Devam ediyor", sayi: say("Devam ediyor") },
    { etiket: "Sırada", sayi: say("Sırada") },
  ];

  return (
    <View style={styles.kart}>
      {maddeler.map((m) => (
        <View key={m.etiket} style={styles.madde}>
          <Text style={styles.sayi}>{m.sayi}</Text>
          <Text style={styles.etiket}>{m.etiket}</Text>
        </View>
      ))}
    </View>
  );
}

const stiller = (RENK) =>
  StyleSheet.create({
    kart: {
      backgroundColor: RENK.vurgu,
      borderRadius: 16,
      padding: 14,
      flexDirection: "row",
      justifyContent: "space-between",
    },
    madde: { gap: 2 },
    sayi: { fontSize: 22, fontWeight: "bold", color: RENK.beyaz },
    etiket: { fontSize: 12, color: "#E4EEF7" },
  });