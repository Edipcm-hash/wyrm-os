# Rakip incelemesi: "Hacker Simulator PC Tycoon" → WYRM OS 3.0 için ne alınır?

> İncelenen: Microsoft Store [Hacker Simulator PC Tycoon](https://apps.microsoft.com/detail/9nv57t7tb5bf?hl=tr-TR&gl=US) (Kunhar Games) ve aynı türün PC sürümü [Hacker Simulator](https://store.steampowered.com/app/1754840/Hacker_Simulator/) (Save All Studio). İkisi farklı ürünler; mekanik karşılaştırması ikisinden de yararlanıyor.

---

## 1. Oyunun çekirdek döngüsü

1. **Sözleşme al** → hedef IP/dosya/kişi verilir.
2. **Wi-Fi ağına sız** → anonimlik için başkasının ağını kullan.
3. **Araçları çalıştır** → tarama, brute-force, phishing.
4. **Şüphe göstergesini izle** → uzun kalırsan polis gelir.
5. **Ödülü al** → para + itibar.
6. **Yükselt** → programlar, bilgisayar, depolama, madencilik.
7. **Tekrar** — daha zor sözleşmeler, daha büyük hedefler.

Tycoon katmanı: para biriktir → ekipman/ekip büyüt → pasif gelir (madencilik) → "ilk milyon".

## 2. Öne çıkan mekanikler

| Mekanik | Nasıl çalışıyor | Kaynak |
|---|---|---|
| Wi-Fi anonimliği | Ağda kaldıkça iz artar; iş bitince ağ değiştir | [Hangar rehberi](https://hangarceviri.com/blog/hacker-simulator-baslangic-rehberi-ipuclari/3870/) |
| Şüphe/polis | Gösterge yükselirse yakalanma; ağ değiştirmek gerekir | aynı |
| Araç yükseltme | Ripperjack gibi brute-force araçları, farklı sözlükler, paralel terminal | aynı |
| Phishing | Hedefin **ana + ikincil ilgi alanı**; doğru yem başarıyı belirler | aynı |
| Bulut depolama | Serverzilla: exploit/belge/kimlik arşivi, klasör düzeni | aynı |
| Madencilik | Rig + GPU; kart ömrü, pasif gelir | aynı |
| Kargo/teslimat | Sipariş gecikmeli gelir, ara sokaktan teslim alınır | aynı |
| Çoklu terminal | Uzun işler arka planda; başka terminalde hazırlık | aynı |
| İtibar merdiveni | Contracts → daha zor işler → "hacker kariyeri" | [Apple Store](https://apps.apple.com/us/app/hacker-simulator-pc-tycoon/id1623603137) |
| Tycoon | Para → ekipman/ekip → pasif gelir → ilk milyon | Apple/Play açıklamaları |

## 3. Bizde zaten olanlar

| Mekanik | WYRM OS durumu |
|---|---|
| Wi-Fi | 240 ağ + `wifi connect` (risk −12) — **ama ağda kalma süresi yok** |
| Şüphe | Risk/trace + yakalanma — **ama polis/baskın yok** |
| Araçlar | 50 araç, komut kapıları — **ama yükseltme/paralel çalışma yok** |
| Depolama | Özel sunucu + `~/tools` — **klasör/kota yok** |
| Madencilik | WRC, donanıma göre hız — **kart ömrü/elektrik yok** |
| Kargo | Mağaza anında teslim — **gecikme/teslim alma yok** |
| Phishing | Planlandı (3.0) — **henüz yok** |
| İtibar | Rep/level — **rütbe ve lisans yok** |
| Tycoon | Banka/prestij — **ekip/pasif iş yok** |

## 4. Alınması gereken 10 fikir (öncelik sırasıyla)

### A. Wi-Fi "maruz kalma" sistemi (S)

- Her ağın `exposure` (0–100) ve `speed` değeri olsun.
- Bağlı kaldıkça exposure artar; %100 → trace başlar.
- Ağ değiştirmek exposure'ı düşürür ama **zaman** kaybettirir.
- Komşu ağlar haritada; sinyal gücüne göre hız.
- **Neden**: anonimlik artık pasif bir "risk −12" değil, **aktif yönetim**.

### B. Polis/baskın olayı (M)

- Yakalanma sayısı arttıkça **baskın** riski.
- Baskın: donanım kaybı, para cezası, itibar; saklanma/avukat seçenekleri.
- **Neden**: riskin gerçek sonucu; "sadece para kaybı" olmaktan çıkar.

### C. Araç yükseltme + paralel iş (M)

- Araç seviyesi 1–5; sözlük boyutu/hız artar.
- CPU'ya göre **paralel iş slotu** (2–4); aynı anda birden çok brute-force.
- **Neden**: bizde işler tek tek; oyuncu "hız" için yatırım yapar.

### D. Çoklu terminal / sekmeli terminal (S)

- Terminalde sekmeler; her sekme kendi oturumu.
- Uzun iş arka planda; diğer sekmede hazırlık.
- **Neden**: mevcut iş motoru var, sadece UI katmanı eksik.

### E. Kargo/teslimat (S)

- Sipariş → 2–10 dk sonra "kilitli dolap"ta; teslim almak için `pickup`.
- Geç teslim = fırsat kaçması; kargo kaybı/dolandırıcılık riski.
- **Neden**: mağaza heyecanı; bekleme oyunu ritimlendirir.

### F. Phishing kurucu (M)

- Şablon seç (banka/e-Devlet/kargo), hedefin **ilgi alanına** göre yem.
- Gönder → 30–90 sn sonra sonuç: kimlik, tıklama, ifşa.
- Başarısız phishing şüpheyi artırır.
- **Neden**: sosyal mühendislik dalını gerçekten kullanır.

### G. Bulut depolama 2.0 (S)

- Sunucuda klasörler: `exploits/`, `creds/`, `docs/`, `backups/`.
- Kota, şifreleme, paylaşım linki (NPC'ye sat).
- **Neden**: mevcut sunucu düz listeydi; düzen ve ticaret gelir.

### H. Madencilik 2.0 (S)

- GPU kart ömrü, sıcaklık, elektrik gideri.
- Kart yanarsa gelir düşer; soğutma yatırımı gerekir.
- **Neden**: pasif gelir "bedava" olmaktan çıkar.

### I. Rütbe ve lisanslar (M)

- 7 rütbe (script kiddie → ghost); her rütbe yeni sözleşme ve araç lisansı.
- Lisanssız araç kullanmak şüpheyi artırır.
- **Neden**: rep sadece sayı değil, **kapı** olsun.

### J. Tycoon katmanı (L)

- Hideout yükseltmeleri (rack, soğutma, güvenlik).
- **Freelancer** tut: NPC'ler senin adına iş yapar, pay alır.
- Pasif gelir + "ilk milyon" hedefi.
- **Neden**: oyunun sonu tekrar döngüye girmesin; para anlam kazansın.

## 5. Alınmaması gerekenler

- **Reklam/enerji sayaçları**: oyunu yavaşlatır, atmosferi bozar.
- **Tek dokunuşla her şey**: bizim kimliğimiz terminal ve yazma.
- **Sahte 3D / süs**: biz ASCII/CRT estetiğindeyiz.
- **Pay-to-win / elmas**: tamamen çevrimdışı kalacağız.
- **Seviye paketi tekrarı**: her görev aynı 3 adım olmamalı.

## 6. 3.0 için önerilen sıra

| Sıra | Özellik | Büyüklük | Bağımlılık |
|---|---|---|---|
| 1 | Wi-Fi exposure | S | mevcut wifi |
| 2 | Terminal sekmeleri | S | jobs |
| 3 | Kargo/teslimat | S | shop |
| 4 | Bulut klasörleri | S | server |
| 5 | Madencilik 2.0 | S | server/economy |
| 6 | Araç yükseltme + paralel iş | M | jobs/skills |
| 7 | Polis/baskın | M | risk |
| 8 | Phishing kurucu | M | browser/social |
| 9 | Rütbe/lisans | M | rep |
| 10 | Tycoon (hideout/freelancer) | L | economy |

## 7. Bu turda yapılabilecek en hızlı kazanımlar

1. Wi-Fi exposure sayacı + ağ değiştirme.
2. Terminal sekmeleri (2–3 sekme).
3. Kargo teslimatı (sipariş → dolap → `pickup`).
4. Sunucu klasörleri (`exploits/creds/docs`).
5. Madencilikte kart ömrü/elektrik.

Bunlar mevcut mimariye **küçük dosyalarla** eklenir; yeni kayıt şeması gerekmez (v4 yeter).

## 8. Ölçüm

- Oturumda **ağ değiştirme** sayısı.
- Paralel iş kullanımı.
- Kargo/pickup etkileşimi.
- Phishing başarı oranı.
- "İlk milyon" hedefine ulaşma süresi.

---

### Kaynaklar

- [Microsoft Store — Hacker Simulator PC Tycoon](https://apps.microsoft.com/detail/9nv57t7tb5bf?hl=tr-TR&gl=US)
- [Apple App Store — Hacker Simulator PC Tycoon](https://apps.apple.com/us/app/hacker-simulator-pc-tycoon/id1623603137)
- [Google Play — Hacker Simulator PC Tycoon](https://play.google.com/store/apps/details?id=com.kunhargamesstudios.hacker.simulator.game)
- [Hangar Çeviri — Hacker Simulator başlangıç rehberi](https://hangarceviri.com/blog/hacker-simulator-baslangic-rehberi-ipuclari/3870/)
- [Steam — Hacker Simulator (Save All Studio)](https://store.steampowered.com/app/1754840/Hacker_Simulator/)
