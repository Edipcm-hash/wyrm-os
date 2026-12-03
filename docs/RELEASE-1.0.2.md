# WYRM OS 1.0.2 — Banka (güvenli kasa)

## Yeni: WYRM Bank

Oyuncular parasını hayali bankaya yatırabilir; **kasadaki para yakalanma ve savunma cezalarından etkilenmez.**

- Masaüstünde **Banka** (¤) uygulaması veya terminalde `bank`.
- Cüzdan ↔ kasa arasında anında transfer.
- Hızlı tutarlar: %25 / %50 / %100.
- **Günlük %0,5 faiz** (gün değişince kasadaki bakiyeye eklenir).
- Hareket geçmişi (yatırma, çekme, faiz).
- `bank deposit <n>`, `bank withdraw <n>` komutları.

### Koruma mantığı

Tüm cezalar yalnızca **cüzdanı** etkiler:

| Olay | Etki |
|---|---|
| İz sürme sonrası yakalanma | cüzdan −%30 · **kasa dokunulmaz** |
| Savunma kaybı | cüzdan −%10 · **kasa dokunulmaz** |

## Doğrulama

| Test | Sonuç |
|---|---|
| 1.000 ₿ yatırma | cüzdan 6.250 → 5.250 · kasa 1.000 |
| Yakalanma | cüzdan 5.250 → 3.675 · **kasa 1.000** |
| 500 ₿ çekme | cüzdan 4.175 · kasa 500 |
| EN arayüz | "WYRM Bank / wallet / vault", 0 Türkçe karakter |
| `alpha_bot` | 11/11 görev, hata yok |
| `fuzz_bot` | 0 ihlal |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-1.0.2-bank.apk` | 180.9 KB |
| Android | `WYRM-OS-1.0.2-bank.aab` | ~181 KB |
| Windows | `WYRM OS Setup 1.0.2.exe` | 71.1 MB |
| Windows | `WYRM-OS-1.0.2-bank-win64.zip` | 113.2 MB |

SHA-256:

```
APK   : D305318A411D0BE850E089B12498F1289AE49CFE857961F2A54F93607D163F56
SETUP : B5D331180A9043A844360B70E827D77A2DF2FBA0940C6C1DC1A705707942C3C7
ZIP   : F2FFC24676A2E4341BFE2C387609AA7CA298D62030E7986746996CAFBD818071
```

Android 36'da kuruldu/açıldı; Windows `--smoke` geçti ("Red Age", konsol hatası yok).
