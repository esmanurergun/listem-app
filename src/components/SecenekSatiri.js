import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTema } from "../context/TemaContext";

export default function SecenekSatiri({ secenekler, secili, onSec }) {
  const { renk: RENK } = useTema();
  const styles = stiller(RENK);

  return (
    <View style={styles.satir}>
      {secenekler.map((s) => (
        <Pressable
          key={s}
          onPress={() => onSec(s)}
          style={[styles.chip, s === secili && styles.chipSecili]}
        >
          <Text style={[styles.yazi, s === secili && styles.yaziSecili]}>{s}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const stiller = (RENK) =>
  StyleSheet.create({
    satir: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
    chip: {
      minHeight: 44,
      paddingHorizontal: 16,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: RENK.girdiKenar,
      backgroundColor: RENK.yuzey,
      justifyContent: "center",
    },
    chipSecili: { backgroundColor: RENK.vurgu, borderColor: RENK.vurgu },
    yazi: { fontSize: 14, fontWeight: "600", color: RENK.yazi },
    yaziSecili: { color: RENK.beyaz },
  });