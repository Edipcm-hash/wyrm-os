# WYRM OS 1.8.0 — Perde II, Rakip AI, Harita

> 2.0 planının ikinci kilometre taşı: hikâye devam ediyor, dünya hareket ediyor.

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `dist/WYRM-OS-1.8.0.apk` | 138.2 KB |
| Android | `dist/WYRM-OS-1.8.0.aab` | ~139 KB |
| Windows | `dist/win/WYRM OS Setup 1.8.0.exe` | 71.1 MB |
| Windows | `dist/win/WYRM-OS-1.8.0-win64.zip` | 113.1 MB |

- APK SHA-256: `038AC71A…E521`
- Setup SHA-256: `9A2A1EDD…5EB1`
- ZIP SHA-256: `A6EFDD6E…3006`

## 1. Perde II — üç yeni görev

| # | Görev | Katmanlar | Ödül |
|---|---|---|---|
| m12 | **Köprü** | router paneline gir → iç ağdaki oteli tara → rapor | ₿1.800 · +600 |
| m13 | **Kamera Ağı** | kamera tara → görüntü → yazıcı tara → durum → rapor | ₿2.200 · +700 |
| m14 | **Sızıntı Zinciri** | kampüs `.git` + e-Devlet oturumu + rapor | ₿2.600 · +800 |

- Yeni adım tipi: `net` → router oturumu (`S.net.authed`) doğrulanıyor.
- m12, ORACLE (m11) sonrası açılır; zincir m13 → m14.
- Her görev farklı sistem kullanıyor: ağ köprüsü, kamera/yazıcı, çoklu sızıntı birleştirme.

## 2. Rakip AI — `razor`

- Dünyada ilerliyor: 3 dakikada bir güç kazanıyor (`score`).
- Gücü senin saygınlığını geçerse "razor öne geçti" uyarısı.
- `rival` durumu gösterir: gücü, senin gücün, galibiyet/yenilgi.
- `rival challenge`: güç karşılaştırması →
  - kazanırsan **₿300 · +150 rep**, rakip sıfırlanır
  - kaybedersen **−100 rep**
- Test/demo modunda otomatik ilerleme kapalı.

## 3. Ağ haritası uygulaması (▦)

- 12 hedef kartı: IP, host adı, durum (`○ bilinmiyor / ◎ tarandı / ◉ shell`).
- Karta tıkla → terminalde `portscope <ip>` hazır.
- `map` uygulaması masaüstünde ve başlat menüsünde.

## 4. Test

| Test | Sonuç |
|---|---|
| `test_v18` — m12/m13/m14 + rakip + harita | ✅ +1.800 / +2.200 / +2.600 · rakip galibiyet · 12 kart |
| `alpha_bot` — 11 görev | ✅ ₿23.450 · rep 11.140 |
| `fuzz_bot` — 70 komut | ✅ 0 ihlal |
| `test_v17` | ✅ |
| Android APK (36) | ✅ kuruldu, açıldı |
| Windows exe | ✅ smoke OK, hata yok |

> Not: Windows derlemesi bir kez, açık kalan portable exe dosya kilidi yüzünden düştü; süreç kapatılıp yeniden derlendi.

## 5. Sırada (1.9)

- Perde II devamı: m15–m16 (rakip ile yarış, kurumsal kapanış)
- Ekonomi: günlük gider + donanım dayanıklılığı
- 24 kurum, prestij zaman çizelgesi
- Tam EN içerik taraması
