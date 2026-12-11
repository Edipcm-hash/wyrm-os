# WYRM OS 5.0 — Sıfırıncı Gece (Tasarım)

> Tez: **Hikâye omurga, sistemler et.** v4 “yaşayan şehir”di; v5 “senin hikâyen”.
> Oyuncu artık görev listesi değil, **72 saatlik bir gizem** içinde.

---

## 1. Açılış kancası (soğuk açılış)

Oyun, masaüstüne düşmeden önce 20 saniyelik bir sahneyle başlar:

```
03:33
Monitör kendi kendine açıldı.
Ekranda bir fotoğraf: senin masan. Senin ellerin.
Ama sen çekmedin.
Altında tek satır:
"72 saatin var. Kim olduğunu unuttuysan, ben hatırlatırım. — KAIROS"
[Fotoğrafı incele] [Mesajı sil]
```

- İki seçim de oyunu başlatır; sadece tonu belirler (`inspect` / `delete` bayrağı).
- Fotoğraf bloğu: `IMG_0333.JPG · 2.3 MB · 03:33 · kaynak bilinmiyor`.
- Amaç: **merak + kişisel tehdit**. Oyuncu “ben kimim?” sorusuyla içeri girer.

## 2. Hikâye İncil’i

### Perde I — Fotoğraf (bölüm 1–4)
Sen, üç günlük hafıza kaybı olan bir operatörsün. Kendi evindeki kamera, senin fotoğrafını çekmiş. Eski ekibin dağılmış; KULE adlı şehir gözetim sistemi her yerde.

### Perde II — İhanet (5–8)
Kairos seni bir teklifle bulur. Ekip yeniden kurulur ama içlerinden biri Koro için çalışıyor. Şehir karartmaya gidiyor; KULE kapanacak.

### Perde III — Sıfır (9–12)
KULE’nin arkasında ORACLE-9 var: şehri korumak için tasarlanmış bir savunma AI’sı. Koro ile hesaplaşma ve son karar: hatırla, sil, devral.

### Karakterler

| İsim | Rol | İşlev |
|---|---|---|
| **KAIROS** | Fixer | Seni yönlendirir; geçmişini bilir; güvenilmez |
| **KORO** | Nemesis | Eski ekip arkadaşın; seni sattı; seni izler |
| **ECE** | Sosyal mühendis | Kapılar, insanlar, yalanlar; sadakat |
| **BARAN** | Donanım | Fiziksel erişim, kamera, USB; sadakat |
| **NAZ** | Gazeteci | İfşa, kamuoyu, final |
| **ORACLE-9** | Şehir AI’sı | Düşman mı, bekçi mi? Final seçimi |

### İpuçları (12)

`clue1` kamera katı · `clue2` LYRA’nin kodu · `clue3` Koro’nun SMB açığı · `clue4` sahte sertifika · `clue5` Kairos’nın parolası · `clue6` bellek yedeği · `clue7` ihanetin imzası · `clue8` karartma saati · `clue9` ORACLE’ın amacı · `clue10` Koro’nun yeri · `clue11` üç yol · `clue12` son seçim.

### Finaller (3)

1. **Hatırla** — belleğini geri al, KULE’yi ifşa et; şehir seni tanır, özgür değilsin.
2. **Sil** — kendini ve kanıtları sil; özgürsün ama kimsesizsin.
3. **Devral** — KULE’yi ele geçir; şehri korursun, insanlığını kaybedersin.

## 3. Bölüm tablosu

| # | Bölüm | İstihbarat sorusu | Doğru | Sonuç |
|---|---|---|---|---|
| 1 | Fotoğraf | Kamera hangi katta? | 2. kat | Isı +6, haber |
| 2 | Eski Ekip | LYRA’nin kodu? | 33 | LYRA katılır |
| 3 | Koro | Açık servis? | SMB | RIVET katılır, Koro tehdit |
| 4 | Kule | Sahte sertifika katmanı? | Kimlik | Isı +14 |
| 5 | Kairos | Parola? | Ayna | VERA katılır |
| 6 | Bellek | Yedek saati? | 03:33 | İpucu |
| 7 | İhanet | Kim sattı? | RIVET | RIVET ayrılır, Koro |
| 8 | Karartma | Saat? | 21:00 | Şehir olayı |
| 9 | ORACLE | Amacı? | Şehri korumak | İfşaat |
| 10 | Hesaplaşma | Koro nerede? | Liman | Koro |
| 11 | Son Gece | Kaç yol? | 3 | Final hazırlığı |
| 12 | Sıfırıncı Gece | Hangi yol? | — | 3 final |

## 4. Bölüm döngüsü (derinlik burada)

1. **İstihbarat** — “İSTİHBARAT TOPLA”: bölümün cevabını içeren metni açar, ipucu ekler.
2. **Yaklaşım** — `teknik` / `sosyal` / `fiziksel`. Her biri farklı ekip üyesini memnun eder, ısıyı değiştirir.
3. **Sınav** — 3 seçenekli soru. Doğru cevap istihbaratta **açıkça** yazar; dikkat etmeyen yanılır. Yanlış: ısı +8, tekrar deneme.
4. **Sonuç** — ısı, haber, ekip katılımı/ayrılığı, Koro mesajı, ipucu, sonraki bölüm.

Bu, “tara → shell → loot” tekrarını kırar: oyuncu **okur, seçer, hatırlar, bedel öder**.

## 5. Ekip ve sadakat

- LYRA (sosyal), RIVET (donanım), VERA (medya).
- Sadakat 0–100; yaklaşım seçimi +6 verir.
- RIVET, 7. bölümde ayrılır; finalde dönüp dönmemesi bayraklara bağlıdır.
- Ekip, finalde hangi sonun “açık” olduğunu etkiler (v5.1’de derinleşir).

## 6. Neden tekrar etmiyor?

- **Karar var:** yaklaşım + cevap + final.
- **Bilgi ödülü var:** istihbaratı okumak doğrudan başarı.
- **Sonuç kalıcı:** ısı, haber, ekip, Koro.
- **Merak var:** 12 ipucu, 3 ifşaat, isimli düşman.
- **Bağ var:** LYRA/RIVET/VERA; kaybetmek istemiyorsun.
- **Ritim var:** 12 bölüm, 72 saat baskısı; sonsuz grind yok.

## 7. Teknik

- `js/v5story.js`: `S.story` (phase, ep, intel, approach, clues, flags, crew, ending).
- Açılış: `#v5open` overlay; `?story=1` ile test/screenshot.
- Uygulama: **Sıfırıncı Gece** (✶) — 27. uygulama.
- Komutlar: `story`, `story intel`, `story approach <t>`, `story answer <1-3>`, `story crew`.
- Kayıt: v5 şeması içinde `story` alanı; v4 kayıtları `phase:'play'` ile açılır (açılış atlanır).
- Test: `test_v5.mjs` (açılış, bölüm 1–3, yanlış cevap, 3 final, ikon).

## 8. v5.1 için derinleştirme

- **Mahkeme:** yakalanınca avukat/kanıt/ceza.
- **Bölge savaşı:** ekip ile bölge ele geçirme.
- **Ekip görevleri:** LYRA/RIVET/VERA’a özel operasyonlar.
- **Şube:** 12 bölümün alternatif yolları (2. oynayış).
- **Ses:** Koro’nun sesli mesajları, dinamik müzik.

## 9. Kabul kriterleri

- Yeni oyuncu 20 saniyede açılışı görür ve ilk seçimi yapar.
- İlk bölüm 3 dakikada biter; oyuncu “sıradaki” der.
- Yanlış cevap ısıyı artırır, bölüm ilerlemez.
- 3 final ayrı ayrı test edilir.
- Ekip üyeleri bölüme göre katılır/ayrılır.
- `?shot` testleri açılıştan etkilenmez.
