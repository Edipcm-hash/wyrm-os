# WYRM OS — APK (v1.0.0)

## Dosya

```
dist/WYRM-OS-1.0.0.apk
```

| | |
|---|---|
| Paket | `com.wyrm.os` |
| Sürüm | 1.0.0 (versionCode 1) |
| Boyut | **122 KB** |
| minSdk / targetSdk | 24 / 36 |
| İzinler | **yok** (INTERNET yok, tamamen çevrimdışı) |
| Yönlendirme | `sensorLandscape` (yatay) |
| İmza | release keystore (repoda paylaşılmaz) |
| SHA-256 | `B834762C11171673D45E324B770AD6A3EE7804121AF8B6BB1B87E66770A13AEA` |

## Kurulum (telefon)

1. APK'yı telefona kopyala (USB, e-posta, dosya yöneticisi).
2. "Bilinmeyen kaynaklara izin ver" uyarısını kabul et.
3. Kur → **WYRM OS** simgesi.
4. Uygulama yatay açılır; boot ~10 sn sürer, `ESC`/dokunma ile atlanır.
5. İlk açılışta operatör adı + şifre belirle.
6. Masaüstünde **SİSTEM GÜNCELLEMESİ GEREKLİ** bandı çıkar → Terminal → `update`.

> Not: Android System WebView güncel olmalı (Android 7+).

## Cihazda doğrulananlar (emülatör, Android 36)

- [x] Kurulum ve ilk açılış
- [x] Boot animasyonu (215 satır, systemd, Tor, login)
- [x] Operatör oluşturma + giriş
- [x] Yatay masaüstü: simgeler, conky, görev çubuğu, saat (cihaz saati)
- [x] Terminal açılışı (Guy Fawkes neofetch)
- [x] `update` komutu ve zorunlu güncelleme akışı
- [x] Yeniden başlatmada oturum/kayıt korunuyor
- [x] Konsol hatası yok

## Yeniden derleme

```powershell
$env:JAVA_HOME = "C:\Program Files\Microsoft\jdk-21.0.13.102-hotspot"
C:\Gradle\gradle-8.14.3\bin\gradle.bat -p android assembleRelease --no-daemon
```

APK: `android/app/build/outputs/apk/release/app-release.apk`

## Sürüm notları

- WebView tabanlı kabuk (sıfır bağımlılık, 122 KB).
- Tüm oyun `assets/` içinde; güncellemek için `prototype/` → `assets/` kopyala ve yeniden derle.
- Keystore ve parolalar repoda tutulmaz; yalnızca yayın sahibinde bulunur.
