# WYRM OS 5.0.2 — Yeni logo ve ASCII duvar kağıdı

## Yeni marka

- **Yeni kırmızı ejderha logosu** başlat menüsünde, giriş ekranında ve uygulama ikonunda.
- **ASCII duvar kağıdı:** logo, pikselden ASCII'ye çevrilip masaüstüne işlendi.
- **Android ölçekleme:** duvar kağıdı, ekran boyutuna göre JS ile hesaplanıyor (1600×900 ve 2340×1080 test edildi).
- Launcher ikonu 192 px'e optimize edildi; APK 280 KB.

## Testler

| Test | Sonuç |
|---|---|
| Masaüstü ASCII logo | ✅ |
| 1600×900 ölçek | 10.08 px, 827 px yükseklik |
| 2340×1080 ölçek | 12.09 px, 992 px yükseklik |
| Başlat menüsü ikonu | ✅ yeni logo |
| Giriş ekranı | ✅ yeni logo + filigran |
| Android 36 | kuruldu |
| Windows smoke | OK |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-5.0.2.apk` | 280.0 KB |
| Android | `WYRM-OS-5.0.2.aab` | ~282 KB |
| Windows | `WYRM OS Setup 5.0.2.exe` | 71.1 MB |
| Windows | `WYRM-OS-5.0.2-win64.zip` | 113.2 MB |

```
APK   : 2B32D69EF731E67EA4B60C0BECF974BB1BBFEB888AA85C9279D6EDFFA5AA713B
SETUP : 7C845B0B990792B75964902A8F851E555A7E52FD6700E6F588D58CCB3DC57EFB
ZIP   : FB625E8909662588B42F591ED9EF6DB4B2207E685397101E2E678B091585593B
```
