# WYRM OS 4.0 — "Kırmızı Şehir" Yol Haritası

> 3.0 "Yaşayan Ağ" oyunu tek düzelikten çıkardı. 4.0'ın hedefi: **oyuncunun içinde yaşadığı, kendi kararlarıyla değişen bir şehir**.
> Bu dosya; vizyon, sistem tasarımları, veri modelleri, içerik hedefleri, teknik mimari, test matrisi ve sürüm planını tek yerde toplar.

---

## 0. Özet

| | 3.0 | 4.0 |
|---|---|---|
| Dünya | Statik hedefler + rakip WYRM'ler | **6 bölge, 40 şirket, 120 NPC, 7/24 simülasyon** |
| NPC | 3 rakip + 5 IRC | **10 rakip, hafızalı, hedefli, fraksiyonlu** |
| Üs | Tek hideout katmanı | **ızgara tabanlı üs, elektrik/soğutma/güvenlik, taktik baskın** |
| Ekonomi | Banka + günlük gider | **arz-talep, borsa, müzayede, soygun, kiralık ekip** |
| Tarayıcı | 24 site + arama | **40 site, onion ağı, forumlar, pazar, canlı haber** |
| Otomasyon | Basit script yok | **WYRM Script 2.0 + script pazarı + 0-day araştırması** |
| Hikâye | 23 görev, 3 final | **40 görev, 5 perde, 5 final, NPC yayları** |
| Sezon | Prestij | **8 haftalık sezon, dünya tohumu, mutator, NG+** |

---

## 1. Vizyon ve ilkeler

**Vizyon:** Oyuncu bir terminal kullanmıyor; **bir şehirde yaşayan bir hacker** oluyor. Şehir uyur, çalışır, hacklenir, yamalanır, haber üretir. Oyuncunun her işi dalga yaratır.

**İlkeler**

1. **Tamamen çevrimdışı** — sunucu yok, telemetri yok; "canlılık" yerel simülasyondan gelir.
2. **Elle yazma** — kopyala-yapıştır yok; komut ustalığı ödüllendirilir.
3. **Öğretme** — her saldırının savunması da görünür.
4. **Kalıcı sonuç** — hacklenen şirket yamalanır, haber olur, hisse düşer.
5. **Sürpriz** — her sezon yeni dünya tohumu; aynı oyun iki kez aynı olmaz.
6. **Erişilebilirlik** — klavye, ekran okuyucu, renk körü paleti, yazı ölçeği.

---

## 2. Yeni sütunlar

| # | Sütun | Tek cümle |
|---|---|---|
| A | **Canlı Şehir** | 6 bölge, 40 şirket, 120 NPC; her gün değişen dünya |
| B | **NPC Ekosistemi 2.0** | Rakipler hedefli, hafızalı, fraksiyonlu; ittifak/ihanet |
| C | **Üs 2.0** | Izgara hideout, kaynak yönetimi, taktiksel baskın |
| D | **Ekonomi 3.0** | Arz-talep, borsa, müzayede, soygun, kiralık ekip |
| E | **Karanlık Ağ 2.0** | Onion siteler, forumlar, pazar, canlı haber |
| F | **Programlama & 0-day** | WYRM Script, fuzzing, exploit zanaatı, script pazarı |
| G | **Anlatı 2.0** | 5 perde, 40 görev, 5 final, NPC yayları |
| H | **Sezon & Roguelite** | 8 haftalık sezon, tohum, mutator, NG+ |
| I | **Erişilebilirlik & Dil** | Tam TR/EN, yazı ölçeği, ekran okuyucu |
| J | **Teknik & Test** | Save v5, sim tick bütçesi, bot matrisi, mod paketleri |

---

## 3. A — Canlı Şehir

### 3.1 Yapı

- **6 bölge:** Merkez, Liman, Sanayi, Üniversite, Banliyö, Eski Şehir.
- **40 şirket:** her biri sektör (lojistik, finans, sağlık, kamu, teknoloji, enerji), büyüklük, güvenlik seviyesi, açık zafiyet sayısı.
- **120 NPC:** çalışan, yönetici, gazeteci, polis, hacker; **program** (mesai), **e-posta**, **sosyal medya**, **plaka**, **rutin**.
- **7/24 tick:** 60 saniyede bir dünya adımı (gerçek zamanlı; oyun içi saat hızlandırılabilir).

### 3.2 Veri modeli (S.city)

```
district: { id, name, heat, power, cameras, patrols }
company:  { id, name, sector, district, security, patchLevel,
            stock, reputation, breachLog[], employees[] }
npc:      { id, name, role, company, schedule[], interests[],
            email, phone, trust, memory[], alive }
event:    { at, type, company, severity, news, effects[] }
```

### 3.3 Dünya olayları

- Şirket yamalanır → zafiyet kapanır, oyuncu yeni yol arar.
- Saldırı haberi → hisse düşer, güvenlik artar, polis ısısı yükselir.
- Çalışan işten çıkarılır → yeni NPC, yeni zafiyet.
- Elektrik kesintisi → CCTV kapanır (fırsat), ama alarm riski.
- Sezon olayı: **"Kırmızı Çağ" karartması** — 24 saatliğine tüm şehir.

### 3.4 UI

- **Şehir Haritası** (yeni uygulama): bölge kutuları, şirket ikonları, ısı renkleri, olay akışı.
- Tıklayınca şirket kartı: sektör, güvenlik, zafiyetler, çalışanlar, haberler.

### 3.5 Kabul kriteri

- 10 dakikalık oyunda en az 3 farklı dünya olayı görülür.
- Bir şirket hacklendiğinde ertesi gün güvenliği artmış olur.

---

## 4. B — NPC Ekosistemi 2.0

### 4.1 Rakip kişiliği

Her rakip NPC için:

```
{ id, name, faction, skill, aggression, caution, greed,
  goal, resources, baseIp, memory[], relations{}, schedule[] }
```

- **Hedef:** para, itibar, intikam, ideoloji.
- **Hafıza:** oyuncuya yaptığı iyilik/kötülük kaydı; 20 olay tutulur.
- **İlişki:** -100…+100; ittifak, ticaret, savaş.
- **Fraksiyon:** 4 grup (şirket, devlet, aktivist, suç).

### 4.2 Davranış

- Her NPC kendi işini alır, şirket hackler, para kazanır, yükseltir.
- Oyuncuya karşı: iş teklifi, tehdit, ihanet, yardım.
- Oyuncu üssünü hacklerse **intikam** planlar.
- Oyuncu ittifak kurarsa **ortak iş** açar.

### 4.3 UI

- **WYRMs 2.0:** kart + ilişki çubuğu + hafıza zaman çizelgesi + "ittifak/tehdit" seçenekleri.
- **Haber şeridi:** NPC olayları.

### 4.4 Kabul kriteri

- Aynı NPC 3 farklı etkileşimden sonra farklı davranır (hafıza kanıtı).
- Oyuncu 2 ittifak + 1 düşman ile oynayabilir.

---

## 5. C — Üs 2.0

### 5.1 Izgara hideout

- 6×4 ızgara; odalar: sunucu, soğutma, güç, güvenlik, atölye, yatakhane.
- Her oda seviyeli; **güç** ve **soğutma** tüketir.
- **Enerji bütçesi:** aşılırsa sunucular kapanır, mining durur.

### 5.2 Baskın simülasyonu

- Asenkron saldırı: saldırganın gücü vs. savunma (duvar, IDS, honeypot, kamera).
- Oyuncu savunmayı **taktiksel** yönetir: `defense scan`, `defense patch`, `defense trap`.
- Sonuç: dosya/para kaybı, itibar, hasar.

### 5.3 UI

- **Hideout** uygulaması: ızgara, oda yükseltme, enerji/soğutma barları, savunma önizlemesi.
- Baskın sırasında mini harita (oda oda).

### 5.4 Kabul kriteri

- Enerji aşımı mining'i durdurur.
- 3 farklı savunma kombini farklı sonuç verir.

---

## 6. D — Ekonomi 3.0

### 6.1 Piyasa

- Her şirketin **hissesi**; hack/ifşa → düşer, yama → yükselir.
- Oyuncu hisse alıp satabilir (kara para aklama riski).
- **Arz-talep:** araç fiyatları oyuncu alımına tepki verir.

### 6.2 Müzayede

- Nadir araç/exploit paketleri; NPC'ler teklif verir.
- Oyuncu satışa çıkarabilir; komisyon.

### 6.3 Soygun (heist)

- 5 aşamalı kurgusal banka soygunu: keşif → kimlik → içeride ajan → kasa → kaçış.
- Her aşama farklı sistem (SMB, kamera, sosyal mühendislik, zamanlama).
- Başarısızlık: alarm, polis, itibar.

### 6.4 Kiralık ekip

- NPC freelancer: otomatik iş yapar, pay alır, sadakat düşebilir.

### 6.5 Kabul kriteri

- Hisse fiyatı bir hack sonrası %5+ düşer.
- Soygun 5 aşamada tamamlanabilir; bir aşama atlanamaz.

---

## 7. E — Karanlık Ağ 2.0

### 7.1 Onion ağı

- `.onion` benzeri adresler; yalnızca VPN/Tor açıkken erişilir.
- Siteler: pazar, forum, kiralık sunucu, sözleşme borsası, ifşa platformu.

### 7.2 Forumlar

- NPC konuları, oyuncu konu açabilir, yorum yazabilir.
- İtibar, dolandırıcılık, ittifak davetleri.

### 7.3 Pazar

- Escrow (emanet) sistemi; alıcı/satıcı itibarı; dolandırılma riski.
- Ürünler: exploit, wordlist, kimlik, proxy, 0-day.

### 7.4 Canlı haber

- Dünya olaylarından üretilen manşetler; oyuncunun adı geçebilir.

### 7.5 Kabul kriteri

- VPN kapalıyken onion site "bağlantı yok" verir.
- Forumda açılan konuya NPC yanıt verir.

---

## 8. F — Programlama & 0-day

### 8.1 WYRM Script 2.0

- Mini dil: değişken, koşul, döngü, fonksiyon.
- API: `scan(ip)`, `ssh(ip,user,pass)`, `exfil(path)`, `sleep(ms)`, `log(x)`.
- Editörde yaz, kaydet, çalıştır; çıktı terminalde.
- **Risk:** script hızlı ama tespit olasılığı yüksek.

### 8.2 0-day araştırması

- Aşamalar: hedef seç → fuzz → crash → analiz → exploit → silahlandır.
- Fuzzing mini oyunu (desen/seed).
- Başarı: yeni exploit envanterde; başarısızlık: gürültü/ısı.

### 8.3 Script pazarı

- Yazdığın scripti sat; NPC alır; kötü script itibar kaybettirir.

### 8.4 Mod paketleri

- JSON içerik paketleri: görev, site, NPC, araç.
- Oyun içi **Mod Yükleyici**; doğrulama + sürüm kontrolü.

### 8.5 Kabul kriteri

- 10 satırlık script bir taramayı otomatikleştirir.
- 0-day 6 aşamada üretilir.

---

## 9. G — Anlatı 2.0

### 9.1 Yapı

| Perde | Görev | Tema |
|---|---|---|
| I | 1–8 | Giriş, şehir, ilk fraksiyon |
| II | 9–16 | Düşüş, ihanet, rakip yükselişi |
| III | 17–24 | Devlet, ORACLE, ilk final adayı |
| IV | 25–32 | Fraksiyon savaşı, şehir karartması |
| V | 33–40 | Son seçim, 5 final |

### 9.2 Final çeşitleri

1. **Yayınla** (saygınlık)
2. **Sat** (para)
3. **Temiz çıkış** (prestij)
4. **Fraksiyona katıl** (güç)
5. **Şehri kurtar** (kahramanlık)

### 9.3 NPC yayları

- 6 NPC × 3 sahne; güven eşiklerinde açılır.
- İhanet/vefa seçimleri finali etkiler.

### 9.4 Kabul kriteri

- İki oyuncu farklı finalle bitirebilir (5 final testi).
- En az 3 NPC yayı tamamlanabilir.

---

## 10. H — Sezon & Roguelite

- **8 haftalık sezon:** yeni şehir tohumu, yeni şirket/NPC dağılımı.
- **Mutator'lar:** hardcore, ironman, düşük ısı, yüksek fiyat, hızlı polis.
- **NG+:** prestij sonrası eski dünyanın "hayaleti" ile karşılaşma.
- **Liderlik:** yerel skor tablosu (para, itibar, hacklenen WYRM, final).
- **Günlük meydan okuma:** tek görev, sabit tohum, tek deneme.

### Kabul kriteri

- Sezon sonunda skor tablosu üretilir.
- NG+ eski kayıttan hayalet NPC üretir.

---

## 11. I — Erişilebilirlik & Dil

- Tam **TR/EN** (tüm yeni içerik).
- Yazı ölçeği (%80–%160), yüksek kontrast, renk körü paleti.
- Klavye ile tüm uygulamalar; ekran okuyucu etiketleri.
- `prefers-reduced-motion` tüm animasyonları kapatır.
- Ses: arayüz, alarm, ortam; ayrı ayrı kapatılabilir.

---

## 12. J — Teknik mimari

### 12.1 Modüller

```
core/        save, i18n, window manager, events
sim/         city, npc, economy, seasons
systems/     missions, skills, trace, defense, bank, server, empire
content/     missions/*.json, sites/*.json, wiki/*.json
ui/          apps, components
tools/       bots, screenshot, balance sim
```

### 12.2 Save v5

- `S = { schema:5, meta, player, city, npcs, economy, hideout, story, season }`.
- v4→v5 göç; geri yükleme testi.
- Deterministik tohum (`seed`) kayıtta.

### 12.3 Sim tick bütçesi

- 60 sn'de bir dünya tick'i; **< 8 ms** CPU.
- UI 60 fps; heap < 20 MB; açılış < 2 sn.
- Tick'ler `requestIdleCallback` benzeri bölünür.

### 12.4 Test matrisi

| Bot | Kapsam |
|---|---|
| `alpha_bot` | 40 görev uçtan uca |
| `city_bot` | 24 saat simülasyon, olay üretimi |
| `npc_bot` | hafıza/ilişki/ittifak |
| `econ_bot` | fiyat/hisse/soygun |
| `script_bot` | DSL çalıştırma/sandbox |
| `fuzz_bot` | rastgele komut |
| `perf_bot` | tick süresi/heap/fps |
| `save_bot` | v4→v5 göç |

### 12.5 Performans bütçesi

- APK < 350 KB (içerik JSON dahil).
- Windows paket < 75 MB.
- İlk açılış < 2 sn (boot animasyonu hariç).

---

## 13. İçerik hedefleri

| İçerik | 3.0 | 4.0 |
|---|---|---|
| Görev | 23 | **40** |
| Final | 3 | **5** |
| Kurum sitesi | 24 | **40** |
| Wiki | 28 | **100** |
| Beceri düğümü | 33 | **60** |
| Sınav | 24 | **36** |
| NPC | 5+3 | **10 rakip + 120 şehir** |
| Bölge | 0 | **6** |
| Script örneği | 0 | **20** |
| Exploit | 0 | **12** |

---

## 14. Yol haritası

| Sürüm | Kapsam | Kabul |
|---|---|---|
| **4.0-alpha1** | Save v5 + şehir iskeleti (6 bölge, 10 şirket, 20 NPC) + harita | tick < 8 ms, kayıt göçü |
| **4.0-alpha2** | NPC ekosistemi 2.0 (hafıza/ilişki/fraksiyon) | 3 etkileşim testi |
| **4.0-alpha3** | Üs 2.0 (ızgara, enerji, baskın) | enerji aşımı testi |
| **4.0-beta1** | Ekonomi 3.0 (hisse, müzayede, soygun) | hisse tepkisi |
| **4.0-beta2** | Karanlık ağ + forum + pazar | onion/VPN testi |
| **4.0-rc1** | WYRM Script + 0-day + mod yükleyici | script/0-day testi |
| **4.0** | 40 görev, 5 final, 100 wiki, denge | tüm botlar |

### Efor (S/M/L/XL)

| Paket | Efor |
|---|---|
| Save v5 + şehir iskeleti | M |
| NPC 2.0 | L |
| Üs 2.0 | L |
| Ekonomi 3.0 | L |
| Karanlık ağ | M |
| Script + 0-day | XL |
| 40 görev + 5 final | XL |
| Sezon/NG+ | M |
| Erişilebilirlik | S |

---

## 15. Riskler

| Risk | Etki | Azaltma |
|---|---|---|
| Simülasyon şişmesi | Performans | Tick bütçesi + ölçüm botu |
| İçerik patlaması | Gecikme | JSON içerik + modüler yazım |
| Save göçü | Veri kaybı | v5 göç + yedek + test |
| Denge | Oynanış | `balance_sim` botu |
| Kapsam | Bitmeme | Sürüm başına içerik dondurma |

---

## 16. Ölçüm

- Oturumda **farklı fiil** sayısı.
- Dünya olayı/oturum.
- NPC etkileşim sayısı.
- Elle yazılan karakter.
- Final çeşitliliği.
- Tick süresi, heap, fps.

---

## 17. Sürpriz özellikler (10)

1. **Ölü Adam Anahtarı:** yakalanırsan kanıt otomatik yayınlanır — itibar patlar, polis ısısı artar.
2. **Ayna Dünyası (NG+):** önceki kayıttan "hayalet" bir rakip; senin eski taktiklerini kullanır.
3. **Kırmızı Çağ karartması:** sezon finalinde 24 saatlik şehir olayı; tüm kurallar değişir.
4. **NPC hafızası:** ihanetini yıllar sonra hatırlayan rakip.
5. **Sahte kimlik:** gündüz kapıcı, gece hacker; mesai takibi.
6. **Kurye intercept:** teslimatı yolda kesme mini oyunu.
7. **Mahkeme:** yakalanınca avukat/kanıt/ceza sistemi.
8. **Borsa balonu:** oyuncu manipüle ederse çöküş.
9. **Script pazarı:** yazdığın otomasyonu NPC'lere sat.
10. **Mod yükleyici:** oyuncu kendi görev/sitesini JSON ile ekler.

---

## 18. İlk 20 iş

1. Save v5 şeması + göç.
2. `city` modülü + 6 bölge.
3. 10 şirket + zafiyet modeli.
4. 20 NPC + program.
5. Şehir haritası uygulaması.
6. Günlük tick + olay üretimi.
7. Haber akışı.
8. NPC hafıza/ilişki.
9. Fraksiyonlar.
10. Hideout ızgara.
11. Enerji/soğutma.
12. Baskın simülasyonu.
13. Hisse fiyatı.
14. Müzayede.
15. Soygun 5 aşama.
16. Onion/VPN.
17. Forum + pazar.
18. WYRM Script editör.
19. 0-day araştırma.
20. Mod yükleyici + doğrulama.

---

## 19. Kapanış

4.0, oyunu "görev listesi" olmaktan çıkarıp **içinde yaşanan bir şehir** haline getirir. Oyuncu artık sadece hacklemez; şehri şekillendirir, düşman edinir, ekonomi kurar ve hikâyeyi kendi seçimiyle bitirir.

> Tüm içerik kurgusaldır; gerçek sistemlere bağlanılmaz, gerçek araç çalıştırılmaz.
