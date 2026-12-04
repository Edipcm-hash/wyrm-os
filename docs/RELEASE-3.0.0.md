# WYRM OS 3.0.0 — Yaşayan Ağ (final)

> 3.0 vizyonunun tamamı: rakip WYRM'ler, tarayıcı 3.0, manuel mod, yaşayan dünya, ekonomi ve tycoon.

## 1. Rakip WYRM'ler

- 3 NPC WYRM (hex, nyx, c0re): IP, savunma, cüzdan, dosyalar.
- `wyrm scan/hack/steal/backdoor/connect/ls/cat/desktop/ally/news`.
- **Uzak masaüstü** görünümü: dosya başına CAT/ÇEK, ALLY/BACKDOOR/TERMİNAL.
- Karşı saldırı, ittifak (karşı saldırı yok), rakiplerin birbirini düşürmesi + haber şeridi.

## 2. Tarayıcı 3.0

- **Sekmeler** (bağımsız geçmiş/ileri), `view-source:`, **arama motoru** (`search.wyrm?q=`).
- CAPTCHA'lı girişler (gov, banka, coretek), elle form doldurma.
- Dinamik arama sonuçları gerçek site listesinden.

## 3. Manuel mod

- Rehber komutu gizler, yapıştırma engellenir, komut ustalığı sayacı.
- **Notlar** uygulaması; CAPTCHA elle yazılır.

## 4. Yaşayan dünya

- 10 genişleme sistemi: Wi-Fi exposure, polis/baskın, araç yükseltme, paralel iş, terminal sekmeleri,
  kargo, phishing, bulut klasörleri, madencilik 2.0, rütbe/lisans, hideout + freelancer.
- Hideout asenkron baskınları (savunma modu entegre).
- Sözleşme modifier'ları: sessiz ×0.8 / hızlı ×1.2 / yıkıcı ×1.5.

## 5. Ekonomi dengesi

- Günlük gider: **220 ₿ + hideout yükseltmesi ×40 + freelancer ×60**.
- Donanım aşınması, rig bakımı, kasa (banka), WRC madenciliği.

## 6. Kalıcılık

- Kayıt **v4**; v3/v2/v1 otomatik göç.
- Dışa/içe aktarma, prestij, kariyer.

## Testler

| Test | Sonuç |
|---|---|
| `alpha_bot` | 11/11 görev |
| `fuzz_bot` | 0 ihlal |
| `test_30` | WYRM + manuel + view-source + göç (₿777) |
| `test_alpha2` | 10 sistem |
| `test_alpha4` | sekmeler + arama + ittifak |
| `test_alpha5` | ls/cat + captcha + modifier |
| `test_beta1` | hideout baskını + rakip savaşı |
| Android 36 | kuruldu, açıldı |
| Windows smoke | OK, konsol hatası yok |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-3.0.0.apk` | 201.0 KB |
| Android | `WYRM-OS-3.0.0.aab` | ~203 KB |
| Windows | `WYRM OS Setup 3.0.0.exe` | 71.1 MB |
| Windows | `WYRM-OS-3.0.0-win64.zip` | 113.2 MB |

```
APK   : F4DFAE11E0A50AAAB79499B87D30767D75ED3C91EB645AFC4F5A45F87010FD2D
SETUP : 98B97D4630C602FE5077BA51C98FF5A7D51B8D8DC1A5462AA34878F590C4E204
ZIP   : F3D1F343DD0ADA93210F1F4316253193DE027FF5AB311DA2AF64B41F6B0D90C1
```

## Bilinen sınırlar

- Form akışları tüm sitelere yayılmadı (giriş + kanıt akışı çoğunda var).
- Denge beta oynanışına göre ince ayar isteyebilir.
- Yeni 3.0 metinlerinin EN çevirisi büyük ölçüde tam; 2 özel adda Türkçe karakter kalıyor.
