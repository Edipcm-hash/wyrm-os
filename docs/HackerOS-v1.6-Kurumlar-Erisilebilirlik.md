# WYRM OS 1.6.0 — 21 Kurum, NPC Paslama, Erişilebilirlik

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `dist/WYRM-OS-1.6.0.apk` | 130.4 KB |
| Android | `dist/WYRM-OS-1.6.0.aab` | ~131 KB |
| Windows | `dist/win/WYRM OS Setup 1.6.0.exe` | 71.1 MB |
| Windows | `dist/win/WYRM-OS-1.6.0-win64.zip` | 113.1 MB |

- APK SHA-256: `DB8A3A8C…36E1`
- Setup SHA-256: `E88B5A50…EF0E`
- ZIP SHA-256: `632AC364…9801`

## 1. Kurum sayısı 21

| Yeni | Giriş | Zafiyet | Ödül |
|---|---|---|---|
| `vergi.wyrm` | 7788 / vergi | Beyanname IDOR `/beyan/2026` | +200 |
| `noter.wyrm` | 4411 / noter | Vekaletname IDOR `/belge/4411` | +180 |
| `emlak.wyrm` | — | İlan sahibi iletişim IDOR `/ilan/305` | +160 |

## 2. NPC görev paslama

Bir ittifak görevi teslim edilince NPC, işi başka bir hackers'a paslıyor:

```
kurye işi s0bek adlı hackers'a pasladı · güven +8
```

- Rastgele bir NPC'nin güveni +8 artar.
- Böylece ittifaklar arası geçiş ve yeni görevler hızlanır.

## 3. Erişilebilirlik

- Masaüstü simgeleri, görev çubuğu ve başlat düğmesi artık `tabindex=0`, `role=button`, `aria-label` taşıyor.
- `Enter` / `Space` ile odaklı simge açılıyor.
- `Escape` başlat menüsünü kapatıyor.
- `:focus-visible` belirgin çerçeve.
- `prefers-reduced-motion` tüm animasyonları kısıyor (trace sarsıntısı dahil).

## 4. Windows senkronu

- `win/app` prototiple yenilendi, Electron paketi 1.6.0 olarak derlendi.
- Kurulum ve ZIP içindeki exe `--smoke` testini geçti: masaüstü yüklendi, konsol hatası yok.
- Eski 1.5.0 dosyaları kaldırıldı.

## 5. Test

| Test | Sonuç |
|---|---|
| `test_v16` — 3 kurum + paslama + a11y | ✅ s0bek 20 → 28, tabindex 0 |
| `alpha_bot` — 11 görev | ✅ ₿23.450 · rep 11.140 |
| `fuzz_bot` — 70 komut | ✅ 0 ihlal |
| `test_v15` | ✅ |
| Android APK (36) | ✅ kuruldu, açıldı, hata yok |
| Windows exe | ✅ smoke OK |

## 6. Sırada (1.7)

- 24 kurum (üniversite idari, sağlık randevu, kargo)
- Prestij zaman çizelgesi (tarihli noktalar)
- NPC'lerin birbirine görev vermesi (paslama yerine ortak zincir)
- Windows portable hedefini düzeltmek
