# WYRM OS 1.1.0 — Ses, Titreşim, Prestij

> v1.0'ın üzerine duyusal geri bildirim ve bitmeyen ilerleme döngüsü.

## Paket

| | |
|---|---|
| Sürüm | **1.1.0** (versionCode 2) |
| APK | `dist/WYRM-OS-1.1.0.apk` · 124.4 KB |
| AAB | `dist/WYRM-OS-1.1.0.aab` · 125.2 KB |
| İzin | yalnızca `VIBRATE` (internet yok) |
| SHA-256 | `F7FD2708…1C7929` |

## 1. Ses (WebAudio, dosyasız)

Tüm sesler çalışma anında sentezlenir; ekstra dosya yok, APK şişmez.

- Tuş sesi (çok kısık, 45 ms throttle)
- Başarı / ödeme çınlaması
- Hata vızıltısı
- **İz sürme alarmı** (kesikli, düşen frekans)
- Buton tıklaması, boot uğultusu

İlk dokunuşta AudioContext açılır (mobil autoplay kuralı).

## 2. Titreşim

- Alarm: 300-120-300 ms desen
- Başarı: 25 ms
- Hata: 40-60-40 ms
- Ayar: ses ve titreşim ayrı ayrı kapatılabilir.

## 3. Ayarlar

`Ayarlar` ekranına **SES & TİTREŞİM** bölümü eklendi: `ses efektleri` ve `titreşim` düğmeleri. Tercih kayda yazılır.

Terminal: `sound on|off`, `vibe on|off`.

## 4. Prestij — yeni kimlik

ORACLE bittikten sonra `prestige`:

- Görevler sıfırlanır (m01'den), para 1.500 ₿, saygınlık 500, seviye 1.
- **Beceriler, ittifaklar, başarımlar korunur.**
- Her prestij: görev ödemesi **+%10**, saygınlık **+%5** kalıcı.
- `prestige confirm` ile onay; yanlışlıkla sıfırlama yok.

Böylece hikâye bitse de oyun döngüye girmez: aynı görevler daha yüksek ödülle, farklı beceri yollarıyla tekrar oynanır.

## 5. Cila

- Rehber kartı artık pencerelerin **altında** (ayarları kapatmıyor).
- Ayar satırları kompakt; düğmeler etiketin yanında.
- Mobil yetenek ağacı 3 kolon.

## 6. Test

| Test | Sonuç |
|---|---|
| `test_v11` — ses aç/kapa, prestij, ödül çarpanı | ✅ 1.500 + 275 = 1.775 ₿ |
| `alpha_bot` — 11 görev | ✅ ₿23.450 · rep 11.140 |
| `fuzz_bot` — 70 komut | ✅ 0 ihlal |
| `test_trace`, `test_guide` | ✅ |
| APK (Android 36) | ✅ kuruldu, ayarlar açıldı, hata yok |

## 7. Sırada (1.2)

- NPC ittifak görevleri
- 5+ yeni kurum sitesi
- Prestij vitrini (kalıcı istatistik ekranı)
- Trace sırasında ekran titremesi
