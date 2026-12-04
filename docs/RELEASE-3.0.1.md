# WYRM OS 3.0.1 — Yeni marka: wyrm sigili

## 1. Başlat düğmesi artık yazısız

- Görev çubuğunda **sadece ejderha sigili** var; "Başlat" metni kaldırıldı.
- Erişilebilirlik için `aria-label` korunuyor (ekran okuyucu "Başlat" der).
- Test: `innerText` **boş**.

## 2. Yeni logo: wyrm sigili

Eski maske/ASCII logo yerine geometrik bir **ejderha başı** amblemi:

- Halka rune + boynuzlu ejderha profili + amber göz.
- Açılış ekranında **sigil + WYRM** wordmark; eski ASCII ejderha kaldırıldı.
- Arka planda büyük, soluk **filigran** sigil.

## 3. Uygulama ikonu

- Android `mipmap-xxxhdpi/ic_launcher.png` yeni sigil.
- Windows `build/icon.ico` yeni sigil.
- Mağaza `icon-512.png` güncellendi.

## Test

| Test | Sonuç |
|---|---|
| Başlat metni | boş (`innerText: ""`) |
| Açılış ekranı | sigil + WYRM |
| Uygulama ikonu | yeni sigil |
| Android 36 | kuruldu, açıldı |
| Windows smoke | OK |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-3.0.1.apk` | 198.6 KB |
| Android | `WYRM-OS-3.0.1.aab` | ~200 KB |
| Windows | `WYRM OS Setup 3.0.1.exe` | 71.1 MB |
| Windows | `WYRM-OS-3.0.1-win64.zip` | 113.2 MB |

```
APK   : BC0B1C4BE7BE47432AD47BBF0076F74205CCB4F7637F8C7627F760803717C76B
SETUP : 5DC17DE2936738947507E3F04BCB7CA0BE9BF66F9765C194A7E61059FF70174C
ZIP   : A2536E2748938E01A3A5DEE959A583039A8C41AFBE4011F592BE9E746899CEFC
```
