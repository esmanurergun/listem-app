import { Text, View } from "react-native";
import { useTema } from "../context/TemaContext";

export default function Rozet({ durum, buyuk = false }) {
  const { renk: RENK } = useTema();
  const r = RENK.rozet[durum];

  return (
    <View
      style={{
        backgroundColor: r.zemin,
        borderRadius: 10,
        paddingHorizontal: buyuk ? 14 : 10,
        paddingVertical: buyuk ? 6 : 4,
      }}
    >
      <Text style={{ color: r.yazi, fontWeight: "bold", fontSize: buyuk ? 14 : 12 }}>
        {durum}
      </Text>
    </View>
  );
}