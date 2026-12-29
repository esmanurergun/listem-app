import { View } from "react-native";
import Svg, { Path, Polyline, Rect } from "react-native-svg";
import { useTema } from "../context/TemaContext";

function Cizim({ tur, renk, boyut }) {
  const ortak = {
    stroke: renk,
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
  };

  return (
    <Svg width={boyut} height={boyut} viewBox="0 0 24 24">
      {tur === "Kitap" && (
        <>
          <Path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" {...ortak} />
          <Path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" {...ortak} />
        </>
      )}
      {tur === "Film" && (
        <>
          <Rect x="2" y="2" width="20" height="20" rx="2.18" {...ortak} />
          <Path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5" {...ortak} />
        </>
      )}
      {tur === "Dizi" && (
        <>
          <Rect x="2" y="7" width="20" height="15" rx="2" {...ortak} />
          <Polyline points="17 2 12 7 7 2" {...ortak} />
        </>
      )}
    </Svg>
  );
}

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
      <Cizim tur={tur} renk={RENK.vurguYazi} boyut={kutu * 0.5} />
    </View>
  );
}