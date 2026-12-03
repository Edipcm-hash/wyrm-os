# WYRM OS 1.0.0 — Sürüm Notları

> İlk kararlı sürüm. Tamamen çevrimdışı, imzalı APK + Play Store AAB.

## Paket

| | |
|---|---|
| Sürüm | **1.0.0** (versionCode 1) |
| APK | `dist/WYRM-OS-1.0.0.apk` · 121.8 KB |
| AAB | `dist/WYRM-OS-1.0.0.aab` · 122.4 KB |
| Paket adı | `com.wyrm.os` |
| minSdk / targetSdk | 24 / 36 |
| İzinler | **yok** (INTERNET yok) |
| APK SHA-256 | `B834762C…A13AEA` |
| Mağaza paketi | `dist/store/` |

## Bu sürümde ne var

### Çekirdek
- Gerçekçi boot (215 satır, systemd, Tor, login), 10 sn, atlanabilir
- Operatör oluşturma/giriş, kalıcı kayıt (localStorage)
- Yatay masaüstü: 15 uygulama, sürüklenebilir pencereler (max 4), görev çubuğu, başlat menüsü
- Conky (CPU/RAM/NET/RISK), cihaz saati, TR/EN

### Hacking
- 60+ terminal komutu, yerel/uzak/root oturumlar
- 13 ağ hedefi, 240 kurgusal Wi-Fi, sanal dosya sistemi
- 11 katmanlı hikâye görevi + günlük prosedürel sözleşmeler
- Matrix ve Guy Fawkes easter egg'leri

### Sistemler
- **Yetenek ağacı**: 12 dal, 33 düğüm, saldırı + savunma notları, komut kapıları
- **İz sürme**: risk %100 → 30 sn (ittifakla 40); yakalanma = para −%30, rep −300, seviye −1
- **IRC**: 5 NPC, güven, ittifaklar (ödeme/rep/trace/ceza)
- **Sınavlar**: 12 soru, doğru cevap +1 puan
- **Rehber**: canlı "Sıradaki Adım" kartı, 4 adımlı ilk tur, 8 başarım, boşta dürtme
- **Gerçekçi siteler**: e-Devlet (IDOR), banka (SQLi), hastane (IDOR), kampüs (.git), belediye (IDOR), sigorta (IDOR), lojistik (IDOR), KOBİ (.env), Coretek admin (upload)

## Test sonuçları (v1.0)

| Test | Sonuç |
|---|---|
| `alpha_bot` — 11 görev | ✅ 11/11 · ₿23.450 · rep 11.140 · FBI |
| `fuzz_bot` — 70 rastgele komut | ✅ 0 ihlal |
| `test_trace` — trace/yakalanma/sınav/ittifak | ✅ |
| `test_guide` — güdümlü tur | ✅ +280 rep, 2/8 başarım |
| `test_skills` — kapı, gov girişi, IDOR | ✅ |
| `test_v1sites` — 4 yeni kurum | ✅ kanıt + loot |
| APK (Android 36) | ✅ kuruldu, açıldı, giriş yapıldı, konsol hatası yok |

## Bilinen sınırlar

- Ses yok (v1.1).
- Tek dil aynı anda; TR/EN geçiş ayarlardan.
- Emülatörde doğrulandı; fiziksel telefonda kurulum kullanıcıya kaldı.
- Play Console hesabı ve içerik derecelendirmesi yayın için gerekli.

## Yol haritası 1.1

- Ses ve titreşim (klavye, alarm, boot)
- NPC ittifak görevleri
- 5+ yeni kurum ve API hedefleri
- Prestij döngüsü (yeni kimlik)
- Bulut kaydı olmadan cihazlar arası dışa aktarma
