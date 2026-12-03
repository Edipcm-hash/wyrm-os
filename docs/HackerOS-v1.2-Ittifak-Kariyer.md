# WYRM OS 1.2.0 — İttifak Görevleri, Kariyer, Sarsıntı

## Paket

| | |
|---|---|
| Sürüm | **1.2.0** (versionCode 3) |
| APK | `dist/WYRM-OS-1.2.0.apk` |
| AAB | `dist/WYRM-OS-1.2.0.aab` |
| SHA-256 | `80F4860A…FC1B23` |

## 1. NPC ittifak görevleri

İttifak kurduktan sonra IRC'de her NPC kendi özel işini açar:

| NPC | Görev | Koşul | Ödül |
|---|---|---|---|
| kurye | Kurye Paketi | web tara + leak.txt exfil | ₿1.200 · +300 |
| s0bek | Hash Avı | hash kır + DB dump | ₿900 · +350 |
| ghostline | Hayalet Geçiş | router tara + risk < 30 | ₿800 · +400 |
| vera | Manşet | e-Devlet IDOR kanıtı | ₿700 · +500 |
| razor | Rakip | kamera + yazıcı tara | ₿600 · +200 |

- Koşullar sağlanınca **TESLİM ET** aktifleşir; değilse "koşullar bekleniyor".
- Görev bir kez teslim edilir; durum kayda yazılır.
- Sadece ittifak kurulan NPC'nin görevi görünür.

## 2. Kariyer vitrini

- `Ayarlar → KARİYER`: prestij seviyesi, tamamlanan görev, başarım, ödül bonusu.
- `career` terminal komutu: para, saygınlık, seviye, beceri (x/33), ittifak (x/5), başarım.

## 3. Trace ekran sarsıntısı

- İz sürme başlarken **duvar kağıdı** titriyor (pencereler sabit — tıklamalar bozulmuyor).
- `prefers-reduced-motion` desteklenir (hareket azaltma açıksa sarsıntı yok).

## 4. Test

| Test | Sonuç |
|---|---|
| `test_v12` — ittifak görevi + shake | ✅ ₿6.250 → 7.450 |
| `alpha_bot` — 11 görev | ✅ ₿23.450 · rep 11.140 |
| `fuzz_bot` — 70 komut | ✅ 0 ihlal |
| APK (Android 36) | ✅ kuruldu, açıldı, hata yok |

> Not: Sarsıntı ilk denemede tüm masaüstünü oynatıyordu ve otomasyon testlerinde tıklamaları kararsız bırakıyordu. Duvarkağıdına taşındı; pencereler sabit kaldı.

## 5. Sırada (1.3)

- 5+ yeni kurum sitesi (belediye/sigorta/lojistik eklendi, sırada sağlık zinciri, üniversite API, KOBİ ERP)
- Prestij geçmişi grafiği
- IRC'de NPC'lerin kendi aralarında konuşması
- Bulut yok, tamamen çevrimdışı kalacak
