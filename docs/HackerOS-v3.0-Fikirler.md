# WYRM OS 3.0 — "Yaşayan Ağ" fikir dosyası

> Amaç: oyunu "tara → exploit → rapor" döngüsünden çıkarmak; oyuncunun **elle yazdığı**, **keşfettiği** ve **kendi dünyasını kurduğu** bir sürüme geçmek.

---

## 1. Teşhis: neden tek düze hissettiriyor?

Bugünkü oyunun (1.0.3) yapısal tekrarları:

| Sorun | Neden |
|---|---|
| Aynı fiil zinciri | Her görev tarama → erişim → kanıt → rapor |
| Statik hedefler | 24 site ve 13 host hep aynı; dünya değişmiyor |
| Hazır komutlar | Rehber kartı komutu önceden yazıyor, oyuncu kopyalıyor |
| Tek yönlü etkileşim | Siteler okunuyor, oyuncu yazmıyor; formlar tek tık |
| Rakip yok | `razor` sadece sayı; oyuncunun dünyasına dokunmuyor |
| Kalıcı sonuç yok | Hack'ler dünyada iz bırakmıyor; kurumlar tepki vermiyor |
| Tek oyun tarzı | Gizlilik/saldırganlık seçimi ödüllendirilmiyor |

**Hedef metrik:** oturum başına **farklı fiil sayısı** ve **elle yazılan karakter sayısı** artacak; görev başına **en az 2 farklı çözüm yolu** olacak.

---

## 2. Vizyon: "Yaşayan Ağ"

Oyuncu artık tek başına bir terminal değil; **içinde başka hackerların, şirketlerin ve kurumların yaşadığı bir ağın** parçası. Ağ her gün değişir; oyuncunun yaptıkları görünür sonuç üretir.

Beş sütun:

1. **Rakip WYRM'ler** — başka hackerların işletim sistemleri; bağlan, hackle, ittifak kur, ihanete uğra.
2. **Tarayıcı 3.0** — elle yazılan adresler, sekmeler, kaynak görüntüleme, karanlık ağ, formlar.
3. **Elle yazma** — kopyala-yapıştır yok; komut ustalığı, not defteri, hız/doğruluk.
4. **Yaşayan dünya** — NPC programları, haberler, polis ısısı, fraksiyonlar, sezonlar.
5. **Üs ve savunma** — kendi sunucun, servislerin, tuzakların, asenkron baskınlar.

---

## 3. Sütun A — Rakip WYRM'ler (en büyük yenilik)

Her NPC hackerın kendi **WYRM örneği** olur: IP, portlar, dosya sistemi, savunma, kişilik, ittifak durumu.

### Mekanikler

- **Bağlanma**: `wyrm connect <ip>` → karşı tarafın masaüstüne (kısıtlı) girersin; kendi dosyalarını görürsün.
- **Hackleme**: rakibin WYRM'inde zafiyetler olur (eski servis, zayıf parola, açık port). Başarılı olursan:
  - araçlarını çalarsın (`~/tools`),
  - coin cüzdanını alırsın (kasadaysa dokunamazsın),
  - arkasında **backdoor** bırakırsın (sonra tekrar giriş).
- **İttifak**: IRC'den anlaş; ortak görev, bilgi paylaşımı, savunma desteği.
- **İhanet**: ittifakı boz, sırtından vur; itibar ve düşmanlık.
- **Karşı saldırı**: seni hacklediklerinde dosya/para kaybedersin; savunma kurmalısın.
- **Rakip evrimi**: her NPC zamanla yükseltir, yeni zafiyet kapatır, intikam alır.
- **Ghost PvP**: çevrimdışıyken kaydedilmiş "hayalet" saldırılar üssüne gelir; savunma kurulumun belirler.

### Neden farklı hissettirir?

- Her hedef **kişilikli**; aynı taktik her zaman işlemez.
- Oyuncu **av** olduğu anlar olur — gerilim.
- Kazanç sadece para değil: **araç, itibar, bilgi, düşman**.

### Uygulama (mevcut mimariye)

- `NET`'e `wyrm:<npc>` düğümleri; her NPC için `S.wyrms[id]` durumu.
- NPC WYRM'i, mevcut terminal oturumunu kısıtlı bir "misafir" moduna bağlar.
- Basit NPC AI: hedef seç → saldır → savunma yükselt.

---

## 4. Sütun B — Tarayıcı 3.0

Bugünkü tarayıcı: adres kutusu + statik HTML + tek tık form. 3.0 hedefi: **gerçek bir tarayıcı hissi**.

### Özellikler

- **Elle adres yazma**: geçmiş yok; sadece ziyaret ettiğin adresler önerilir. Yazım hatası → 404.
- **Arama motoru** (`search.wyrm`): sonuçlar dünyadaki sitelerden; reklam/SEO saçmalığı.
- **Sekmeler**: 3-4 sekme, aralarında geçiş; oturum çerezleri.
- **Kaynak görüntüle** (`view-source:`): HTML içinde gizli yorumlar, API anahtarları, `robots.txt`.
- **Geliştirici araçları (lite)**: ağ sekmesi, başlıklar, çerezler.
- **Formları elle doldurma**: kullanıcı adı/şifre **yazılır**; otomatik doldurma yok. CAPTCHA benzeri "insan doğrulama" mini oyunları.
- **İndirme/yükleme**: indirilen dosya `~/Downloads`'a; upload formu ile shell.
- **Karanlık ağ**: `.onion` benzeri adresler; forumlar, pazar, kiralık sunucu, sözleşme borsası.
- **Forumlar**: NPC'lerin açtığı konular, oyuncunun **konu açması**, mesaj yazması; itibar.
- **Site durumu dünyaya bağlı**: hacklenen kurum sitesi çöker, "bakımda" olur, haber çıkar.
- **Phishing kurucu**: sahte giriş sayfası tasarla, hedefe gönder, toplanan kimlikleri gör.
- **Deface**: hacklediğin sitenin ana sayfasını değiştir; itibar/ısı.

### Neden farklı?

- Bilgi **aramak** zorunda kalırsın; her şey hazır gelmez.
- Her eylem **yazma** gerektirir; kopyala-yapıştır işe yaramaz.
- Siteler **yaşar**: dün çalışan yol bugün kapanmış olabilir.

---

## 5. Sütun C — Elle yazma / kopyala-yapıştır yok

### "Manuel mod" (varsayılan olabilir)

- Rehber kartı **komutu yazmaz**, sadece **ipucu** verir ("portları çıkar", "hash'i kır").
- Komutlar **elle** yazılır; terminalde **yapıştırma engellenir** (hardcore).
- IP ve kimlik bilgileri **not defterinden elle** yazılır.
- **Komut ustalığı**: bir komutu N kez doğru yazınca otomatik tamamlama açılır (kas hafızası).
- **Yazım doğruluğu**: yanlış komut → gerçek hata mesajı + `man` önerisi; ceza yok ama zaman kaybı.
- **Not defteri uygulaması**: oyuncu bulduğu IP/parolayı kendi not eder; otomatik kayıt yok.
- **Terminal geçmişi** kısıtlı (ok tuşu son 5).
- **Yazma görevleri**: log kopyalama, config düzenleme, exploit parametreleri girme.

### Ödül

- Ustalık arttıkça **hız** ve **otomatik tamamlama** açılır; oyuncu öğrendiğini hisseder.
- "Kopyala-yapıştır" oyuncusu cezalandırılmaz ama **verimli de olmaz**.

---

## 6. Sütun D — Yaşayan dünya

- **Prosedürel şehir**: 6 bölge, 40 şirket, 120 NPC; her NPC'nin programı, e-postası, sosyal medyası.
- **NPC programları**: mesai saatleri; CCTV, akıllı cihazlar, araç plakaları (Grey Hack'ten ilham).
- **Haber akışı**: hacklenen olaylar manşet olur; polis ısısı artar.
- **Fraksiyonlar**: 4 grup (şirket, devlet, aktivist, suç); görevler ve itibar.
- **Dünya tick'i**: her gün fiyatlar, zafiyetler, sözleşmeler değişir.
- **Sezonlar**: 8 haftada bir yeni şehir tohumu; liderlik tablosu; kozmetik.

---

## 7. Sütun E — Üs kurma ve savunma

- Kendi sunucun: rack, soğutma, PSU, disk.
- Servisler: mail relay, coin madenciliği, botnet, yedek.
- Savunma: IDS, honeypot, tar pit, yanlış iz.
- **Asenkron baskın**: çevrimdışıyken saldırı; savunma kurulumun sonucu belirler.
- Hasar: dosya/para kaybı, itibar; tamir maliyeti.

---

## 8. Sütun F — Zanaat ve programlama

- **Exploit zanaatı**: modüller (giriş vektörü + payload + obfuscator) birleştir; başarı oranı hedefe göre.
- **Laboratuvar**: kendi test makinesinde dene; başarısız deneme iz bırakır.
- **WYRM Script**: oyun içi mini dil (JS benzeri) — `scan()`, `ssh()`, `exfil()`; editörde yaz, sunucuda çalıştır.
- **Otomasyon riski**: script hızlı ama tespit edilme olasılığı yüksek.
- **Script paylaşımı**: forumda sat/ver; itibar.

---

## 9. Sütun G — Sözleşme 2.0

- **Pazarlık**: ödeme, süre, risk; müşteri hafızası.
- **Yaklaşım seçimi**: sessiz / hızlı / yıkıcı; her biri farklı sonuç.
- **Çoklu müşteri çatışması**: iki müşteri aynı hedefi ister; seçim.
- **İhanet**: kanıtı sat, müşteriyi sat; sonuçlar.
- **Teklif borsası**: NPC'ler iş ilanı açar; oyuncu teklif verir.

---

## 10. Sütun H — Sezon / roguelite

- Yeni kimlik + **modifier** (hardcore, ironman, düşük ısı).
- Ölüm/iflas → sezon sıfırlanır, kariyer puanı kalır.
- Liderlik: para, itibar, hacklenen WYRM sayısı.

---

## 11. 30 somut fikir (hızlı liste)

1. Rakip WYRM'e bağlanıp masaüstünü görme.
2. Rakibin aracını çalma.
3. Rakibe backdoor bırakma.
4. Rakiple ittifak/ihanet.
5. Çevrimdışı ghost baskınları.
6. Kendi üssünü kurma.
7. Honeypot/tar pit.
8. Tarayıcıda sekme ve geçmiş.
9. `view-source` ile gizli anahtar bulma.
10. Arama motoru.
11. Karanlık ağ pazarı.
12. Forumda konu açma.
13. Phishing sayfası kurma.
14. Site deface.
15. CAPTCHA mini oyunu.
16. Formları elle doldurma.
17. Manuel mod (komut önermez).
18. Yapıştırma engeli.
19. Komut ustalığı/otomatik tamamlama.
20. Not defteri.
21. NPC program takibi.
22. CCTV ve akıllı cihaz.
23. Haber akışı ve polis ısısı.
24. Fraksiyon itibarı.
25. Sözleşme pazarlığı.
26. Exploit zanaatı.
27. WYRM Script otomasyonu.
28. Script pazarı.
29. Sezonluk şehir.
30. Liderlik tablosu.

---

## 12. Yol haritası

| Sürüm | Kapsam | Süre (iş paketi) |
|---|---|---|
| **3.0 MVP** | Tarayıcı 3.0 (sekme, kaynak, form, arama) + manuel mod + 3 rakip WYRM + üs lite + sözleşme modifier | L |
| **3.1 Yaşayan Ağ** | NPC programları, haber/ısı, fraksiyonlar, ghost PvP, 6 rakip WYRM | L |
| **3.2 Ustalık** | Exploit zanaatı, WYRM Script, script pazarı, sezonlar | XL |

### 3.0 MVP kabul kriterleri

- Oyuncu bir rakip WYRM'e bağlanıp en az bir dosya çalabilir.
- Tarayıcıda elle adres yazıp form doldurabilir; kaynak görüntüleyebilir.
- Manuel modda rehber komut vermez; oyuncu komutu kendisi yazar.
- Aynı görev en az 2 farklı yaklaşımla çözülebilir.
- Oturumda en az 5 farklı fiil (tara, yaz, ara, indir, savun).

---

## 13. İlk 12 iş

1. `S.wyrms` durum şeması + 3 NPC WYRM tanımı.
2. `wyrm connect/scan/hack/steal` komutları.
3. Rakip WYRM masaüstü (kısıtlı dosya listesi).
4. Tarayıcı: sekme + geçmiş + `view-source`.
5. Tarayıcı: form elle doldurma + CAPTCHA.
6. `search.wyrm` arama motoru.
7. Manuel mod bayrağı + rehberi ipucu moduna alma.
8. Terminal yapıştırma engeli + komut ustalığı sayacı.
9. Not defteri uygulaması.
10. Üs: rack/savunma durumu + basit baskın simülasyonu.
11. Sözleşme modifier'ları (sessiz/hızlı/yıkıcı).
12. Kayıt şeması v4 + göç.

---

## 14. Riskler

| Risk | Azaltma |
|---|---|
| Kapsam patlaması | 3.0 MVP'de sadece 3 rakip WYRM, 1 üs katmanı |
| Elle yazma oyuncuyu yorar | Manuel mod opsiyonel; "kolay" modda ipucu+otomatik tamamlama |
| Tarayıcı motoru şişer | Statik HTML + hafif olay katmanı; gerçek tarayıcı değil |
| NPC AI karmaşıklığı | Durum makinesi + zamanlayıcı; derin öğrenme yok |
| Kayıt göçü | v4 + yedek + test |

---

## 15. Ölçüm

- Oturum başına **farklı komut sayısı**.
- **Elle yazılan karakter** / toplam komut.
- Görev başına **çözüm yolu çeşitliliği**.
- Rakip WYRM etkileşim sayısı.
- 7 gün geri dönüş oranı (yerel anket/telemetri yok; oyuncu raporu).

---

## 16. İlham kaynakları

- [Grey Hack — NPC davranışı, CCTV, akıllı cihazlar, zero-day aşamaları](https://steamdb.info/patchnotes/17293703/)
- [Grey Hack — tek oyunculu yapı ve eğitim](https://wiki.beefsuplex.com//mediawiki/index.php?title=Grey_Hack/Single_Player&curid=153&oldid=835)
- [Hacknet — terminal, az yönlendirme, `help`](https://en.wikipedia.org/api/rest_v1/page/mobile-html/Hacknet)
- [hackmud — script ekonomisi ve oyuncu pazarı](https://wiki.hackmud.com/upgrades/scavenger/transfer_v1/)
- [Uplink — gateway donanımı, görev veritabanı, sunucu zinciri](https://www.gamespot.com/reviews/uplink-review/1900-2835507/)
- [Welcome to the Game — karanlık ağ tarayıcısı, notlar, anahtar avı](https://pt.wikipedia.org/wiki/Welcome_to_the_Game)
- [Project SkyShard — asenkron PvP ve üs savunması](https://sourceforge.net/app/project-skyshard/)
- [Type Shogun — kademeli yazma öğretimi](https://store.steampowered.com/app/4918280/Type_Shogun/)
- [Keeb Quest — yazma pratiği ve mücadele](https://store.steampowered.com/app/4617640/Keeb_Quest_Typing_Battles/)
