# WYRM OS 3.0.0-alpha3 — Optimizasyon

## Ölçüm (öncesi / sonrası)

| Metrik | alpha2 | alpha3 |
|---|---|---|
| EN ağır sahne (4 pencere) | **kilitleniyordu** (>180 sn) | ~7,3 sn (beklemeler dahil) |
| Long task | — | **0** |
| Idle FPS | 60 | 60 |
| Heap | 9,5 MB | 9,5 MB |
| DOM düğümü | 724 | 724 |
| APK | 195,1 KB | 195,8 KB |

## Düzeltmeler

### 1. İngilizce çeviri katmanı kilitlenmesi (kritik)

- Her 2,5 sn'de tüm `body` taranıyordu; çeviri kendi yazdığı metni tekrar çevirip **sonsuz döngü** üretiyordu.
- Artık: **sonuç önbelleği** (`Map`), **yazma koruması** (`writing` bayrağı), işlenmiş düğüm takibi (`WeakMap`), duvar kağıdı atlanıyor.
- Periyodik tam tarama kaldırıldı; yalnızca `MutationObserver` çalışıyor.
- Uzun `<pre>` bloklarında 860 girişlik içerik taraması sınırlandı.

### 2. Kayıt yazımı

- `saveSoon()`: en fazla 800 ms'de bir yazma (madencilik/Wi-Fi/pasif gelir tick'leri için).
- `pagehide` yalnızca profil varsa yazıyor — **boş v4 kaydının eski v3'ü gölgelemesi** düzeltildi (göç testi: ₿777 korunuyor).

### 3. Rehber

- Her 800 ms'de DOM yeniden kuruluyordu; artık **imza karşılaştırması** ile sadece değişince, 1500 ms'de bir.

### 4. İş listesi

- Tamamlanan işler 40'tan fazlaysa budanıyor (`JOBS` sınırsız büyümüyor).

### 5. Yeni komut

- `perf` → düğüm sayısı, heap, iş sayısı, dil ve ~500 ms FPS ölçümü.

## Testler

| Test | Sonuç |
|---|---|
| `alpha_bot` | 11/11 görev |
| `fuzz_bot` | 0 ihlal |
| `test_30` | WYRM + manuel + view-source + göç (₿777) |
| `test_alpha2` | 10 sistem |
| EN ağır sahne | tamamlandı, 0 long task |
| Android 36 | kuruldu, açıldı |
| Windows smoke | OK |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-3.0.0-alpha3.apk` | 195.8 KB |
| Android | `WYRM-OS-3.0.0-alpha3.aab` | ~197 KB |
| Windows | `WYRM OS Setup 3.0.0-alpha3.exe` | 71.1 MB |
| Windows | `WYRM-OS-3.0.0-alpha3-win64.zip` | 113.2 MB |

```
APK   : C797D03910AD604723DC80EBD55D568F0C1479D2E01DB66CE560B864243B4E00
SETUP : 2EB5096B531D25BB633FEB7AC90017705CC8AE25E210AA82DB430BB2B8223D34
ZIP   : 0629E1A8EEF8AFAFC7E513A0C307CAC481684D9B8D49426BA796DA0F0FBA04A1
```
