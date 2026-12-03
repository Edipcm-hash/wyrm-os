# WYRM OS 1.9.0 — Perde II Finali, Ekonomi, 24 Kurum

> 2.0 planının üçüncü kilometre taşı: hikâye kapanıyor, ekonomi devreye giriyor.

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `dist/WYRM-OS-1.9.0.apk` | 140.1 KB |
| Android | `dist/WYRM-OS-1.9.0.aab` | ~141 KB |
| Windows | `dist/win/WYRM OS Setup 1.9.0.exe` | 71.1 MB |
| Windows | `dist/win/WYRM-OS-1.9.0-win64.zip` | 113.2 MB |

- APK SHA-256: `059FC129…E38D`
- Setup SHA-256: `C6365526…9B9F`
- ZIP SHA-256: `EC148E22…81D0`

## 1. Perde II finali

| # | Görev | Katmanlar | Ödül |
|---|---|---|---|
| m15 | **Baskın** | risk < %20 → en az 1 savunma galibiyeti → rapor | ₿3.000 · +900 |
| m16 | **Kapanış** | router köprüsü + kamera kanıtı + razor galibiyeti → rapor | ₿4.000 · +1.200 |

Yeni adım tipleri: `defwins` (savunma galibiyeti), `rivalWins` (rakip düellosu).
Test: m15 +3.000, m16 +4.000.

## 2. Ekonomi

- Günlük gider: **kira ₿120 + ISP ₿60 + elektrik ₿40 = ₿220**.
- Gün değişince otomatik kesilir; bakiye yetmezse **saygınlık −100**, donanım −10.
- **Donanım dayanıklılığı**: her görev −%2; %30 altında uyarı.
- `repair`: ₿300 → dayanıklılık %100.
- Komutlar: `economy`, `economy pay`, `economy charge` (test), `repair`.
- Test: 220 kesildi, dayanıklılık 40 → 100.

## 3. 24 kurum

| Yeni | Giriş | Zafiyet | Ödül |
|---|---|---|---|
| `kargo.wyrm` | 5521 / kargo | Gönderi IDOR | +190 |
| `telekom.wyrm` | 8842 / telekom | Hat/abone IDOR | +200 |
| `enerji.wyrm` | — | Sayaç BOLA | +180 |

## 4. Test

| Test | Sonuç |
|---|---|
| `test_v19` — m15/m16 + ekonomi + 3 kurum | ✅ |
| `alpha_bot` — 11 görev | ✅ ₿23.450 · rep 11.140 |
| `fuzz_bot` — 70 komut | ✅ 0 ihlal |
| `test_v18` | ✅ |
| Android APK (36) | ✅ kuruldu, açıldı |
| Windows exe | ✅ smoke OK |

> Not: Windows derlemesi ilk denemede dosya kilidiyle düşüyor; süreç kapatılıp yeniden denendiğinde başarılı. Sonraki sürümlerde derleme öncesi otomatik bekleme eklenecek.

## 5. Sırada (1.9 → 2.0)

- Perde III (m17–m24), 3 final
- Prestij zaman çizelgesi, 24 sınav
- Tam EN içerik
- 2.0 RC: denge, mağaza, son paketler
