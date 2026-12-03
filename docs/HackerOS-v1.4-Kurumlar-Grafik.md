# WYRM OS 1.4.0 — 15 Kurum, Prestij Grafiği, Ortam Sesi

## Paket

| | |
|---|---|
| Sürüm | **1.4.0** (versionCode 5) |
| APK | `dist/WYRM-OS-1.4.0.apk` · 128.1 KB |
| AAB | `dist/WYRM-OS-1.4.0.aab` |
| SHA-256 | `D94E2DE2…2E09` |

## 1. Kurum sayısı 15

Yeni eklenenler:

| Site | Giriş | Zafiyet | Ödül |
|---|---|---|---|
| `sinav.kampus.wyrm.edu` | 2026001 / kampus | Cevap anahtarı IDOR `/cevap/42` | +230 |
| `belediye.wyrm/api/borc` | — | BOLA `?vatandas=1043` | +200 |
| `lojistik.hizli/api/takip` | — | BOLA `?no=TR8843` | +180 |

Toplam: e-Devlet, banka, hastane, kampüs, belediye, sigorta, lojistik, KOBİ, Coretek admin, sağlık zinciri, ERP, sınav, 2 API, upload = **15 hedef**.

## 2. Prestij grafiği

`career` son 5 kimliği para büyüklüğüne göre blok grafikle gösterir:

```
grafik:
  #1 ████ ₿1200
  #2 ████████████████████ ₿6400
```

## 3. NPC'ler arası diyalog

- Kanalda mesaj sonrası %45 olasılıkla başka bir NPC 1.6 sn içinde cevap veriyor.
- Karaktere uygun kısa replikler ("riskli iş", "ben de gördüm").
- Pencere kapanınca tüm zamanlayıcılar temizleniyor.

## 4. Ortam sesi

- Çok kısık 55 Hz uğultu, masaüstü açıkken.
- Ayarlar → **ortam sesi** düğmesi; ses kapalıysa otomatik susar.
- İlk dokunuşta başlar (autoplay kuralı).

## 5. Yakalanan hata

Site adresleri küçük harfe çevriliyordu (`TR8843` → `tr8843`), bu yüzden büyük harf içeren yeni sayfalar **404** veriyordu. `resolveSite` büyük/küçük harf duyarsız hale getirildi; artık `?no=TR8843` doğru açılıyor.

## 6. Test

| Test | Sonuç |
|---|---|
| `test_v14` — 3 site + grafik + ortam düğmesi | ✅ |
| `alpha_bot` — 11 görev | ✅ ₿23.450 · rep 11.140 |
| `fuzz_bot` — 70 komut | ✅ 0 ihlal |
| `test_v13` — kurumlar + chatter + geçmiş | ✅ |
| APK (Android 36) | ✅ kuruldu, açıldı, hata yok |

## 7. Sırada (1.5)

- 18+ kurum (üniversite sınav API, sağlık ikinci hastane, belediye ihale)
- Prestij vitrininde grafiksel kart (DOM bar)
- IRC'de NPC'lerin birbirine görev vermesi
- Ortam sesine uzak siren ve klavye yankısı
