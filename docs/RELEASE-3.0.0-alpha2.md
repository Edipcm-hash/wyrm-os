# WYRM OS 3.0.0-alpha2 — On fikrin tamamı

> Rakip incelemesinden çıkan 10 maddenin **hepsi** eklendi.

## 1. Wi-Fi maruz kalma

- Her ağın **exposure** sayacı; bağlı kaldıkça artar (10 sn'de +2).
- %100 → risk +15 ve ağ sıfırlanır.
- **AĞ DEĞİŞTİR**: maruz kalmayı sıfırlar, risk −6. İmparatorluk → Wi-Fi.

## 2. Polis / baskın

- Her yakalanma `strikes` +1.
- **3. yakalanmada baskın**: para −%15, donanım −25, rep −200.
- `police` durumu gösterir.

## 3. Araç yükseltme + paralel iş

- `upgrade portscope|hydra|sqlmap` → seviye 1–5; her seviye iş süresini %5 kısaltır.
- `upgrade slots` (₿2.500) → +1 eşzamanlı iş (temel 1).
- Slot doluyken ikinci iş reddedilir (test: `full: true`).

## 4. Terminal sekmeleri

- Terminal üstünde **1 · 2 · +** sekmeleri; her sekme kendi oturumu ve geçmişi.
- Sekme değiştirince scrollback ve oturum korunur.

## 5. Kargo / teslimat

- `order` / İmparatorluk → Kargo: **₿800**, ~60 sn sonra hazır.
- `pickup`: %65 araç, %15 bonus (₿1.200), %20 boş kutu (dolandırıldın).

## 6. Phishing kurucu

- 3 hedef (CEO/memur/öğrenci) ve 3 şablon (banka/kargo/oyun); ilgi alanı eşleşmesi başarıyı belirler.
- ₿100, ~45 sn sonuç; başarı → ₿900 + kimlik kaydı; başarısız → risk +8.

## 7. Bulut klasörleri

- Özel sunucuda `exploits/`, `creds/`, `docs/`, `backups/`.
- Çekilen dosya türüne göre klasöre düşer (test: `stealth-kit.tar → docs`).

## 8. Madencilik 2.0

- Rig **aşınması** (%0–100) her tick artar; %80 üstünde hız yarıya iner.
- `server fix` (₿200) → aşınma %0.
- Soğutma yükseltmesi aşınmayı yavaşlatır.

## 9. Rütbe ve lisanslar

- 7 rütbe: script kiddie → çaylak → operatör → gölge → uzman → hayalet → efsane.
- `rank` listesi; İmparatorluk → Rütbe.
- **Lisans** (₿1.500) satın alınır; envanterde görünür.

## 10. Tycoon: hideout + freelancer

- **Hideout**: rack (iş slotu), cooling (aşınma), security (baskın), desk (pasif gelir).
- **Freelancer** (₿5.000): +₿2/dk pasif.
- Pasif gelir dakikada bir işler.

## Testler

| Test | Sonuç |
|---|---|
| Wi-Fi hop | EV-WYRM → KAFE-5G, exposure 0 |
| Kargo | sipariş + teslim |
| Phishing | `done: true, success: true` |
| Klasörler | docs: stealth-kit.tar |
| Rig bakımı | 90 → 0 |
| Polis baskını | 3. yakalanma → raids 1 |
| İş slotu | ikinci iş reddedildi |
| Araç yükseltme | hydra 1 → 2 |
| Terminal sekmeleri | 2 → 3, oturumlar ayrı |
| `alpha_bot` | 11/11 |
| `fuzz_bot` | 0 ihlal |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-3.0.0-alpha2.apk` | 195.1 KB |
| Android | `WYRM-OS-3.0.0-alpha2.aab` | ~196 KB |
| Windows | `WYRM OS Setup 3.0.0-alpha2.exe` | 71.1 MB |
| Windows | `WYRM-OS-3.0.0-alpha2-win64.zip` | 113.2 MB |

```
APK   : 0FA076393CF72DC0D6403FED5E67D515B30B26D7E26DB79444D97D4A76147C4C
SETUP : AA60BBB354F02AFA30ACAF98A80B6F33CF2CEE40EC2993E2707747E2EB51ECE9
ZIP   : 0420815F4DC56ADAAA73D8DFC0AB34D47B24502C8B4378344C0064FE25CFC036
```
