<p align="center">
  <img src="docs/screenshots/brand.png" width="150" alt="WYRM OS sigil">
</p>

<h1 align="center">WYRM OS</h1>

<p align="center"><b>Çevrimdışı hacker simülasyonu — Android ve Windows.</b><br>
<b>Offline hacker simulation — Android and Windows.</b></p>

<p align="center">
  <a href="README.tr.md">🇹🇷 Türkçe</a> ·
  <a href="README.en.md">🇬🇧 English</a> ·
  <a href="docs/NASIL-OYNANIR.md">Nasıl oynanır?</a> ·
  <a href="docs/HOW-TO-PLAY.md">How to play</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-4.0.0-7cffb2?style=flat-square" alt="version">
  <img src="https://img.shields.io/badge/platform-Android%20%7C%20Windows-7cffb2?style=flat-square" alt="platform">
  <img src="https://img.shields.io/badge/offline-no%20permissions-7cffb2?style=flat-square" alt="offline">
  <img src="https://img.shields.io/badge/license-MIT-7cffb2?style=flat-square" alt="license">
</p>

![WYRM OS açılış](docs/screenshots/auth.png)

WYRM OS kurgusal bir işletim sistemi deneyimidir: gerçek bir makine gibi açılır, terminali olan bir masaüstüne bırakır ve hayali şirketlere/devlet sistemlerine karşı iş almanızı sağlar. Tamamen çevrimdışıdır; internet izni istemez, veri toplamaz.

WYRM OS is a fictional operating system experience: it boots like a real machine, drops you on a desktop with a terminal, and hands you contracts against imaginary companies and government systems. It is fully offline — no internet permission, no data collection.

---

## 4.0 — Kırmızı Şehir / Red City

| | |
|---|---|
| **Canlı Şehir** | 6 bölge, 40 şirket, 120 NPC; günlük yama/hisse/kesinti olayları |
| **NPC 2.0** | 10 rakip WYRM, hafıza, ilişki, fraksiyon, 6 NPC yayı |
| **Üs 2.0** | 6×4 ızgara, enerji/soğutma, oda yükseltme, baskın testi |
| **Ekonomi 3.0** | Borsa, müzayede, 5 aşamalı soygun, fraksiyon bonusları |
| **Karanlık Ağ** | VPN, onion siteleri, forum, escrow pazarı |
| **Script + 0-day** | WYRM Script motoru, editör, 6 aşamalı 0-day, mod yükleyici |
| **Anlatı** | 43 görev, 5 final (publish/deal/clean/faction/savior) |
| **Sezon** | Dünya tohumu, mutator, NG+ hayaleti, yerel skor tablosu |
| **Save v5** | v4/v3/v2/v1 otomatik göç |

## Ekran görüntüleri / Screenshots

| | |
|---|---|
| ![Masaüstü](docs/screenshots/desktop.png) | ![Kırmızı Şehir](docs/screenshots/v4-city.png) |
| ![Karanlık Ağ](docs/screenshots/v4-dark.png) | ![WYRM Script](docs/screenshots/v4-script.png) |
| ![Üs 2.0](docs/screenshots/v4-base.png) | ![Rakip WYRM'ler](docs/screenshots/wyrms.png) |

## İndir / Download

| Platform | Dosya | Boyut |
|---|---|---|
| Android | [`WYRM-OS-4.0.0.apk`](https://github.com/Edipcm-hash/wyrm-os/releases/latest) | 218.4 KB |
| Android (Play) | `WYRM-OS-4.0.0.aab` | ~220 KB |
| Windows | `WYRM OS Setup 4.0.0.exe` | 71.1 MB |
| Windows (kurulumsuz) | `WYRM-OS-4.0.0-win64.zip` | 113.2 MB |

**Android:** APK'yı kur → bilinmeyen kaynak izni → aç (yatay). İlk iş: Terminal → `update`.
**Windows:** Setup'ı çalıştır → SmartScreen "Yine de çalıştır" (imzasız) veya ZIP'i çıkar → `WYRM OS.exe`.

## Kaynaktan derleme / Build

```
prototype/   oyunun tamamı (HTML/CSS/JS, bağımlılık yok)
android/     Android kabuk (WebView, Gradle + AGP)
win/         Windows kabuk (Electron 33)
tools/       Playwright testleri
docs/        tasarım, sürüm ve oynanış belgeleri
```

```bash
cd android && gradle assembleRelease     # Android
cd win && pnpm install && pnpm exec electron-builder --win --x64
```

## Test

`alpha_bot` 11/11 · `fuzz_bot` 0 ihlal · `test_v4`, `test_v4b`, `test_v4c`, `test_30`, `test_alpha2/4/5`, `test_beta1` · Android 36 cihaz testi · Windows `--smoke`.

## Yasal / Legal

Bu proje **tamamen kurgusaldır**. Gerçek sistemlere bağlanmaz, gerçek saldırı aracı çalıştırmaz, hiçbir ağ isteği yapmaz. Amaç hacking kültürünü ve savunma mantığını eğlenceli biçimde öğretmektir.

This project is **entirely fictional**. No real systems, no real attack tooling, no network requests.

## Lisans / License

Kod: MIT ([LICENSE](LICENSE)). Oyun içeriği, marka ve metinler: tüm hakları saklıdır.
Code: MIT. Game content, brand and text: all rights reserved.

Gizlilik / Privacy: [TR](PRIVACY.md) · [EN](PRIVACY.en.md)
