# WYRM OS — v1.1 Kararlar ve Eklemeler

> Bu dosya, `HackerOS-Yol-Haritasi.md` üzerine **kesinleşen kararları** ve **yeni önerileri** ekler.
> Ana plan geçerlidir; çelişki varsa bu dosya önceliklidir.

---

## 1. Kesinleşen kararlar

| Konu | Karar |
|---|---|
| Platform | **Android** (öncelik). Geliştirme/önizleme için Windows tarayıcı. |
| İşletim sistemi adı | **WYRM OS** · sürüm `2.4 "Kırmızı Çağ"` · hostname `wyrm` |
| Araçlar | Seviye atladıkça **açılır**; kazanılan araç **kalıcıdır** (silinmez) |
| Seviye | Yakalanınca **düşer**; saygınlık azalır; yüksek seviye görevleri kapanır |
| En yüksek saygınlık | **Hayali FBI "En Çok Arananlar" listesi** — yüzsüz poster + altında nickname |
| Liste | Oyuncu listeye girene kadar listede **hayali nickler ve yüzsüz posterler** var |

---

## 2. Seviye, Saygınlık, Araç İlişkisi

- **Seviye (1–50):** görev erişimi + donanım slotu + sunucu kademesi açar.
- **Saygınlık (Rep):** sıralama puanı; seviyeden bağımsız bir "itibar" eğrisi.
- **Araçlar:** seviye ile açılır, **kalıcıdır**. Yakalanınca araç kaybedilmez; yalnızca seviye üstü görevler kilitlenir (araç kullanılabilir kalır).
- **Yakalanma cezası:** seviye −2 (min 1), saygınlık −250…−800 (işin büyüklüğüne göre), donanım kademesi −1, ısı sıfırlanır, 2 görev bekleme.
- **Seviye atlama:** görev tamamlama + başarım + el kitabı quizleri.

| Seviye | Açılan | Örnek |
|---|---|---|
| 1 | 6 araç, 2 görev | PortScope, DNSTrace |
| 5 | 12 araç, Wi-Fi | AirSniff, BeaconMap |
| 10 | 20 araç, Tor posta | HashForge, RequestLab |
| 18 | 30 araç, sunucu kademesi 2 | ShellLink, PrivCheck |
| 28 | 40 araç, karanlık ağ | StegoHide, OnionRoute |
| 40 | 48 araç, uydu ağı | CertCheck, Timeline |
| 50 | 50 araç, **FBI listesi eşiği** | tümü |

---

## 3. FBI "En Çok Arananlar" Sistemi (final hedef)

- Liste 10 kişiliktir. Her kart: **yüzsüz silüet poster**, altında nickname, bounty, "son görülen", suçlama.
- Oyuncu listeye **saygınlık + medya görünürlüğü** eşiğini geçince girer (ör. Rep ≥ 60.000).
- Listeye girmek:
  - Yeni görev hattı açar ("hayalet sözleşmeler").
  - Baskın riskini artırır (ısı eşiği düşer).
  - Duvar kâğıdı 6. kademeye ("LEGEND") yaklaşır.
- **#1 olmak:** listeye girip tüm hayalet sözleşmeleri tamamlamak + ORACLE'ı geçmek.
- Yakalanınca listeden düşersin; bounty sıfırlanır, iz kalır (yeniden girmek daha zor).

---

## 4. Ek Öneriler (senin listene eklediklerim)

1. **MO (iz profili):** her görevde kullandığın araç kombinasyonu bir "imza" oluşturur. Aynı imzayı tekrarlarsan FBI seni daha hızlı tanır → ısı artışı. Araç çeşitliliği ödüllendirilir.
2. **Haber sitesi:** büyük işlerden sonra oyun içi tarayıcıda "kimliği belirsiz hacker" haberi çıkar; saygınlık +, ısı +.
3. **Sıfır gün piyasası:** tarihe göre tohumlanmış, 24 saatliğine görünen nadir araç (offline).
4. **IRC ve müttefikler:** NPC hackerlar; biri sana arka kapı açar, biri yüksek ısıda ihanet eder.
5. **Sunucu odası:** rack kurma mini oyunu; yanlış kurulum ısınma/kesinti yapar.
6. **Rastgele olaylar:** ISP kesintisi, baskın korkusu, ele geçirilmiş ağ.
7. **Yeni kimlik (prestij):** yakalanınca sıfırdan profil; bazı kozmetikler kalır.
8. **Günlük sözleşmeler:** tarih tohumlu, çevrimdışı.
9. **Başarımlar:** "İzsiz", "Tek portla", "Sıfır ısı", "MO'suz".
10. **Terminal geçmişi dışa aktarma:** PNG/metin olarak paylaşılabilir çıktı.
11. **Müzik katmanları:** ısı yükseldikçe gerilim artar (aynı parçanın katmanları).
12. **Red Room finali:** ORACLE ile son karşılaşma; seçim: itibarı bırak ya da kimliği.

---

## 5. v1 Kapsamı (Android)

- 20 araç, 10 görev, 12 el kitabı bölümü, 8 yükseltme, 10 kişilik FBI listesi.
- Boot → login → masaüstü → terminal → posta → görev → ödeme → seviye.
- Tek dil: TR (EN altyapısı hazır, metin dosyaları ayrık).
- APK: Capacitor; internet izni yok.

---

## 6. İlk Teslim (P0)

1. Boot animasyonu (atlanabilir).
2. İlk açılışta nickname + şifre oluşturma; sonraki açılışlarda giriş.
3. Masaüstü: ASCII ejderha duvar kâğıdı (kademe 1), üst bar, simgeler.
4. Terminal penceresi: `help, ls, cat, whoami, date, clear, portscope, mail`.
5. Tor posta penceresi: 1 görev briefing'i.
6. Sıralama penceresi: 10 yüzsüz poster.
7. Kayıt: localStorage (şema sürümlü).
