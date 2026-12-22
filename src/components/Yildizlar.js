import { Pressable, Text, View } from "react-native";
import { useTema } from "../context/TemaContext";

export default function Yildizlar({ puan, onSec, boyut = 16 }) {
  const { renk: RENK } = useTema();

  return (
    <View style={{ flexDirection: "row", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((n) => {
        const yildiz = (
          <Text style={{ fontSize: boyut, color: RENK.yildiz }}>
            {n <= puan ? "★" : "☆"}
          </Text>
        );
        if (!onSec) return <View key={n}>{yildiz}</View>;
        return (
          <Pressable
            key={n}
            onPress={() => onSec(n)}
            accessibilityLabel={`${n} yıldız ver`}
            style={{ padding: 4 }}
          >
            {yildiz}
          </Pressable>
        );
      })}
    </View>
  );
}