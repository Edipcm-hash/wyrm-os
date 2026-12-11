<p align="center">
  <img src="docs/screenshots/brand-v5.png" width="150" alt="WYRM OS sigil">
</p>

<h1 align="center">WYRM OS</h1>

<p align="center"><b>Çevrimdışı hacker simülasyonu — ama bu kez bir hikâyesi var.</b><br>
<b>Offline hacker simulation — with a story this time.</b></p>

<p align="center">
  <a href="README.tr.md">🇹🇷 Türkçe</a> ·
  <a href="README.en.md">🇬🇧 English</a> ·
  <a href="docs/NASIL-OYNANIR.md">Nasıl oynanır?</a> ·
  <a href="docs/HOW-TO-PLAY.md">How to play</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-5.0.4-7cffb2?style=flat-square" alt="version">
  <img src="https://img.shields.io/badge/platform-Android%20%7C%20Windows-7cffb2?style=flat-square" alt="platform">
  <img src="https://img.shields.io/badge/offline-no%20permissions-7cffb2?style=flat-square" alt="offline">
  <img src="https://img.shields.io/badge/license-MIT-7cffb2?style=flat-square" alt="license">
</p>

![Sıfırıncı Gece — açılış](docs/screenshots/v5-open-v5.png)

## 03:33

Monitör kendi kendine açılır. Ekranda **senin masanın fotoğrafı** vardır — ama sen çekmedin. Altında tek satır:

> “72 saatin var. Kim olduğunu unuttuysan, ben hatırlatırım. — KAIROS”

**WYRM OS 5.0 — Sıfırıncı Gece** böyle başlar. 12 bölüm, 3 perde, 3 final; isimli bir düşman (Koro), bir fixer (Kairos) ve bir şehir AI’sı (ORACLE-9).

## 5.0 — Hikâye ve seçim

| | |
|---|---|
| **Soğuk açılış** | 20 saniyede oyuncuyu içine çeken sahne; 2 seçim |
| **12 bölüm** | İstihbarat → yaklaşım (teknik/sosyal/fiziksel) → sınav → sonuç |
| **Ekip** | LYRA (sosyal), RIVET (donanım), VERA (medya); sadakat ve ayrılık |
| **3 final** | Hatırla · Sil · Devral |
| **Kalıcı sonuç** | Isı, haber, ipucu, dünya durumu, Koro’nun tepkisi |
| **27 uygulama** | + Sıfırıncı Gece, Kırmızı Şehir, Karanlık Ağ, Script, Üs 2.0 |

Hikâyenin altında v4’ün tüm sistemleri duruyor: canlı şehir (40 şirket/120 NPC), rakip WYRM’ler, borsa/soygun, karanlık ağ, WYRM Script, üs 2.0, sezonlar.

## Ekran görüntüleri

| | |
|---|---|
| ![Açılış](docs/screenshots/v5-open-v5.png) | ![Sıfırıncı Gece](docs/screenshots/v5-story-v5.png) |
| ![Kırmızı Şehir](docs/screenshots/city-global.png) | ![Karanlık Ağ](docs/screenshots/dark-global.png) |

## İndir

| Platform | Dosya | Boyut |
|---|---|---|
| Android | [`WYRM-OS-5.0.4.apk`](https://github.com/Edipcm-hash/wyrm-os/releases/latest) | 280.0 KB |
| Android (Play) | `WYRM-OS-5.0.4.aab` | ~226 KB |
| Windows | `WYRM OS Setup 5.0.4.exe` | 71.1 MB |
| Windows (kurulumsuz) | `WYRM-OS-5.0.4-win64.zip` | 113.2 MB |

**Android:** APK’yı kur → bilinmeyen kaynak izni → aç (yatay).
**Windows:** Setup → SmartScreen “Yine de çalıştır” (imzasız) veya ZIP’i çıkar → `WYRM OS.exe`.

İlk iş: **Sıfırıncı Gece** açılışını izle, sonra Terminal → `update`.

## Kaynaktan derleme

```bash
cd android && gradle assembleRelease
cd win && pnpm install && pnpm exec electron-builder --win --x64
```


## Geliştirme

Mimari, modüller, save şeması, test matrisi ve derleme: **[docs/GELISTIRME.md](docs/GELISTIRME.md)**.

Yeni sürüm planı: **[docs/HackerOS-v6.0-Plan.md](docs/HackerOS-v6.0-Plan.md)**.

## Test

`test_v5`, `test_v4`, `alpha_bot` 11/11 · `fuzz_bot` 0 ihlal · Android 36 cihaz testi · Windows `--smoke`.

## Yasal / Legal

Tamamen kurgusaldır. Gerçek sistemlere bağlanmaz, gerçek araç çalıştırmaz, ağ isteği yapmaz.

Kod MIT; oyun içeriği ve marka tüm hakları saklıdır.
