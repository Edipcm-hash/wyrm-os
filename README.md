<p align="center">
  <img src="docs/screenshots/brand-v5.png" width="150" alt="WYRM OS sigil">
</p>

<h1 align="center">WYRM OS</h1>

<p align="center"><b>Çevrimdışı hacker simülasyonu — hikâye, seçim ve sonuç.</b><br>
<b>Offline hacker simulation — story, choice and consequence.</b></p>

<p align="center">
  <a href="README.tr.md">🇹🇷 Türkçe</a> ·
  <a href="README.en.md">🇬🇧 English</a> ·
  <a href="docs/NASIL-OYNANIR.md">Nasıl oynanır?</a> ·
  <a href="docs/HOW-TO-PLAY.md">How to play</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-6.0.1-7cffb2?style=flat-square" alt="version">
  <img src="https://img.shields.io/badge/platform-Android%20%7C%20Windows-7cffb2?style=flat-square" alt="platform">
  <img src="https://img.shields.io/badge/offline-no%20permissions-7cffb2?style=flat-square" alt="offline">
  <img src="https://img.shields.io/badge/lang-TR%20%7C%20EN-7cffb2?style=flat-square" alt="languages">
</p>

![Operasyonlar](docs/screenshots/ops-v6.png)

## 6.0 — Derinlik

v6, yeni sistem eklemek yerine mevcutları **anlamlı seçim** ve **kalıcı sonuç** etrafında derinleştirir.

| | |
|---|---|
| **Operasyon 2.0** | 9 operasyon; istihbarat → plan (teknik/sosyal/fiziksel) → deterministik kontrol → kaçış |
| **60 storylet** | 12 tema × 5 varyant; her olayda 2 seçim, kalıcı sonuç |
| **Dallanan hikâye** | 12 bölüm + KAIROS / RIVET / KORO kritik seçimleri |
| **Antagonist** | KORO hafızası, tanınma profili, **mahkeme** (avukat/kanıt/kabul) |
| **Ekip** | LYRA / RIVET / VERA; görev, üs ve istihbarat ataması |
| **Bölge** | 6 bölgede kontrol; operasyon ve sezon skorunu etkiler |
| **Üs** | Enerji kapısı; enerji aşımında operasyonlar kilitlenir |
| **Save v6** | v5→v6 otomatik göç |
| **TR/EN** | 29 uygulamada EN’de 0 Türkçe karakter; global ASCII nickler |

## Ekran görüntüleri

| | |
|---|---|
| ![Operasyonlar](docs/screenshots/ops-v6.png) | ![Olaylar](docs/screenshots/events-v6.png) |
| ![Kırmızı Şehir](docs/screenshots/city-global.png) | ![Karanlık Ağ](docs/screenshots/dark-global.png) |

## İndir

| Platform | Dosya | Boyut |
|---|---|---|
| Android | [`WYRM-OS-6.0.1.apk`](https://github.com/Edipcm-hash/wyrm-os/releases/latest) | 300.3 KB |
| Android (Play) | `WYRM-OS-6.0.1.aab` | ~302 KB |
| Windows | `WYRM OS Setup 6.0.1.exe` | 71.1 MB |
| Windows (kurulumsuz) | `WYRM-OS-6.0.1-win64.zip` | 113.2 MB |

**Android:** APK’yı kur → bilinmeyen kaynak izni → aç (yatay).
**Windows:** Setup → SmartScreen “Yine de çalıştır” (imzasız) veya ZIP’i çıkar → `WYRM OS.exe`.

## Geliştirme

- Mimari, modüller, save şeması, test matrisi: **[docs/GELISTIRME.md](docs/GELISTIRME.md)**
- v6 planı: **[docs/HackerOS-v6.0-Plan.md](docs/HackerOS-v6.0-Plan.md)**
- Sürüm notları: **[docs/RELEASE-6.0.1.md](docs/RELEASE-6.0.1.md)**

```bash
cd android && gradle assembleRelease
cd win && pnpm install && pnpm exec electron-builder --win --x64
```

## Test

`test_v6` (operasyon/storylet/bölge/mahkeme) · `alpha_bot` 11/11 · `fuzz_bot` 0 ihlal · `build_release` (i18n + hash’li asset) · Android cihaz · Windows smoke.

## Yasal / Legal

Tamamen kurgusaldır. Gerçek sistemlere bağlanmaz, gerçek araç çalıştırmaz, ağ isteği yapmaz.

Kod MIT; oyun içeriği ve marka tüm hakları saklıdır.
