<p align="center"><img src="docs/screenshots/brand-v5.png" width="130" alt="WYRM sigil"></p>

# WYRM OS

[🇬🇧 English](README.en.md) · **🇹🇷 Türkçe**

**Çevrimdışı hacker simülasyonu — Android ve Windows.**

WYRM OS, kurgusal bir işletim sistemi deneyimidir: gerçek bir makine gibi açılır, sizi terminali olan bir masaüstüne bırakır ve hayali şirketlere/devlet sistemlerine karşı iş almanızı sağlar. Tamamen çevrimdışıdır; internet izni istemez, hiçbir veri toplamaz.

![WYRM OS açılış](docs/screenshots/auth-v5.png)

📖 **[Nasıl oynanır? — detaylı kılavuz](docs/NASIL-OYNANIR.md)**

## 6.0 — Derinlik

- **Operasyon 2.0**: 9 operasyon, 3 yol, deterministik kontrol.
- **60 storylet**, 12 bölümde 3 dallanma.
- Bölge kontrolü, ekip atama, mahkeme, antagonist profili.
- Save v6, TR/EN tam.

## 5.0 — Sıfırıncı Gece

- **Soğuk açılış**: 03:33, kendi masanın fotoğrafı, 72 saat.
- **12 bölüm**, 3 perde, 3 final (hatırla/sil/devral).
- **Ekip**: LYRA, RIVET, VERA; sadakat ve ihanet.
- **Seçim**: istihbarat → yaklaşım → sınav → sonuç.

## 4.0 — Kırmızı Şehir

- **Canlı şehir**: 6 bölge, 40 şirket, 120 NPC; günlük yama/hisse/kesinti.
- **NPC 2.0**: 10 rakip WYRM, hafıza, ilişki, fraksiyon, 6 yay.
- **Üs 2.0**: 6×4 ızgara, enerji, oda kurma, baskın.
- **Ekonomi 3.0**: borsa, müzayede, 5 aşamalı soygun.
- **Karanlık Ağ**: VPN, onion, forum, pazar.
- **Script + 0-day**: WYRM Script motoru, mod yükleyici.
- **43 görev, 5 final**, sezon + NG+ hayaleti, Save v5.

## 3.0 — Yaşayan Ağ (temel)

- **Rakip WYRM'ler**: 3 NPC düğümü; hackle, dosya çal, backdoor bırak, ittifak kur; uzak masaüstünde gez; rakipler birbirini düşürür.
- **Tarayıcı 3.0**: sekmeler, arama motoru, `view-source:`, CAPTCHA'lı girişler.
- **Manuel mod**: yapıştırma engeli, ipucu modu, komut ustalığı, not defteri.
- **İmparatorluk**: Wi-Fi exposure, kargo, phishing, hideout + freelancer, rütbe/lisans.
- **Ekonomi**: banka kasası, günlük gider, donanım aşınması, WRC madenciliği.
- **Özel sunucu**: gizli dosya deposu, coin madenciliği.
- **Sözleşme modifier'ları**: sessiz / hızlı / yıkıcı.
- **Hideout asenkron baskınları** ve savunma modu entegrasyonu.

## Özellikler

- **23 görev, 3 perde, 3 final** — ilk bitirdiğiniz final hikâyenin sonunu belirler
- **24 kurum sitesi**: e-Devlet, banka, hastane, belediye, vergi, noter, sigorta, lojistik, telekom, enerji… (IDOR, BOLA, SQLi, `.env`, `.git`, upload)
- **12 dal / 33 düğüm** yetenek ağacı, saldırı + savunma notları, **24 sınav**
- **İz sürme**: risk %100 → 30 sn geri sayım; yakalanma cezası
- **Savunma modu**: kendi PC'nize saldırı, `scan → patch` mavi takım akışı
- **IRC**: 5 NPC, güven, ittifaklar, ittifak görevleri, ortak görev
- **Rakip AI** `razor`, **prestij**, **banka**, **özel sunucu**
- **Rehber**: canlı "Sıradaki Adım" kartı, ilk tur, başarımlar
- **Ses/titreşim**, TR/EN, yatay mod, erişilebilirlik
- Android APK ~199 KB, izin yok; Windows Setup/ZIP

## Ekran görüntüleri

| | |
|---|---|
| ![Masaüstü](docs/screenshots/desktop-v5.png) | ![Giriş](docs/screenshots/auth-v5.png) |
| ![Sıfırıncı Gece](docs/screenshots/v5-story-v5.png) | ![Kırmızı Şehir](docs/screenshots/city-global.png) |
| ![Karanlık Ağ](docs/screenshots/dark-global.png) | ![Üs 2.0](docs/screenshots/base-global.png) |

## İndir

Sürümler ve paketler: **Releases** sayfası.

| Platform | Dosya |
|---|---|
| Android | `WYRM-OS-6.0.1.apk` (imzalı) |
| Android (Play) | `WYRM-OS-6.0.1.aab` |
| Windows | `WYRM OS Setup 6.0.1.exe` |
| Windows (kurulumsuz) | `WYRM-OS-6.0.1-win64.zip` |

Android: bilinmeyen kaynak izni → kur → aç. Windows: Setup'ı çalıştır ("bilinmeyen yayıncı" uyarısı imzasızlıktan).

İlk iş: Terminal → `update`.

## Kaynaktan derleme

```
prototype/   oyunun tamamı (HTML/CSS/JS, bağımlılık yok)
android/     Android kabuk (WebView, Gradle + AGP)
win/         Windows kabuk (Electron 33)
tools/       Playwright testleri
docs/        tasarım, sürüm ve oynanış belgeleri
```

```bash
cd android && gradle assembleRelease
cd win && pnpm install && pnpm exec electron-builder --win --x64
```

## Test

`alpha_bot` 11/11 · `fuzz_bot` 0 ihlal · `test_30`, `test_alpha2/4/5`, `test_beta1` · Android 36 cihaz testi · Windows `--smoke`.

## Yasal / etik

Bu proje **tamamen kurgusaldır**. Gerçek sistemlere bağlanmaz, gerçek saldırı aracı çalıştırmaz, hiçbir ağ isteği yapmaz. Amaç hacking kültürünü ve savunma mantığını eğlenceli biçimde öğretmektir. Gerçek sistemlere izinsiz erişim suçtur.

## Lisans

Kod: MIT ([LICENSE](LICENSE)). Oyun içeriği, marka ve metinler: tüm hakları saklıdır.

Gizlilik: [PRIVACY.md](PRIVACY.md) · [English](PRIVACY.en.md)
