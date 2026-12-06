# WYRM OS 5.0.4 — Kırmızı masaüstü, KAIROS ve eksiksiz TR/EN

## 1. Masaüstü simgeleri kırmızı

- Tüm masaüstü ikonları ve etiketleri oyunun yeni kırmızı paletine geçti (`#d24a4a` / `#c9a0a0`).
- Klasör ikonu `#e06060`; hover ve odak kırmızı tonlu.

## 2. İsim değişikliği: SIRÇA → KAIROS

- Gizemli fixer artık **KAIROS**.
- Açılış mesajı, 12 bölüm, sonlar, README ve tasarım belgeleri güncellendi.
- EN çeviri anahtarları da yeni isimle uyumlu.

## 3. Eksiksiz TR/EN denetimi

- Tüm uygulamalar EN modda tarandı: **0 Türkçe karakter**.
- Terminal komut çıktıları (help, mission, contracts, skills, city, base, story, faction, season, market, forum, rank) tarandı: **0**.
- Ek sözlük (`i18n.trmap6.js`) + kelime/ifade geçişi: şehir adları, fraksiyonlar, üs odaları, karanlık ağ siteleri, pazar, rütbe, beceri durumları.
- Kalan hibrit ifadeler (ör. “erişim evidenceı”) düzeltildi.

## 4. Geliştirme dokümanı

- Yeni: **[docs/GELISTIRME.md](GELISTIRME.md)** — mimari, modüller, save şeması, test matrisi, derleme, performans, yerelleştirme, sürüm süreci.

## 5. Yeni arayüz fotoğrafları

- `docs/screenshots/desktop.png`: kırmızı ikonlar + ASCII ejderha duvarı.
- `docs/screenshots/auth.png`: yeni terminal kartlı giriş ekranı.
- README TR/EN/landing güncellendi.

## Test

| Test | Sonuç |
|---|---|
| EN uygulama taraması | 0 TR karakter |
| EN terminal | 0 |
| EN açılış/hikâye | 0 |
| Kırmızı ikonlar | ✅ |
| KAIROS | ✅ |
| Android 36 | kuruldu |
| Windows smoke | OK |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-5.0.4.apk` | 280 KB |
| Android | `WYRM-OS-5.0.4.aab` | ~282 KB |
| Windows | `WYRM OS Setup 5.0.4.exe` | 71.1 MB |
| Windows | `WYRM-OS-5.0.4-win64.zip` | 113.2 MB |

```
APK   : 286A03506DCFF522025CF69DB03B9E7F33A8142AAA80FF851C0B6A89459FCC03
SETUP : FABEC6427C89CBB5AF8FFEB0FA6A159A25D7B06A703911A66B0E9D12452208D3
ZIP   : 659EBC565E4301E47A33E42BBE192B5C8D1A7323771D42C1F50B311D4205D463
```
