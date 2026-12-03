# WYRM OS 2.0.0-rc1 — Perde III ve Üç Final

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `dist/WYRM-OS-2.0.0-rc1.apk` | 141.4 KB |
| Android | `dist/WYRM-OS-2.0.0-rc1.aab` | ~142 KB |
| Windows | `dist/win/WYRM OS Setup 2.0.0-rc1.exe` | 71.1 MB |
| Windows | `dist/win/WYRM-OS-2.0.0-rc1-win64.zip` | 113.2 MB |

- APK SHA-256: `BDE307C1…1BE9`
- Setup SHA-256: `B8C8FE54…F4DB`
- ZIP SHA-256: `C6087EA2…7512`

## 1. Perde III — m17–m20

| # | Görev | Katmanlar | Ödül |
|---|---|---|---|
| m17 | **Ağ Haritası** | mail + k8s + NAS tara → topoloji | ₿3.200 · +900 |
| m18 | **Devlet Kapısı** | gov admin + vatandaş oturumu | ₿3.600 · +1.000 |
| m19 | **Kule** | k8s tokenı + router köprüsü + 3 savunma | ₿4.000 · +1.100 |
| m20 | **Son Gece** | 4 kanıt (kamera, yazıcı, db, k8s) + risk < %15 | ₿4.500 · +1.300 |

## 2. Üç final (birbirini kilitler)

| # | Final | Koşul | Ödül | Sonuç |
|---|---|---|---|---|
| m21 | **Kanıt Yayını** | gov admin + kampüs .git | ₿1.500 · +2.200 | `publish` |
| m22 | **Karanlık Anlaşma** | banka SQLi + ERP girişi | ₿8.000 · +300 | `deal` |
| m23 | **Temiz Çıkış** | risk < %10 | ₿2.500 · +1.800 | `clean` |

- İlk tamamlanan final `S.ending` değerini yazar; diğer iki final kabul edilmez ("bu perde kapandı: …").
- Test: m21 tamamlandı → `publish`; m22 kabulü reddedildi.

## 3. İkinci sınav turu (24 sınav)

- Her dalda artık **2 soru**: ilki temel, ikincisi ileri seviye.
- Her doğru cevap **+1 puan**; dal başına toplam 2 puan.
- Test: iki turda puan 3 → 5, `quiz2.recon = true`.

## 4. Prestij zaman çizelgesi

- Barların üzerine gelince tarih görünüyor (`title`), geçmiş kimlikler kronolojik.
- `career` çıktısında blok grafik + son 3 kimlik.

## 5. Test

| Test | Sonuç |
|---|---|
| `test_v20` — m17–m20 + final kilidi + 2. sınav | ✅ |
| `alpha_bot` — 11 görev | ✅ ₿23.450 · rep 11.140 |
| `fuzz_bot` — 70 komut | ✅ 0 ihlal |
| `test_v19` | ✅ |
| Android APK (36) | ✅ kuruldu, açıldı |
| Windows exe | ✅ smoke OK |

> Windows derlemesi bu makinede aralıklı dosya kilidi hatası veriyor; 3 denemelik retry döngüsü ve sonrasında başarılı derleme yapıldı. Kalıcı çözüm için ayrı bir NSIS/portable yapılandırması planlanıyor.

## 6. 2.0 finaline kalan

- Tam EN içerik (görev/site/wiki metinleri)
- Denge: ödüller, ekonomi, rakip gücü
- 2.0 sürüm numarası + mağaza paketi (AAB, ekran görüntüleri, açıklama)
- Windows portable hedefinin düzeltilmesi
- Uçtan uca bot: 23 görev + 3 finalin her biri ayrı oynanış
