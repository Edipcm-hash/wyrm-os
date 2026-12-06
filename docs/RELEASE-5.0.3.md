# WYRM OS 5.0.3 — Giriş ekranı yenilendi + keskin duvar

## Giriş ekranı (yeniden tasarım)

- Kırmızı/siyah **güvenli terminal kartı**: üst bar, durum noktaları, `WYRM://secure-shell`, sürüm.
- Sol: büyük logo + WYRM, OS sürümü, **node/durum/iz** satırları, filigran ejderha.
- Sağ: `OPERATÖR GİRİŞİ`, alt çizgili zarif alanlar, kırmızı vurgu, gradyan buton, dil düğmesi.
- Mobil/landscape: 900 px altında tek sütun; alan yükseklikleri küçültüldü.

## Duvar kağıdı

- ASCII ejderha **160×106** çözünürlüğe çıkarıldı.
- **Kanat uçları kırpılmıyor**: halka değil, bağlantılı bileşen analiziyle yalnızca ejderha seçildi.
- Daha keskin kenarlar, ince `·:-=+` dokusu; ekran boyutuna göre JS ölçekleme korundu.

## Test

| Test | Sonuç |
|---|---|
| Giriş 1600×900 | ortalanmış kart, alanlar hizalı |
| Giriş 2340×1080 | ölçekli, taşma yok |
| Duvar 1600×900 | 7.51 px, 656×828 |
| Kanat uçları | korunuyor |
| Android 36 | kuruldu |
| Windows smoke | OK |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-5.0.3.apk` | 280 KB |
| Android | `WYRM-OS-5.0.3.aab` | ~282 KB |
| Windows | `WYRM OS Setup 5.0.3.exe` | 71.1 MB |
| Windows | `WYRM-OS-5.0.3-win64.zip` | 113.2 MB |

```
APK   : 2C6DF9213997C210E63333895190891C75B86C1870686A95FACD79C63882D50F
SETUP : B36BE01BA3C6C971CFD34950AC935AFF679321F9DBDEF011CCAA5B7F9C3299EA
ZIP   : BEE207E157EAAA20DADF815245F7C20373E7EB9AD9748C4052FC0B802DF916CE
```
