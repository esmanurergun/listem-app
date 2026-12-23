import { Feather } from "@expo/vector-icons";
import { View } from "react-native";
import { useTema } from "../context/TemaContext";

const IKONLAR = { Kitap: "book", Film: "film", Dizi: "tv" };

export default function TurIkonu({ tur, kutu = 44 }) {
  const { renk: RENK } = useTema();

  return (
    <View
      style={{
        width: kutu,
        height: kutu,
        borderRadius: kutu * 0.27,
        backgroundColor: RENK.ikonZemin,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Feather name={IKONLAR[tur]} size={kutu * 0.5} color={RENK.vurguYazi} />
    </View>
  );
}