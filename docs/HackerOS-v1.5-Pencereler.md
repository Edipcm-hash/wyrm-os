# WYRM OS — v1.5: Pencere Yönetimi

> v1.4 üzerine: aynı anda **4 pencere**, düzenleme (tile), görev çubuğu entegrasyonu.

## 1. Kural

- Aynı anda en fazla **4 pencere** açık (mobil performans + okunabilirlik).
- 5.'yi açmaya çalışınca uyarı: "en fazla 4 pencere · birini kapat veya ⧉ ile düzenle".
- Aynı uygulama ikinci kez açılmaz; var olan pencere öne gelir.

## 2. Düzenleme (tile)

Tepsideki **⧉** düğmesi açık pencereleri ekrana göre dizer:

| Pencere | Yerleşim |
|---|---|
| 1 | tam ekran |
| 2 | sol / sağ yarım |
| 3 | sol tam, sağ üst + sağ alt |
| 4 | 2×2 ızgara |

- Düzenleme sonrası pencereler küçük moda geçer (daha küçük başlık, daha az iç boşluk).
- Düzenlenmiş pencere yine sürüklenebilir; sürükleyince "tiled" durumu bozulur.
- Pencere başlığındaki **▢** tam ekran / geri al.

## 3. Görev çubuğu

- Açık her pencere için bir düğme; tıklayınca öne gelir, aktif pencerede tekrar tıklayınca küçülür.
- Sağ tepside: **⧉ düzenle**, **▤ işler** (rozet), dil, saat, güç.

## 4. Kısayollar

`Ctrl+K` terminal · `Ctrl+M` posta · `Esc` menü/başlat kapat.

## 5. Sonraki iyileştirmeler (P2)

- Sürüklerken ekran kenarına **yaslama** (sol/sağ yarım, üst tam ekran).
- Pencere boyutu/konumu hatırlama (uygulama başına).
- "Son düzen" ve "dağıt" düğmeleri.
- Çoklu masaüstü (workspace) — 2 masaüstü arasında geçiş.
- 4'ten fazla pencereye izin veren "performans modu" (ayarlardan).

## 6. Neden 4?

- Telefon yatayda 4 pencere okunabilir sınır.
- Her pencere canlı veri çekiyor (işler, conky, tarayıcı); 4 üstü mobilde kare düşürür.
- Daha fazlası istenirse ayarlardan 6'ya çıkarılabilir; varsayılan 4.


## 7. Sürükleme (eklendi)

- Başlık çubuğundan **fare veya parmakla** sürüklenir; sürüklerken gölge ve opaklık geri bildirimi.
- Pencere ekran dışına taşamaz: en az 80 px görünür kalır.
- Tam ekran pencerede sürükleme kapalı; başlık çubuğuna **çift tık** tam ekran / geri al.
- Başlıktaki düğmeler (— ▢ ×) sürüklemeyi tetiklemez.
- Pencere içeriği dokunmatikte kaydırılabilir (	ouch-action: pan-y, overscroll-behavior: contain).
