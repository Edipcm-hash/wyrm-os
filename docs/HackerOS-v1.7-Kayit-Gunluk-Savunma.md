# WYRM OS 1.7.0 — Kayıt v3, Görev Günlüğü, Savunma Modu

> 2.0 planının ilk kilometre taşı: kalıcılık, görünürlük ve mavi takım.

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `dist/WYRM-OS-1.7.0.apk` | 135.9 KB |
| Android | `dist/WYRM-OS-1.7.0.aab` | ~136 KB |
| Windows | `dist/win/WYRM OS Setup 1.7.0.exe` | 71.1 MB |
| Windows | `dist/win/WYRM-OS-1.7.0-win64.zip` | 113.1 MB |

- APK SHA-256: `22335F72…4FFFB`
- Setup SHA-256: `BEA7C05A…32C8D`
- ZIP SHA-256: `05D0164F…CD057`

## 1. Kayıt şeması v3 + göç

- Anahtar: `wyrm.save.v3`; eski `wyrm.save.v2` / `v1` otomatik okunur.
- `migrateSave()`: eksik alanları tamamlar, `schema=3` yazar; beceri/ittifak gibi sistemler kendi modüllerinde kurulur (yanlış sıfırlama yok).
- Test: v2 kaydı (nick `old`, ₿999) yüklendi → `schema 3`, para ve nick korundu, v3 yazıldı.

## 2. Dışa / içe aktarma

- **Ayarlar → KAYIT → DIŞA**: JSON metni seçilebilir kutuda + "DOSYA İNDİR" + "KOPYALA".
- **İÇE**: JSON yapıştır → doğrula → yükle → sayfa yenilenir.
- Terminal: `export`, `import`.
- Dosya indirme desteklenmeyen WebView'lerde metin kopyalama yolu her zaman çalışır.

## 3. Görev Günlüğü uygulaması

- Masaüstünde **Görev Günlüğü** (▤) veya `logbook`.
- Aktif görevin tüm katmanları ✔/○, ödül, ipucu (`report`).
- Açık görevler ve tamamlananlar listesi, ilerleme sayacı.

## 4. Savunma modu (mavi takım)

- `defense` durum; `defense start` tatbikat (45 sn).
- Saldırı sırasında üstte mavi **SALDIRI ALTINDASIN** bandı ve geri sayım.
- Doğru sıra: `defense scan` (saldırganı bul) → `defense patch` (kural yaz).
- Erken `patch` reddedilir ("önce scan").
- Başarı: **₿250 · +200 rep · güvenlik +8**.
- Başarısızlık: para −%10, saygınlık −150, güvenlik −10.
- Otomatik saldırı: güncelleme sonrası, güvenlik <85 ve masaüstü açıkken çok düşük olasılıkla (test/demo modunda kapalı).
- `defense log` olay kaydı; istatistik: savundu/kaybetti.

## 5. Test

| Test | Sonuç |
|---|---|
| `test_v17` — göç + dışa/içe + günlük + savunma | ✅ şema 3 · ₿4242 · rep 50→290 · bant kapandı |
| `alpha_bot` — 11 görev | ✅ ₿23.450 · rep 11.140 |
| `fuzz_bot` — 70 komut | ✅ 0 ihlal |
| Android APK (36) | ✅ kuruldu, açıldı |
| Windows exe | ✅ smoke OK, konsol hatası yok |

## 6. Sırada (1.8)

- Perde II ilk üç görev (m12–m14)
- Rakip AI (`razor`) sözleşme kapma
- Ekonomi: günlük gider + donanım dayanıklılığı
- 27 kurum
- Harita uygulaması
