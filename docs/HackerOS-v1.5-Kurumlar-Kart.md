# WYRM OS 1.5.0 — 18 Kurum, Prestij Kartı, Ortak Görev

## Paket

| | |
|---|---|
| Sürüm | **1.5.0** (versionCode 6) |
| APK | `dist/WYRM-OS-1.5.0.apk` · 129.1 KB |
| AAB | `dist/WYRM-OS-1.5.0.aab` |
| SHA-256 | `E49530B0…C7656` |

## 1. 18 kurum

| Yeni | Giriş | Zafiyet | Ödül |
|---|---|---|---|
| `ihale.belediye.wyrm` | 501 / ihale | Rakip teklif IDOR `/teklif/501` | +240 |
| `lab.saglikzinciri.com` | 991 / lab | Numune sonucu IDOR `/sonuc/991` | +190 |
| `otogar.wyrm` | 7781 / otogar | Yolcu bileti IDOR `/bilet/7781` | +170 |

Hedef listesi: e-Devlet, banka, hastane, kampüs, belediye, sigorta, lojistik, KOBİ, Coretek admin, sağlık zinciri, ERP, sınav, ihale, laboratuvar, otogar, 3 API, upload.

## 2. Grafiksel prestij kartı

Ayarlar → KARİYER bölümünde son 5 kimliğin para büyüklüğü yatay bar olarak görünüyor. `career` komutunda da blok grafik var.

## 3. Ortak görev

- **2+ ittifak** kurulunca IRC'de "ORTAK GÖREV" kartı çıkar.
- Koşul: web tara + DB kanıtı + risk < 40.
- Ödül: **₿2.500 · +800 rep** (tek sefer).

## 4. Siren

- Risk %60 üzerindeyken ~52 saniyede bir uzak siren sesi (yükselen-alçalan 300–520 Hz).
- Ses kapalıysa veya masaüstü görünmüyorsa çalmaz.

## 5. Test

| Test | Sonuç |
|---|---|
| `test_v15` — 3 kurum + barlar + ortak görev | ✅ ₿6.250 → 8.750 |
| `alpha_bot` — 11 görev | ✅ ₿23.450 · rep 11.140 |
| `fuzz_bot` — 70 komut | ✅ 0 ihlal |
| `test_v14` | ✅ |
| APK (Android 36) | ✅ kuruldu, açıldı, hata yok |

## 6. Sırada (1.6)

- 20+ kurum
- Prestij kartında zaman çizelgesi
- IRC'de NPC'lerin birbirine görev paslaması
- Ekran okuyucu/klavye erişilebilirliği gözden geçirmesi
