# WYRM OS 3.0.0-alpha5 — Dosya gezme, CAPTCHA, sözleşme modifier

## 1. Rakip WYRM dosya gezme

- `wyrm ls <ip>` → karşı tarafın dosyaları (alınanlar ✔).
- `wyrm cat <ip> <dosya>` → dosya içeriği (araçların "kaynak kodu").
- WYRMs uygulamasında hacklenen kartın altında dosya listesi: **CAT** ve **ÇEK**.

## 2. CAPTCHA'lı formlar

- `gov.wyrm`, `meridyenbank.com`, `coretek.local/admin` girişlerinde 4 haneli **doğrulama kodu**.
- Kod ekranda gösterilir; yanlış girilirse hata + yeni kod.
- Test: yanlış kod reddedildi, doğru kodla giriş başarılı.

## 3. Sözleşme modifier'ları

`contract accept <no> [sessiz|hizli|yikici]`

| Modifier | Ödeme | Risk |
|---|---|---|
| sessiz | ×0.8 | +0 |
| hızlı | ×1.2 | +8 |
| yıkıcı | ×1.5 | +20 |

Test: ₿210 sözleşme "sessiz" → **₿168**, çıktı `(sessiz)`.

## Testler

| Test | Sonuç |
|---|---|
| `wyrm ls/cat` | ✅ `module: scan` |
| CAPTCHA | yanlış → hata, doğru → panel |
| Sözleşme | 210 → 168 (sessiz) |
| `alpha_bot` | 11/11 |
| `fuzz_bot` | 0 ihlal |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-3.0.0-alpha5.apk` | 197.7 KB |
| Android | `WYRM-OS-3.0.0-alpha5.aab` | ~199 KB |
| Windows | `WYRM OS Setup 3.0.0-alpha5.exe` | 71.1 MB |
| Windows | `WYRM-OS-3.0.0-alpha5-win64.zip` | 113.2 MB |

```
APK   : 84FAC2FC33D37F7405370CA91841CB35FA7113D8BEDD3CBD0848B2F9C0A3A489
SETUP : 22048303655B522FB095F48F4412673386D4A51E2276485492D9059553A2D213
ZIP   : 9CC9F627F06EF9908E2E1874F5CA7A1CBCBB7B55A1C871F14BB220DA4138FD5C
```
