# WYRM OS 4.0.0 — Kırmızı Şehir

> 3.0 "Yaşayan Ağ"ı kurdu. 4.0 oyunu **içinde yaşanan bir şehre** çeviriyor: 6 bölge, 40 şirket, 120 NPC, borsa, soygun, karanlık ağ, script motoru ve sezonlar.

## 1. Canlı Şehir

- **6 bölge:** Merkez, Liman, Sanayi, Üniversite, Banliyö, Eski Şehir.
- **40 şirket:** sektör, güvenlik seviyesi, zafiyet, hisse, ihlal kaydı.
- **120 NPC:** rol, şirket, ilgi alanı, güven, hafıza.
- **Günlük tick:** yama, hisse düşüşü, işten çıkarma, elektrik kesintisi, haber.
- Komutlar: `city`, `city scan <id>`, `city hack <id>`, `city news`.
- Uygulama: **Kırmızı Şehir** (harita / şirketler / haber / borsa / soygun).

## 2. NPC Ekosistemi 2.0

- **10 rakip WYRM** (hex, nyx, c0re, vanta, kira, r0ot, echo, sable, null, grit).
- Fraksiyon, saldırganlık, dikkat, cüzdan, dosyalar.
- **Hafıza:** hack/steal/ally olayları kaydedilir; `wyrm memory <ip>`.
- **İlişki** puanı; ittifak ve karşı saldırı davranışını etkiler.
- **NPC yayları:** `arc` / `arc next arc0` (6 yay × 3 sahne).

## 3. Üs 2.0

- **6×4 ızgara**, oda tipleri: güç, sunucu, soğutma, güvenlik, atölye.
- **Enerji bütçesi:** üretim/tüketim; aşımda **madencilik durur**.
- **Savunma testi:** `base raid`; kazanınca para, kaybedince para + ısı.
- Uygulama: **Üs 2.0** (ızgara, enerji barı, oda kurma, baskın).

## 4. Ekonomi 3.0

- **Borsa:** hisse al/sat, ihlal sonrası düşüş, günlük dalgalanma.
- **Müzayede:** `mezat`, `mezat bid <tutar>`; NPC teklif kırar.
- **Soygun:** 5 aşama (keşif → kimlik → ajan → kasa → kaçış); `soygun next`.
- Fraksiyon ekonomisi: şirket +%10 satış, sendika −%10 pazar.

## 5. Karanlık Ağ 2.0

- `vpn on/off`; VPN kapalıyken onion açılmaz.
- 6 onion sitesi, forum (konu açma + NPC yanıtı), pazar (escrow, 5 ürün).
- Uygulama: **Karanlık Ağ**.

## 6. WYRM Script + 0-day

- Mini dil: `let`, `scan()`, `ssh()`, `exfil()`, `log()`, `sleep()`.
- Editör, kaydet, çalıştır; 300 adım sandbox.
- **0-day:** 6 aşama (fuzz → crash → analiz → exploit → silahlandır).
- Uygulama: **WYRM Script**.

## 7. Anlatı 2.0

- **43 görev** (23 eski + 20 yeni), 5 perde hissi.
- **5 final:** publish, deal, clean, **faction**, **savior**.
- Wiki'ye Kırmızı Şehir, Karanlık Ağ, Üs 2.0, Script, Sezon girdileri.

## 8. Sezon ve yaşam kalitesi

- Sezon haftası, dünya tohumu, **mutator** (normal/hype/cold/police).
- **NG+ hayaleti:** önceki skorundan ghost rakip (10.66.0.99).
- Yerel skor tablosu.
- `ui scale 0.8–1.4`, `ui contrast on/off`.
- **Ölü adam anahtarı:** `deadman on` — yakalanınca kanıt yayınlanır, rep −300.
- **Mod yükleyici:** `mod import {...}` ile özel site ekleme.
- `endings` komutu.

## 9. Kalıcılık

- **Save v5** (`wyrm.save.v5`); v4/v3/v2/v1 otomatik göç.
- Test: v4 kaydı → şema 5, para korunur, şehir kurulur.

## Testler

| Test | Sonuç |
|---|---|
| Şehir 40/120/10 | ✅ |
| scan/hack | ✅ (₿680) |
| borsa al/sat | ✅ |
| onion VPN kapısı | ✅ |
| forum/pazar | ✅ |
| script + 0-day | ✅ |
| üs enerji + baskın | ✅ |
| fraksiyon + arc | ✅ |
| sezon 1→2 + ghost | ✅ |
| görev m24 zinciri | ✅ |
| finaller faction/savior | ✅ |
| mod import + deadman | ✅ |
| v4→v5 göç | ✅ ₿888 |
| `alpha_bot` / `fuzz_bot` | 11/11 · 0 ihlal |
| Android 36 | kuruldu, açıldı |
| Windows smoke | OK |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-4.0.0.apk` | 218.4 KB |
| Android | `WYRM-OS-4.0.0.aab` | ~220 KB |
| Windows | `WYRM OS Setup 4.0.0.exe` | 71.1 MB |
| Windows | `WYRM-OS-4.0.0-win64.zip` | 113.2 MB |

```
APK   : 593B9719BF3FB4FB72EA485362F2E96DE5CCF995EB598593E2B43C7B2F143443
SETUP : 7437B9AB286F72A0786B1FBC1ED9015CCECBEE408326C640425CDEB31C15C27B
ZIP   : 74937771305A944BA26707A0994BD742E54EFC2FF973F775798155C856703D68
```

## Bilinen sınırlar

- Şehir haritası görsel değil, bölge kartları (2D grid).
- Form akışları hâlâ tüm sitelere yayılmadı.
- EN çevirisi yeni v4 metinlerinde büyük ölçüde tam; birkaç özel ad Türkçe.
