# WYRM OS 3.0.0-rc1 — Uzak masaüstü + EN genişletme

## 1. Rakip WYRM masaüstünde gezinme

- WYRMs uygulamasında karta tıkla → **detay görünümü**: host, IP, savunma, cüzdan, dosyalar.
- Dosya satırlarında **CAT** (içerik) ve **ÇEK** (indir + para).
- **ALLY / BACKDOOR / TERMİNAL** düğmeleri.
- `wyrm desktop <ip>` doğrudan açar; `← geri` listeye döner.
- Test: detay açıldı, dosya çekildi (`stolen: 1`).

## 2. İngilizce kapsam genişletildi

- 3.0'da eklenen yeni metinler için **+83 çeviri** (`i18n.trmap3.js`).
- İmparatorluk, WYRMs, hideout, kargo, phishing, rütbe ekranları EN'de.
- EN'de kalan Türkçe karakter: **2** (özel ad).

## 3. RC durumu

3.0 MVP + genişleme paketi tamam; kalan işler:

- Form akışlarının tüm sitelere yayılması
- Denge (ödül/risk/ekonomi) son ayarı
- 3.0 final sürüm numarası ve mağaza paketi

## Testler

| Test | Sonuç |
|---|---|
| Uzak masaüstü | ✅ |
| `wyrm desktop` | ✅ |
| EN kapsam | 2 karakter |
| `alpha_bot` | 11/11 |
| `fuzz_bot` | 0 ihlal |
| `test_alpha4` / `test_alpha5` | ✅ |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-3.0.0-rc1.apk` | 200.9 KB |
| Android | `WYRM-OS-3.0.0-rc1.aab` | ~202 KB |
| Windows | `WYRM OS Setup 3.0.0-rc1.exe` | 71.1 MB |
| Windows | `WYRM-OS-3.0.0-rc1-win64.zip` | 113.2 MB |

```
APK   : E8B2952D20D1799F3E7C629F43469A770A5025F155EF8B2CF9FCC0ACCDD26B7F
SETUP : 146694DC329D796A2D6E7E4BAE9FAC5153EE8DF0175DDDA115DFE7ABF480D2C7
ZIP   : 203229367628C88A9ECABE233F09B847E5B9A79F2688DF01B5C4BE4F75F9ACDB
```
