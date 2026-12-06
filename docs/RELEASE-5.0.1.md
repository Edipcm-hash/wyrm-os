# WYRM OS 5.0.1 — TR/EN dil düzeltmesi

## Ne düzeldi?

- **Oyun içi v5 hikâyesi artık İngilizce:** açılış, 12 bölüm, istihbarat, yaklaşım, sorular, ekip ve finaller `i18n.trmap5.js` ile çevrildi.
- **100 yeni çeviri + elle düzeltmeler:** “INSPECT PHOTO”, “DELETE MESSAGE”, yaklaşım açıklamaları, bölüm başlıkları.
- **TR/EN README** 5.0 bölümüyle güncellendi; indirme adları 5.0.1.
- Arayüz etiketleri (`ipucu/clues`, `perde/act`) dil değişimine duyarlı.

## Test

| Test | Sonuç |
|---|---|
| EN açılış | tamamı İngilizce (yalnızca “KAIROS” özel adı) |
| EN hikâye ekranı | tamamı İngilizce |
| TR açılış/hikâye | değişmedi |
| `alpha_bot` / `fuzz_bot` | 11/11 · 0 ihlal |
| `test_v5` | ✅ |
| Android 36 | kuruldu |
| Windows smoke | OK |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-5.0.1.apk` | 227.8 KB |
| Android | `WYRM-OS-5.0.1.aab` | ~230 KB |
| Windows | `WYRM OS Setup 5.0.1.exe` | 71.1 MB |
| Windows | `WYRM-OS-5.0.1-win64.zip` | 113.2 MB |

```
APK   : 213F517728C228BCD20C54373C5B5F59D102409EF257671F6C3CF85FADBC6D03
SETUP : 7B020BBD092AC64D366BB180F997983C22195F3C9C3587CF9E24260B9F587D22
ZIP   : C0E51049252E7D32F36449E45220F6D99CAC7CEAB8FCADFA9215100FF25675EF
```
