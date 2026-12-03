# WYRM OS — Windows sürümü (2.0.0-rc1)

## Dosyalar

| Dosya | Tür | Boyut |
|---|---|---|
| `dist/win/WYRM OS Setup 2.0.0-rc1.exe` | Kurulum (NSIS, x64) | 71.1 MB |
| `dist/win/WYRM-OS-2.0.0-rc1-win64.zip` | Kurulumsuz (klasörü çıkar, çalıştır) | 113.1 MB |

- Setup SHA-256: `B8C8FE54…F4DB`
- ZIP SHA-256: `C6087EA2…7512`

## Kurulum

1. `WYRM OS Setup 2.0.0-rc1.exe` çift tıkla.
2. Windows "bilinmeyen yayıncı" uyarısı verir (imzasız) → **Daha fazla bilgi → Yine de çalıştır**.
3. Kurulum yeri seçilebilir; masaüstü kısayolu oluşur.
4. Kurulumsuz sürüm: ZIP'i bir klasöre çıkar, `WYRM OS.exe` çalıştır.

## Kısayollar

| Tuş | İşlev |
|---|---|
| `F11` | Tam ekran |
| `Ctrl+Shift+I` | Geliştirici araçları (hata ayıklama) |
| `Alt+F4` | Çıkış |

## Veri

- Kayıt: `%APPDATA%\wyrm-os` (localStorage).
- İnternet bağlantısı **kullanılmaz**; uygulama tamamen çevrimdışı.
- Kaldırma: Ayarlar → Uygulamalar → WYRM OS.

## Doğrulama

- Kurulum sessiz modda test edildi (`/S /D=C:\WYRMTest`), dosyalar çıkarıldı.
- Kurulan uygulama `--smoke` ile açıldı: masaüstü yüklendi, başlık doğru, **konsol hatası yok**.
- Kurulumsuz klasördeki `WYRM OS.exe` de aynı testi geçti.
- Test kurulumu sonrası kaldırıldı.

> Not: Tek dosya "portable" hedefi bu makinede sessizce kapanıyordu; bu yüzden portable dağıtım **ZIP klasör** olarak veriliyor. Setup ve ZIP'teki exe doğrulandı.

## Teknik

- Electron 33.4.11, x64, `asar` paketleme.
- Pencere 1600×900, min 960×540, menü gizli.
- Uygulama dosyaları: `win/app/` (prototipin kopyası) — oyun güncellenince `win/app` yenilenip tekrar derlenir.
- Derleme: `cd win; pnpm exec electron-builder --win --x64`

## Yeniden derleme

```powershell
cd C:\Users\Administrator\Desktop\WYRM-OS\win
pnpm exec electron-builder --win --x64
```

Çıktı: `dist/win/`
