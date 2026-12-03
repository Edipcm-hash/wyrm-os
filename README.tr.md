# WYRM OS

[🇬🇧 English](README.en.md) · **🇹🇷 Türkçe**

**Çevrimdışı hacker simülasyonu — Android ve Windows.**

WYRM OS, kurgusal bir işletim sistemi deneyimidir: gerçek bir makine gibi açılır, sizi terminali olan bir masaüstüne bırakır ve hayali şirketlere/devlet sistemlerine karşı iş almanızı sağlar. Tamamen çevrimdışıdır; internet izni istemez, hiçbir veri toplamaz.

![WYRM OS masaüstü](docs/screenshots/desktop.png)

📖 **[Nasıl oynanır? — detaylı kılavuz](docs/NASIL-OYNANIR.md)**

## Özellikler

- **23 görev, 3 perde, 3 final** — ilk bitirdiğiniz final hikâyenin sonunu belirler
- **24 kurum sitesi**: e-Devlet, banka, hastane, belediye, vergi, noter, sigorta, lojistik, telekom, enerji… (IDOR, BOLA, SQLi, `.env`, `.git`, upload)
- **12 dal / 33 düğüm** yetenek ağacı, saldırı + savunma notları, **24 sınav**
- **İz sürme**: risk %100 → 30 sn geri sayım; yakalanma cezası
- **Savunma modu**: kendi PC'nize saldırı, `scan → patch` mavi takım akışı
- **IRC**: 5 NPC, güven, ittifaklar, ittifak görevleri, ortak görev
- **Rakip AI** `razor`, **ekonomi** (günlük gider, donanım dayanıklılığı), **prestij**
- **Rehber**: canlı "Sıradaki Adım" kartı, ilk tur, başarımlar
- **Ses/titreşim**, TR/EN, yatay mod, erişilebilirlik (klavye, reduced-motion)
- Android APK ~141 KB, izin yok; Windows Setup/ZIP

| | |
|---|---|
| ![Yetenek ağacı](docs/screenshots/skills.png) | ![e-Devlet](docs/screenshots/gov-portal.png) |
| ![İz sürme](docs/screenshots/trace.png) | ![IRC](docs/screenshots/irc.png) |

## İndir

Sürümler ve paketler: **Releases** sayfası.

| Platform | Dosya |
|---|---|
| Android | `WYRM-OS-1.0.0-stable.apk` (imzalı) |
| Windows | `WYRM OS Setup 1.0.0.exe` |
| Windows (kurulumsuz) | `WYRM-OS-1.0.0-stable-win64.zip` |

Android: bilinmeyen kaynak izni → kur → aç. Windows: Setup'ı çalıştır ("bilinmeyen yayıncı" uyarısı imzasızlıktan).

İlk iş: Terminal → `update`.

## Kaynaktan derleme

```
prototype/          oyunun tamamı (HTML/CSS/JS, bağımlılık yok)
android/            Android kabuk (WebView, Gradle + AGP)
win/                Windows kabuk (Electron 33)
tools/              Playwright testleri ve ekran görüntüsü araçları
docs/               tasarım/sürüm belgeleri
```

**Android**

```bash
cd android
# local.properties: sdk.dir=...  (WYRM_STORE_PASS / WYRM_KEY_PASS opsiyonel)
gradle assembleRelease
```

**Windows**

```bash
cd win
pnpm install
pnpm exec electron-builder --win --x64
```

## Test

`tools/` altındaki Playwright botları: `alpha_bot` (11 görev uçtan uca), `fuzz_bot` (70 rastgele komut), `test_v17…test_v20` (kayıt göçü, savunma, Perde II/III, finaller).

## Yasal / etik

Bu proje **tamamen kurgusaldır**. Gerçek sistemlere bağlanmaz, gerçek saldırı aracı çalıştırmaz, hiçbir ağ isteği yapmaz. Amaç hacking kültürünü ve savunma mantığını eğlenceli biçimde öğretmektir. Gerçek sistemlere izinsiz erişim suçtur.

## Lisans

Kod: MIT (bkz. [LICENSE](LICENSE)). Oyun içeriği, marka ve metinler: tüm hakları saklıdır; ticari dağıtım için izin gerekir.

Gizlilik: [PRIVACY.md](PRIVACY.md) · [English](PRIVACY.en.md)
