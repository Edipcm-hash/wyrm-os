# WYRM OS 3.0.0-beta1 — Yaşayan Ağ (beta)

## 1. Hideout asenkron baskınları

- Hideout'a **habersiz sızma girişimi** (yalnızca masaüstü açıkken, ~2,5 dk'da bir kontrol).
- Olasılık **güvenlik seviyesiyle** düşer: `%18 − güvenlik×%3`.
- Baskın başlarsa **savunma modu** açılır: `defense scan → defense patch` (35 sn).
- Başarısız savunma: para −%10, rep −150, güvenlik −10 ve **hideout güvenliği −1**.
- Test: baskın başladı, süre doldu → `losses: 1`, güvenlik 3 → 2.

## 2. Rakip WYRM'ler birbirine saldırıyor

- Her ~4 dk'da iki NPC WYRM çatışır; kaybeden **cüzdanının %30'unu** ve düğümünü kaybeder.
- WYRMs uygulamasında **haber şeridi**; `wyrm news` komutu.
- Kaybeden düğüm zayıflar → oyuncu için **fırsat** (yeniden taranabilir).
- Test: `hex → nyx` düğümünü düşürdü; nyx cüzdanı 1600 → 1120.

## 3. Beta durumu

3.0 MVP'nin çekirdeği tamam:

- Rakip WYRM'ler + ittifak + dosya gezme + karşı saldırı
- Tarayıcı 3.0: sekmeler, arama, `view-source`, CAPTCHA
- Manuel mod: yapıştırma engeli, ipucu, not defteri, komut ustalığı
- 10 genişleme sistemi (Wi-Fi exposure, polis, araç yükseltme, paralel iş, terminal sekmeleri, kargo, phishing, bulut klasörleri, madencilik 2.0, rütbe, tycoon)
- Sözleşme modifier'ları
- Hideout baskınları, rakip savaşları

### Bilinen eksikler (beta sonrası)

- Rakip WYRM'lerin kendi masaüstünde tam dosya gezme (şimdilik `ls/cat`)
- Formları "elle doldurma" akışının tüm sitelere yayılması
- Tam EN çeviri yeni 3.0 metinleri için genişletilecek
- Denge: ödüller/riskler beta oynanışına göre ayarlanacak

## Testler

| Test | Sonuç |
|---|---|
| Hideout baskını | başladı → fail → güvenlik −1 |
| Rakip savaşı | `hex > nyx` |
| `wyrm news` | ✅ |
| `alpha_bot` | 11/11 |
| `fuzz_bot` | 0 ihlal |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-3.0.0-beta1.apk` | 198.3 KB |
| Android | `WYRM-OS-3.0.0-beta1.aab` | ~200 KB |
| Windows | `WYRM OS Setup 3.0.0-beta1.exe` | 71.1 MB |
| Windows | `WYRM-OS-3.0.0-beta1-win64.zip` | 113.2 MB |

```
APK   : 42C2F37063EB502276E61B92D1E7D31E46E84D36130E9D1EEB73E1C9AE3922F1
SETUP : DF22418DD881ACECDC8B6C5C8FCE3BB5D7EB80ACF1140F4EC9D44201D5045AC2
ZIP   : 948AEC6BDF90D5FECA245A2D67A32EE0B6F20F2CA89AFD8BE5DBA021B67D18CB
```
