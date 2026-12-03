# WYRM OS 2.0 — Ürün Planı

> Hedef: 1.6.0'daki oynanabilir çekirdeği **tam sürüme** taşımak.
> 2.0 = 3 perdelik hikâye, yaşayan dünya, savunma tarafı, kalıcı ilerleme, iki platformda yayın.

---

## 0. Mevcut durum (1.6.0) — başlangıç çizgisi

| Alan | Bugün |
|---|---|
| Platform | Android APK/AAB (130 KB), Windows Setup + ZIP |
| Hikâye | 11 görev, ORACLE finali, prestij |
| Dünya | 21 kurum sitesi, 21 ağ hedefi, 240 Wi-Fi |
| Sistem | 12 dal/33 beceri, 12 sınav, trace, IRC (5 NPC), rehber, başarımlar (8), ses |
| Test | 8 otomasyon botu + cihaz smoke |
| Yayın | Paket + mağaza görselleri hazır; hesap/IARC eksik |

**2.0'ın sorunu:** içerik ve sistem derinliği yeterli değil; oyuncu 3-4 saatte her şeyi görmüş oluyor. Hedef **15+ saat** ve **tekrar oynanabilirlik**.

---

## 1. Vizyon ve sütunlar

1. **Derin hikâye** — 3 perde, 24 görev, 3 farklı final.
2. **Yaşayan dünya** — rakip hacker, dinamik olaylar, kurumların tepkisi.
3. **Ustalık ve öğrenme** — saldırı + savunma müfredatı, "neden" açıklamaları.
4. **Kalıcı ilerleme** — prestij 2.0, kariyer, sezonluk sözleşmeler.
5. **İki platform, tek içerik** — Android + Windows, aynı kayıt şeması.

**Kapsam dışı (bilinçli):** gerçek ağ bağlantısı, gerçek exploit araçları, çevrimiçi çok oyunculu, reklam/analitik.

---

## 2. İçerik hedefleri

### 2.1 Hikâye — 3 perde, 24 görev

| Perde | Görev | Tema | Yeni sistem |
|---|---|---|---|
| I · Giriş (m01–m08) | 8 | kurye işleri, Coretek | temel araçlar, iz sürme |
| II · Düşüş (m09–m16) | 8 | rakip `razor`, kurumsal sızma | savunma, rakip yarışı |
| III · ORACLE (m17–m24) | 8 | devlet/ağ, final seçimi | ittifak savaşı, çoklu final |

- 3 final: **kanıt yayını** (saygınlık), **karanlık anlaşma** (para), **temiz çıkış** (prestij bonusu).
- Her perde sonunda sinematik terminal sekansı (ASCII).
- NPC hikâye yayları: her NPC için 3 sahne (güven 40/70/100).

### 2.2 Kurumlar — 21 → 30

Yeni 9: üniversite idari, sağlık randevu, kargo, telekom, enerji, su idaresi, spor kulübü, medya, yerel banka şubesi.
Her biri: giriş/IDOR/BOLA/SQLi/upload çeşitlerinden en az biri + 1 kanıt + wiki sayfası.

### 2.3 Wiki — 28 → 60 makale

Her araç, zafiyet ve savunma için: ne, nasıl, nasıl engellenir, gerçek dünya notu (kurgusal çerçevede).

---

## 3. Sistem 2.0

### 3.1 Savunma modu (yeni)

- Oyuncunun kendi PC'si saldırıya uğrar (zamanlanmış olaylar).
- Görev: `security` taraması, yama, IDS kuralı yazma, log inceleme.
- Yanlış yama → tekrar saldırı; doğru → itibar + indirim.
- Mavi takım görevleri (6 adet) beceri ağacının "Adli & Mavi Takım" dalını gerçekten kullanır.

### 3.2 Rakip hacker AI

- `razor` dünyada ilerler: sözleşme kapar, kurumları kapatır, izini gizler.
- Oyuncu ile **yarış**: aynı hedefe önce giren ödülü alır.
- Haftalık "rakip skoru" vitrini; düşükse hakaret mesajı, yüksekse saygı.

### 3.3 Ekonomi 2.0

- Sabit giderler: kira, ISP, elektrik (oyun içi gün).
- Donanım dayanıklılığı: ağır işlerde düşer, tamir/bakım gerekir.
- Karaborsa itibarı: çok satın alım → fiyat artışı, dolandırılma riski.
- Prestij 2.0: her kimlikte **modifier** seç (hardcore, ironman, düşük risk).

### 3.4 İz sürme 2.0

- Çok aşamalı: %100 → 30 sn kurtarma; kurtulamazsan **soruşturma** başlar (gizli kimlik, avukat, rüşvet seçenekleri).
- Sahte iz bırakma (`falseflag`), proxy zinciri kurma.
- Defansif karşılık: log temizleme iz bırakır, güvenlik artar.

### 3.5 Yetenek ağacı 2.0

- 12 → 18 dal, 33 → 60 düğüm.
- Capstone'lar (dal tamamlanınca özel yetenek).
- Respec (puan geri alma) ve sertifika sınavları (12 → 24).

### 3.6 Kalıcılık ve kayıt

- Kayıt şeması **v3** + otomatik göç (v2 → v3).
- Dışa/içe aktarma (dosya, tamamen çevrimdışı).
- Bulut yok; cihaz değişiminde dosya ile taşıma.

---

## 4. UX / erişilebilirlik

- **Görev günlüğü** uygulaması: aktif görev, katmanlar, ipuçları, geçmiş.
- **Harita**: 21+ hedef, bağlantılar, durum renkleri.
- Bildirim merkezi (toast geçmişi).
- Büyük yazı modu, renk körü paleti, tam klavye navigasyonu.
- **Tam EN yerelleştirme** (şu an anahtar bazlı, içerik TR ağırlıklı).
- İlk 10 dakika: 2.0 tutorial (update → mail → scan → report → skill).

---

## 5. Teknik plan

### 5.1 Yapı

- `prototype/js/*.js` modülerleşiyor: `core/`, `systems/`, `content/`, `ui/` (klasik script yükleme korunur, build gerekmez).
- İçerik ayrı veri dosyaları: `content/missions.js`, `content/sites.js`, `content/wiki.js`.
- `SAVE_VERSION = 3`, `migrateSave()` ve geri uyumluluk testi.

### 5.2 Test

- Mevcut botlar korunur: `alpha_bot`, `fuzz_bot`, `test_v12..v16`.
- Yeni: `test_defense`, `test_rival`, `test_economy`, `test_save_migration`.
- Her perde için "tam oynanış" botu (24 görev uçtan uca).
- Performans: düşük seviye Android'de 60 fps hedefi; bellek < 150 MB.

### 5.3 Platform

| Platform | 2.0 hedefi |
|---|---|
| Android | Play Store AAB, imzalı, içerik derecelendirmesi, ekran görüntüleri |
| Windows | Setup + **çalışan portable exe** (NSIS yapılandırması düzeltilecek) |
| Linux/macOS | Opsiyonel: Electron paketi (2.0 sonrası) |

---

## 6. Kilometre taşları

| Sürüm | Kapsam | Kabul kriteri |
|---|---|---|
| **1.7 — Derinlik** | Perde II ilk 3 görev, savunma prototipi, kayıt v3, görev günlüğü | Yeni görevler botsuz elle oynanır; göç testi geçer |
| **1.8 — Dünya** | Rakip AI, ekonomi, 27 kurum, dinamik olaylar | 10 saatlik oynanışta softlock yok |
| **1.9 — Ustalık** | Yetenek 2.0 (60 düğüm), 24 sınav, tam EN, a11y | Tüm içerik İngilizce oynanır |
| **2.0 RC** | 24 görev, 3 final, 30 kurum, denge, mağaza | Uçtan uca bot + 3 cihaz smoke; yayın paketi hazır |

---

## 7. Riskler ve azaltma

| Risk | Etki | Azaltma |
|---|---|---|
| Kapsam şişmesi | 2.0 gecikir | Perde başına içerik dondurma; "kapsam dışı" listesi |
| Kayıt göçü | Oyuncu ilerlemesi kaybı | v3 göç + otomatik yedek + test |
| Düşük cihaz performansı | Oynanamaz | 800×360 test görüntüleri, hafif DOM |
| Play politikası (hack teması) | Red | Tamamen kurgusal vurgu, gerçek araç yok, yaş 13+ |
| Windows portable | Dağıtım sorunu | ZIP fallback hazır; NSIS ayrı denenir |
| Test süresi | Hata kaçar | Her sürümde bot + cihaz smoke zorunlu |

---

## 8. Başarı ölçütleri (2.0)

- 24 görev uçtan uca hatasız; **softlock yok**.
- 0 konsol hatası; 30 dk kesintisiz oynanış.
- Android'de kurulum → masaüstü < 15 sn; 60 fps.
- Kayıt göçü %100 (v2 → v3).
- Tüm içerik TR + EN.
- Play Store'a yüklenebilir AAB + Windows Setup/ZIP.

---

## 9. İlk 10 iş (hemen başlanacak)

1. Kayıt şeması v3 + göç + dışa/içe aktarma.
2. Görev günlüğü uygulaması.
3. Perde II ilk 3 görev (m12–m14) içerik taslağı.
4. Savunma modu prototipi (tek olay: PC'ye sızma).
5. Rakip AI durum makinesi (sözleşme kapma).
6. Ekonomi: günlük gider + donanım dayanıklılığı.
7. 27. kurum: üniversite idari.
8. Harita uygulaması (hedef durumu).
9. Tam EN içerik taraması (görev/site metinleri).
10. Windows portable NSIS düzeltmesi.

---

## 10. Önerilen sıra

**1.7 → 1.8 → 1.9 → 2.0** sırasıyla ilerlemek; her sürümde Android + Windows paketlerini birlikte güncellemek ve test botlarını çalıştırmak.

> Not: Tüm içerik kurgusaldır; gerçek sistemlere bağlanılmaz, gerçek saldırı aracı çalıştırılmaz.
