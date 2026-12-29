# Listem

Okuduğun kitapları, izlediğin film ve dizileri tek yerde kaydedip takip etmeni sağlayan bir uygulama. Her kayıt için tür, durum (Sırada, Devam ediyor, Bitti) ve bittiğinde bir puan tutulur. Kayıtlar arama, tür filtresi ve sıralama ile bulunabilir.

Hazırlayan: Esma Nur ERGÜN

**Canlı uygulama:** https://esmanurergun.github.io/listem-app

**Tanıtım videosu:** [video bağlantısını buraya ekle]

## Ekran görüntüleri

| Liste | Yeni kayıt |
|---|---|
| ![Liste ekranı](docs/liste.png) | ![Yeni kayıt ekranı](docs/ekle.png) |

| Kayıt detayı | Koyu tema |
|---|---|
| ![Kayıt detayı](docs/detay.png) | ![Koyu tema](docs/koyu-tema.png) |

## Özellikler

- **Kayıt ekleme:** Başlık, tür, durum ve puan alanlı form. Başlık boş bırakılırsa ekranda hata mesajı çıkar.
- **Liste:** Özet kartı (kayıt sayısı ve durumlara göre dağılım), başlığa göre arama, türe göre filtre ve sıralama (en yeni, puana göre, A-Z).
- **Kayıt detayı:** `/kayit/[id]` adresiyle açılır. Sayfa yenilense de aynı kayıt görünür, kayıt silinmişse "Kayıt bulunamadı" ekranı çıkar.
- **Düzenleme:** Başlık, tür ve durum değiştirilebilir. Puan yalnızca durum "Bitti" iken verilir ve gösterilir.
- **Silme:** Tarayıcıda da çalışması için kendi onay kutusuyla (`Modal`) sorulur.
- **Kalıcı veri:** Kayıtlar cihazda saklanır, uygulama kapatılıp açılınca kaybolmaz.
- **Durum ekranları:** Boş liste, yükleniyor, hata ve sonuç bulunamadı mesajları.
- **Karanlık mod:** Tercih hatırlanır.
- **Erişilebilirlik:** Yalnızca ikon içeren butonlarda `accessibilityLabel` var. Geniş ekranda içerik ortalanır, telefonda tam genişlikte görünür.

## Kullanılan teknolojiler

| Teknoloji | Ne için |
|---|---|
| Expo ve React Native | Uygulama ve web çıktısı |
| Expo Router | Ekranlar arası gezinme ve `/kayit/[id]` gibi parametreli adresler |
| AsyncStorage | Kayıtların ve tema tercihinin cihazda saklanması |
| React Context | Kayıtların ve temanın uygulama genelinde paylaşılması |
| react-native-svg | Tür ikonlarının çizilmesi |
| gh-pages | GitHub Pages yayını |

**Seçmeli özellik:** Context ile karanlık mod. `TemaContext` açık ve koyu renk setlerinden birini bütün ekranlara dağıtır, seçim AsyncStorage'a yazılır ve uygulama açılırken okunur.

## Klasör yapısı

```
src/
  app/            Ekranlar (index, liste, ekle, kayit/[id]) ve kök yerleşim
  components/     KayitKarti, OzetKarti, Rozet, TurIkonu, Yildizlar,
                  SecenekSatiri, OnayKutusu
  context/        KayitContext (kayıtlar ve işlemler), TemaContext (tema)
  data/           tema.js (renkler), sabitler.js (tür ve durum listeleri)
assets/images/    Logo ve uygulama simgeleri
```

## Yerel kurulum

Node.js yüklü olmalı.

```bash
git clone https://github.com/esmanurergun/listem-app.git
cd listem-app
npm install
npx expo start
```

Tarayıcıda açmak için terminalde `w` tuşuna bas ya da `npx expo start --web` yaz. Telefonda denemek için Expo Go uygulamasıyla çıkan karekodu okut.

## Yayın

Uygulama GitHub Pages üzerinden yayınlanır. `app.json` içinde `baseUrl` depo adına (`/listem-app`) ayarlıdır.

```bash
npm run deploy
```

Komut uygulamayı derleyip `gh-pages` dalına gönderir. Birkaç dakika sonra canlı adres güncellenir.

## Veri ve gizlilik

Uygulamada sunucu, hesap ya da gizli anahtar yoktur, `.env` dosyası kullanılmaz. Veriler yalnızca kullanıcının cihazında (webde tarayıcının yerel depolamasında) saklanır. Başka bir cihazda ya da tarayıcıda liste boş başlar.

## Yapay zekâ kullanımı

Geliştirme sürecinde yapay zekâ aracından yararlanıldı. Hangi bölümlerde, ne kadar ve nasıl kullanıldığı teslim klasöründeki YZ kullanım beyanında yazılıdır.
