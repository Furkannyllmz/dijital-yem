# Dijital Yem – SMS Güvenlik Atölyesi

65 yaş ve üzeri bireylerin grup etkinliklerinde (3–5 kişilik masalar halinde, tek bir telefon veya tabletten) kısa mesaj (SMS) dolandırıcılıklarına karşı uygulamalı farkındalık kazanması amacıyla geliştirilmiş, tamamen istemci tarafında (client-side) çalışan "Mobile-First" interaktif simülasyon uygulamasıdır.

## Çalıştırma ve GitHub Pages Statik Yayın

```bash
npm install
npm run dev
```

Statik üretim çıktısı almak için:

```bash
npm run build
```

`vite.config.js` içinde `base: './'` tanımlı olduğundan `dist/` klasöründeki tüm dosya yolları görecelidir (relative) ve sunucu/veritabanı gerektirmeden doğrudan **GitHub Pages** üzerinde çalışır.

## Temel Özellikler

- **60+ Yaş Erişilebilirliği:** Büyük punto (en az 18px–21px gövde metinleri), yüksek kontrastlı ve göz yormayan açık tema (`#F7F7F5` arka plan, `#1F2937` metin, `#1E6B45` güvenli ve `#B91C1C` tuzak buton renkleri), emoji ve teknik terim içermeyen sade Türkçe anlatım.
- **Gerçekçi Telefon Maketi ve Bağlantı Tuzağı:** Mesaj içindeki sahte bağlantılara dokunulduğunda dış siteye çıkmadan kırmızı çerçeveli öğretici uyarı penceresi açılır ve cevap yanlış + bağlantı tıklaması olarak kaydedilir.
- **Kırmızı Bayrak Vurgusu:** Seçim sonrasında mesaj içindeki şüpheli kısımlar doğrudan telefon ekranı üzerinde işaretlenir ve renkli etiketlerle açıklanır.
- **Eğitmen İstatistik Paneli ve Kalıcı Hafıza:** Sağ üstteki **Eğitmen Paneli** (varsayılan sabit şifre: `1234`, panel içinden değiştirilebilir) tüm katılımcı sonuçlarını, genel başarı ortalamasını ve senaryo hata sayaçlarını `dijital_yem_stats_v1` anahtarı altında `localStorage` üzerinde kalıcı olarak saklar. Sayfa yenilendiğinde veya tarayıcı kapatılıp açıldığında oturum ve veriler korunur; yalnızca **Çıkış Yap** ile oturum kapatılır ve yalnızca **Verileri Sıfırla** onayıyla veriler silinir.

## Yeni Senaryo Ekleme

Tüm kısa mesaj senaryoları `src/data/scenarios.js` dosyası içindeki `SCENARIOS` dizisinde tutulmaktadır. Mevcut nesne yapısını kopyalayarak kolayca yeni tuzak veya güvenli mesaj senaryoları ekleyebilirsiniz.
