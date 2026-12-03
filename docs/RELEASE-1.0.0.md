# WYRM OS 1.0.0 — Stable

İlk kararlı sürüm. Android ve Windows için aynı oyun.

## İndirilenler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-1.0.0-stable.apk` | 141.4 KB |
| Android (Play) | `WYRM-OS-1.0.0-stable.aab` | 142.7 KB |
| Windows | `WYRM OS Setup 1.0.0.exe` | 71.1 MB |
| Windows (kurulumsuz) | `WYRM-OS-1.0.0-stable-win64.zip` | 113.2 MB |

## Öne çıkanlar

- **23 görev**, 3 perde, **3 final** (Kanıt Yayını / Karanlık Anlaşma / Temiz Çıkış)
- **24 kurum sitesi**: IDOR, BOLA, SQLi, `.env`, `.git`, filtresiz upload
- **12 dal / 33 düğüm** yetenek ağacı + saldırı/savunma notları + **24 sınav**
- **İz sürme** (risk %100 → 30 sn), **savunma modu**, **rakip AI** `razor`
- **IRC**: 5 NPC, güven, ittifaklar, ittifak ve ortak görevler
- **Ekonomi**: günlük gider, donanım dayanıklılığı, tamir
- **Prestij** (yeni kimlik), **görev günlüğü**, **harita**, canlı rehber, başarımlar
- Kayıt v3, dışa/içe aktarma, TR/EN, ses/titreşim, erişilebilirlik

## Kurulum

**Android:** APK'yı kur, bilinmeyen kaynak iznini ver, aç. Yatay mod. İlk iş: Terminal → `update`.

**Windows:** Setup'ı çalıştır (imzasız olduğu için SmartScreen "Daha fazla bilgi → Yine de çalıştır"). Kurulumsuz için ZIP'i çıkar, `WYRM OS.exe`.

## Doğrulama

- Android 36 emülatörde kuruldu ve açıldı.
- Windows paketi `--smoke` testini geçti (masaüstü yüklendi, konsol hatası yok).
- Test botları: `alpha_bot` 11/11 görev, `fuzz_bot` 0 ihlal, `test_v17`–`test_v20` yeşil.

## SHA-256

```
APK   : 3E3900E04AECBAB2AACD8AFC5541EBD061CA7F04E47373BC5D09A13940E19EE9
SETUP : CE3B237C0C5526FFC52850DC1A1F6B7BA853D7A394649F37239E24BFB8507CF8
ZIP   : 8E2A596F5456C4688B7CC290318FD6D3118702ED0490407FAD3184F4F374F25C
```

## Not

Tamamen kurgusal ve çevrimdışıdır; gerçek sistemlere bağlanmaz, internet izni yoktur.
