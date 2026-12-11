# WYRM OS 5.0.0 — Sıfırıncı Gece

> v4 şehri canlandırdı. v5 **seni** içine alıyor: 72 saatlik bir gizem, isimli bir düşman, gerçek seçimler.

## 1. Soğuk açılış

Oyun masaüstüne düşmeden önce:

```
03:33
Monitör kendi kendine açıldı.
Ekranda bir fotoğraf: senin masan. Senin ellerin.
Ama sen çekmedin.
"72 saatin var. Kim olduğunu unuttuysan, ben hatırlatırım. — KAIROS"
[Fotoğrafı incele] [Mesajı sil]
```

- İki seçim de hikâyeyi başlatır; tonu belirler.
- Yeni profil açılışta bu sahneyi görür; eski kayıtlar doğrudan oyuna girer.

## 2. 12 bölümlük hikâye: Sıfırıncı Gece

| Perde | Bölümler | Tema |
|---|---|---|
| I | 1–4 | Fotoğraf, eski ekip, Koro, KULE |
| II | 5–8 | Kairos, bellek, ihanet, karartma |
| III | 9–12 | ORACLE-9, hesaplaşma, son gece, final |

Her bölüm: **istihbarat → yaklaşım (teknik/sosyal/fiziksel) → sınav → sonuç**.
Doğru cevap istihbaratta yazar; okumayan yanılır, ısı +8 alır.

## 3. Ekip ve sonuçlar

- **LYRA** (sosyal), **RIVET** (donanım), **VERA** (medya) katılır.
- Yaklaşım seçimi sadakati değiştirir.
- **RIVET** 7. bölümde ayrılır; Koro seni hedef alır.
- Isı, haber, ipucu ve dünya durumu kalıcı.

## 4. Üç final

| Final | Anlam |
|---|---|
| **Hatırla** (`remember`) | Belleğini geri al, KULE’yi ifşa et |
| **Sil** (`erase`) | Kendini sil, özgür ama kimsesiz kal |
| **Devral** (`takeover`) | KULE’yi ele geçir, şehri koru, insanlığını kaybet |

## 5. Yeni uygulama ve komutlar

- **Sıfırıncı Gece** (✶) — 27. uygulama; bölüm, ipucu, ekip, günlük.
- `story`, `story intel`, `story approach <teknik|sosyal|fiziksel>`, `story answer <1-3>`, `story crew`.

## Testler

| Test | Sonuç |
|---|---|
| Açılış overlay + 2 seçim | ✅ |
| Bölüm 1–3 ilerleme | ✅ |
| Yanlış cevap: ısı +8, bölüm durur | ✅ |
| LYRA/RIVET katılımı | ✅ |
| 3 final (takeover test edildi) | ✅ |
| 27 uygulama, ikon | ✅ |
| `alpha_bot` / `fuzz_bot` | 11/11 · 0 ihlal |
| v4 testleri | ✅ |
| Android 36 | kuruldu, açıldı |
| Windows smoke | OK |

## Paketler

| Platform | Dosya | Boyut |
|---|---|---|
| Android | `WYRM-OS-5.0.0.apk` | 224.1 KB |
| Android | `WYRM-OS-5.0.0.aab` | ~226 KB |
| Windows | `WYRM OS Setup 5.0.0.exe` | 71.1 MB |
| Windows | `WYRM-OS-5.0.0-win64.zip` | 113.2 MB |

```
APK   : 1EC50DF5C40D8EC7E3586885043F7082AB720F1F5FE3E66DEB0184BC20AACC3F
SETUP : DC0F90FD6BEC9176AA42169304435B66381301722BB395F2EEAE64B36596C215
ZIP   : 87AF8F845415AF10FF27265EE74B93479E5868E66F7DCAEC68A719B3DC5AACE9
```

## v5.1 için

- Mahkeme (yakalanma sonrası avukat/kanıt/ceza)
- Bölge savaşı + ekip operasyonları
- Alternatif bölüm yolları (2. oynayış)
- Koro’nun sesli mesajları, dinamik müzik
