# WYRM OS 1.0.3 — Özel Sunucu & Coin Madenciliği

## Private Node (10.13.99.7)

Masaüstünde **Sunucu** (▣) uygulaması veya terminalde `server`.

### Gizli depolar

| Dosya | Tür | Etki |
|---|---|---|
| `stealth-kit.tar` | araç | risk −10 |
| `miner-boost.py` | script | madencilik hızı +%10 (kalıcı) |
| `zero-day-sim.py` | exploit (kurgu) | +1 beceri puanı |
| `wordlist-extra.txt` | kelime listesi | — |
| `oracle-key.dat` | sır | hikâye |

- `server get <ad>` → dosya `~/tools/` altına düşer (bir kez alınır).
- Depolar yalnızca bu düğümde tutulur; oyun içi gizli envanter gibi çalışır.

### Coin madenciliği

- Hayali **WRC** coin; hız donanıma göre ≈ **3–18 WRC/saat**.
- `server mine` / `server stop`, uygulamada BAŞLAT/DURDUR.
- `server claim` → bekleyen WRC'yi paraya çevirir: **1 WRC ≈ ₿0,02** (cüzi).
- Madencilik riski çok az artırır (+0,15 / 5 sn) — gizlilik ile kazanç arasında denge.

## Test

| Test | Sonuç |
|---|---|
| stealth-kit | risk 50 → 40, dosya `~/tools` |
| madencilik başlat | ✅ |
| 100 WRC talep | **+₿2** |
| miner-boost indir | hız bonusu 1 |
| `alpha_bot` | 11/11 görev |
| `fuzz_bot` | 0 ihlal |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-1.0.3-server.apk` | 184.2 KB |
| Android | `WYRM-OS-1.0.3-server.aab` | ~185 KB |
| Windows | `WYRM OS Setup 1.0.3.exe` | 71.1 MB |
| Windows | `WYRM-OS-1.0.3-server-win64.zip` | 113.2 MB |

SHA-256:

```
APK   : F039B8BD82BDF92FE5CFF13EE39BC2CA9CE15D2957CFADD81357CE4979207193
SETUP : 94AF77B66C7A3559D73D5BD11610FBC312DEDD8CE2A88863CC595C72B5C94DE7
ZIP   : 607EF9C8D47C46682D2250F48DA22AC65EE5273A1B4968F4A3155026ED21DD0C
```
