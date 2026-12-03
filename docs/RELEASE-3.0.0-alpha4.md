# WYRM OS 3.0.0-alpha4 — Tarayıcı 3.0 ve WYRM ittifakı

## 1. Tarayıcı sekmeleri

- Tarayıcı üstünde **1 · 2 · +** sekmeleri (en fazla istediğin kadar).
- Her sekme kendi adres geçmişine ve geri/ileri durumuna sahip.
- Sekme değiştirince sayfa ve adres korunur.

## 2. Arama motoru

- Başlangıç sayfasında arama kutusu; `search.wyrm?q=gov` doğrudan çalışır.
- Sonuçlar **gerçek site listesinden** üretilir (ör. `gov` → `gov.wyrm`, `gov.wyrm/robots.txt`…).
- Sonuca tıkla → site açılır.

## 3. Rakip WYRM: bağlan + ittifak

- `wyrm connect <ip>`: hacklediğin WYRM'in masaüstü özeti (host, cüzdan, savunma, dosyalar).
- `wyrm ally <ip>`: ittifak kur (rep +60); ittifaklı WYRM **karşı saldırı yapmaz**.
- WYRMs uygulamasında **ALLY** düğmesi.

## Test

| Test | Sonuç |
|---|---|
| Sekmeler | 2 → 3; geri dönüşte sayfa korunuyor |
| Arama | `search.wyrm?q=gov` → “Arama: gov”, `gov.wyrm` |
| `wyrm connect` | WYRM@10.66.0.11 özeti |
| `wyrm ally` | `ally: true` |
| `alpha_bot` | 11/11 |
| `fuzz_bot` | 0 ihlal |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-3.0.0-alpha4.apk` | 196.7 KB |
| Android | `WYRM-OS-3.0.0-alpha4.aab` | ~198 KB |
| Windows | `WYRM OS Setup 3.0.0-alpha4.exe` | 71.1 MB |
| Windows | `WYRM-OS-3.0.0-alpha4-win64.zip` | 113.2 MB |

```
APK   : 25576D2244E470C090CF34F58D38C8DE395A9E5150ABB2B2237DDA3086F9DB0E
SETUP : F5B9DD45AD1FCB5243C34D86CC6A232A734F42F197A8C1ED73615687A41274FA
ZIP   : 3E6788C62FE046F0E7791FC6FACC6642905B8451C75FAF975743674BD0633E48
```

## Sırada

- Formları elle doldurma + CAPTCHA mini oyunu
- Sözleşme modifier'ları (sessiz/hızlı/yıkıcı)
- Rakip WYRM masaüstünde dosya gezme
