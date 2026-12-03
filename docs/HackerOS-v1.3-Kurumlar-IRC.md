# WYRM OS 1.3.0 — Yeni Kurumlar, Canlı IRC, Prestij Geçmişi

## Paket

| | |
|---|---|
| Sürüm | **1.3.0** (versionCode 4) |
| APK | `dist/WYRM-OS-1.3.0.apk` · 126.9 KB |
| AAB | `dist/WYRM-OS-1.3.0.aab` |
| SHA-256 | `E1CED0DE…CD0513` |

## 1. Üç yeni kurum

| Site | Giriş | Zafiyet |
|---|---|---|
| `saglikzinciri.com` | 7788 / saglik | Rapor IDOR (`/rapor/7788`), +190 rep |
| `erp.kobi.tekstil` | admin / admin | Fatura IDOR (`/fatura/145`), +210 rep |
| `kampus.wyrm.edu/api` | — | BOLA: `?ogrenci=2026002` ile başka öğrencinin notları, +220 rep |

Toplam kurum sayısı **12**'ye çıktı.

## 2. Canlı IRC

- Kanalda her ~18 saniyede rastgele bir NPC konuşuyor.
- Sohbet penceresi kapanınca zamanlayıcı kendini temizliyor (bellek kaçağı yok).
- Mesajlar NPC'nin karakterine uygun (kurye iş sorar, ghostline honeypot uyarır, razor laf sokar).

## 3. Prestij geçmişi

- Her yeni kimlik kayda yazılır: seviye, tarih, o anki görev sayısı, para.
- `career` komutu son 3 kimliği gösterir.
- Ayarlar → KARİYER bölümünde "son kimlik" satırı.

Örnek çıktı:

```
geçmiş:
  #1 · görev 6 · ₿6250
```

## 4. Test

| Test | Sonuç |
|---|---|
| `test_v13` — 3 kurum + chatter + prestij geçmişi | ✅ |
| `alpha_bot` — 11 görev | ✅ ₿23.450 · rep 11.140 |
| `fuzz_bot` — 70 komut | ✅ 0 ihlal |
| `test_v12` — ittifak görevi + shake | ✅ |
| APK (Android 36) | ✅ kuruldu, açıldı, hata yok |

## 5. Sırada (1.4)

- Kurum sayısını 15+'a çıkarmak (sağlık zinciri ikinci hastane, belediye API, üniversite sınav sistemi)
- Prestij vitrininde grafik (son 5 kimlik)
- IRC'de NPC'ler arası diyalog (iki NPC birbirine cevap)
- Ses: ortam uğultusu ve uzak siren
