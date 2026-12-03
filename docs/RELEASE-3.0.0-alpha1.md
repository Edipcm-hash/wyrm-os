# WYRM OS 3.0.0-alpha1 — Yaşayan Ağ (ilk paket)

> 3.0 vizyonunun ilk oynanabilir dilimi: rakip WYRM'ler, manuel mod, kaynak görüntüleme.

## 1. Rakip WYRM'ler (◈)

Üç NPC hackerın kendi düğümü var:

| NPC | IP | Savunma | Cüzdan |
|---|---|---|---|
| hex | 10.66.0.11 | 1 | ₿900 |
| nyx | 10.66.0.12 | 2 | ₿1.600 |
| c0re | 10.66.0.13 | 3 | ₿3.200 |

- `wyrm scan <ip>` → keşif; `wyrm hack <ip>` → erişim (beceriye göre şans, risk +12).
- Erişince: **STEAL** ile dosya + cüzdanın %30'u; **BACKDOOR** ile kalıcı giriş.
- Karşı saldırı: hacklenen NPC zamanla %5 para kaybı + risk +10 uygular.
- Uygulama: **WYRMs** (◈) — kartlardan tıkla.

Test: hex hacklendi → `hex-scanner.tool` `~/tools`'a düştü, **+₿270**, backdoor kuruldu.

## 2. Manuel mod (elle yazma)

Ayarlar → **MANUEL MOD**:

- Rehber kartı **komutu gizler**, sadece ipucu verir.
- Terminalde **yapıştırma engellenir**.
- **Komut ustalığı** sayacı (hangi komutu kaç kez yazdın).
- **Notlar** (✎) uygulaması: IP/parola/ipuçlarını elle yaz, kayıt otomatik.

Test: mod açık → komut düğmesi gizli, paste engellendi, not kaydedildi.

## 3. Tarayıcı: kaynak görüntüleme

Adres çubuğuna `view-source:gov.wyrm` yaz → sitenin ham HTML'i (yorumlar, gizli alanlar).

## 4. Kayıt v4

`wyrm.save.v4`; v3/v2/v1 otomatik göç eder. Test: v3 kaydı (₿777) → şema 4, para korundu.

## 5. Testler

| Test | Sonuç |
|---|---|
| `test_30` — WYRM hack/steal/backdoor | ✅ |
| manuel mod + paste + not | ✅ |
| `view-source` | ✅ |
| v3 → v4 göç | ✅ |
| `alpha_bot` | 11/11 görev |
| `fuzz_bot` | 0 ihlal |

## 6. Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-3.0.0-alpha1.apk` | 189.3 KB |
| Android | `WYRM-OS-3.0.0-alpha1.aab` | ~190 KB |
| Windows | `WYRM OS Setup 3.0.0-alpha1.exe` | 71.1 MB |
| Windows | `WYRM-OS-3.0.0-alpha1-win64.zip` | 113.2 MB |

```
APK   : 6D1A3F6C7F8FD7396F5BDD3C58CB8073B18C08D0AF1F94F564BC7936E72B3992
SETUP : 454456B5751F0DBB4C025D1AB9607A0491B542525E2E136A0E823A5E98765B94
ZIP   : DFE73BA681C3D726F434A718A766A23ED5D56E922B77CD8DDB3C31D8483F5848
```

## 7. Sırada (3.0 MVP devamı)

- Tarayıcı: sekmeler, arama motoru, formları elle doldurma.
- Üs: rack/savunma + asenkron baskın.
- Sözleşme modifier'ları (sessiz/hızlı/yıkıcı).
- Rakip WYRM'ler için masaüstü görünümü ve ittifak/ihanet.
