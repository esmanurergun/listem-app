import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";
import { DURUMLAR } from "../data/sabitler";

const ANAHTAR = "kayitlar";
const KayitContext = createContext(null);

export function KayitProvider({ children }) {
  const [kayitlar, setKayitlar] = useState([]);
  const [yuklendi, setYuklendi] = useState(false);
  const [hata, setHata] = useState("");

  // Uygulama açılınca kayıtları telefondan oku
  useEffect(() => {
    async function oku() {
      try {
        const metin = await AsyncStorage.getItem(ANAHTAR);
        if (metin) setKayitlar(JSON.parse(metin));
      } catch (e) {
        setHata("Kayıtlar okunamadı.");
      } finally {
        setYuklendi(true);
      }
    }
    oku();
  }, []);

  // Kayıtlar her değiştiğinde telefona yaz
  useEffect(() => {
    if (!yuklendi) return; // okuma bitmeden yazma, yoksa eski veriyi boş listeyle ezersin
    AsyncStorage.setItem(ANAHTAR, JSON.stringify(kayitlar)).catch(() =>
      setHata("Kayıtlar kaydedilemedi.")
    );
  }, [kayitlar, yuklendi]);

  function ekle(yeni) {
    const kayit = {
      id: Date.now().toString(),
      eklenmeTarihi: new Date().toISOString(),
      ...yeni,
    };
    setKayitlar([kayit, ...kayitlar]); // push yok, yeni dizi oluşturuyoruz
  }

  function guncelle(id, alanlar) {
    setKayitlar(kayitlar.map((k) => (k.id === id ? { ...k, ...alanlar } : k)));
  }

  function durumIlerlet(id) {
    setKayitlar(
      kayitlar.map((k) => {
        if (k.id !== id) return k;
        const sira = Math.min(DURUMLAR.indexOf(k.durum) + 1, DURUMLAR.length - 1);
        return { ...k, durum: DURUMLAR[sira] };
      })
    );
  }

  function sil(id) {
    setKayitlar(kayitlar.filter((k) => k.id !== id));
  }

  function puanVer(id, puan) {
    setKayitlar(kayitlar.map((k) => (k.id === id ? { ...k, puan } : k)));
  }

  return (
    <KayitContext.Provider
      value={{ kayitlar, yuklendi, hata, ekle, guncelle, durumIlerlet, sil, puanVer }}
    >
      {children}
    </KayitContext.Provider>
  );
}

export function useKayitlar() {
  return useContext(KayitContext);
}