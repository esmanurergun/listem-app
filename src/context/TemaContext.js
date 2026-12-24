import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";
import { ACIK, KOYU } from "../data/tema";

const ANAHTAR = "tema";
const TemaContext = createContext(null);

export function TemaProvider({ children }) {
  const [koyu, setKoyu] = useState(false);
  const [hazir, setHazir] = useState(false);

  // Uygulama açılınca kayıtlı temayı oku
  useEffect(() => {
    AsyncStorage.getItem(ANAHTAR)
      .then((m) => {
        if (m === "koyu") setKoyu(true);
      })
      .catch(() => {})
      .finally(() => setHazir(true));
  }, []);

  function temaDegistir() {
    const yeni = !koyu;
    setKoyu(yeni);
    AsyncStorage.setItem(ANAHTAR, yeni ? "koyu" : "acik").catch(() => {});
  }

  // Tema okunana kadar hiçbir şey çizme, yoksa önce açık tema görünüp sonra koyuya geçer
  if (!hazir) return null;

  return (
    <TemaContext.Provider value={{ renk: koyu ? KOYU : ACIK, koyu, temaDegistir }}>
      {children}
    </TemaContext.Provider>
  );
}

export function useTema() {
  return useContext(TemaContext);
}