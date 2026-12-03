# WYRM OS — v1.4: Risk, Ağlar, Sosyal, Güvenlik

> v1.3 üzerine: saat senkronu, risk/trace sistemi, yüzlerce hayali Wi-Fi, hacker sosyalliği, PC güvenliği, dolandırılma.

---

## 1. Saat

- İşletim sistemi saati **cihazın saatini** kullanır (aynı saniye).
- Görev çubuğunda `HH:MM:SS` + yanında `⌁ senkron` göstergesi.
- Saat dilimi cihazdan okunur; `date` komutu aynı zamanı verir.
- Oyun içi olaylar (günlük sözleşmeler, ağ taraması) bu saatle tohumlanır → **çevrimdışı ama tutarlı**.

---

## 2. Risk Sistemi (ısı yerine)

### 2.1 Neden zorlanmalı?
Oyuncu **güvenli oynamak ister**; oyun onu **hızlı oynamaya** zorlamalı. Denge:

| Durum | Ödeme çarpanı | Neden |
|---|---|---|
| Risk < 40 | ×1.00 | güvenli, yavaş |
| Risk 40–69 | ×1.25 | müşteri hız istiyor |
| Risk ≥ 70 | ×1.60 | "ateşle oynayan" işler |
| Risk ≥ 90 | ×2.00 | intihar sözleşmeleri |

Ayrıca:
- Bazı sözleşmeler **"risk ≥ 60 şartı"** koyar (müşteri seni test eder).
- Gizli dosyalar yalnızca yüksek riskli işlerde düşer.
- NPC'ler "çok temiz oynuyorsun, kimse seni tanımıyor" diye dalga geçer (saygınlık yavaşlar).

### 2.2 Risk üreten eylemler
| Eylem | Risk |
|---|---|
| Port taraması | +6 |
| Dizin taraması | +10 |
| Giriş denemesi | +8 |
| Exploit | +20 |
| Veri sızdırma | +15 |
| Hedefte kalma (60 sn) | +2 |
| Honeypot'a bağlanma | +35 |
| Açık ağda iş yapma | +1.5× çarpan |

### 2.3 Risk düşürme (yeni yöntem geliştirme)
| Yöntem | Etki | Bedel |
|---|---|---|
| Ağ değiştir | −12 | yeni ağ bulma süresi |
| `logwipe` | −15 | 20 sn, araç gerekir |
| VPN hop ekle | −8 (hop başına, maks 4) | para |
| Güvenli oda | −30 | 10 dk bekleme |
| Boşta bekleme | −1 / 10 sn | zaman |
| Kimlik yakma (ghost) | −100 (sıfırlar) | tüm itibar sıfırlanır |

### 2.4 Trace (iz sürme)
```
risk 100 → TRACE başlar (30 sn geri sayım)
  ├─ ağ değiştir        → süre −10 sn, risk −12
  ├─ logwipe            → süre −10 sn, risk −15
  ├─ VPN hop            → süre −5 sn
  └─ süre biterse       → YAKALANDIN
```
- Süre biterse: para −%30, saygınlık −300, seviye −1, 2 görev bekleme.
- Aynı gün 2. yakalanma: donanım kademesi −1 (yüksek parça sökülür).
- Hardcore modda kayıt sıfırlanır.

### 2.5 Arayüz
- Görev çubuğunda **risk çubuğu** (yeşil → sarı → kırmızı) + `TRACE 00:23` sayacı.
- Risk 70+ iken ekran kenarları kızarır, müzik katmanı yükselir.

---

## 3. Ağlar: Yüzlerce Hayali Wi-Fi

### 3.1 Üretim
Her gün (cihaz saatiyle) **240 ağ** üretilir:

| Alan | Örnek |
|---|---|
| SSID | `EV-WYRM`, `KAFE_FREE`, `HILTON_GUEST`, `OFIS-5G`, `TEKNO_MARKET`, `MODEM-4F2A` |
| BSSID | `A4:2B:8C:...` (rastgele) |
| Güvenlik | WPA3 / WPA2 / WPA / Açık |
| Sinyal | 1–5 çubuk |
| Hız | 5–900 Mbps |
| Kararlılık | %60–99 |
| Kanal | 1–165 |
| Tip | ev / kafe / otel / kurumsal / hastane / honeypot |
| Risk çarpanı | 0.8–2.5 (gizli) |
| Honeypot | %8 (gizli, bağlanınca anlaşılır) |

### 3.2 Bağlanma mekaniği
- **Açık ağ**: anında bağlan, hızlı, ama izlenme riski yüksek (risk çarpanı 1.6×).
- **WPA2/WPA3**: parola gerekir; handshake kırma mini oyunu (araç seviyesine göre 20–60 sn).
- **Kurumsal**: yüksek hız, yüksek risk (loglama).
- **Honeypot**: bağlanınca +35 risk ve sahte "hızlı ağ" vaadi.

### 3.3 "Kaçak ağ" kuralı
- Her 2 görevde bir **ağ değiştirme zorunluluğu** doğar (aynı ağda kalırsan risk +%50 hızlanır).
- Yeni ağ bulmak için tarama gerekir: `wifi scan` veya Ağ uygulamasında `TARA`.
- En iyi ağlar **kilitli**: handshake kırma, komşu router paneli veya NPC yardımı gerekir.
- Ağ değiştirmek riski düşürür ama **iş yarıda kesilir** → zamanlama kararı.

### 3.4 Arayüz
```
┌ AĞLAR ─────────────────────────────────────────────┐
│ ▮▮▮▯▯  EV-WYRM        WPA3  432 Mbps  risk 0.9×    │
│ ▮▮▮▮▯  KAFE_FREE      WPA2  180 Mbps  risk 1.4×    │
│ ▮▮▯▯▯  MODEM-4F2A     Açık   96 Mbps  risk 1.8× ⚠  │
│ ▮▮▮▮▮  HILTON_GUEST   WPA2  620 Mbps  risk 2.1×    │
│                                    [TARA] [BAĞLAN] │
└────────────────────────────────────────────────────┘
```

---

## 4. Sosyal: Hackerlar ve İttifaklar

### 4.1 NPC'ler
| Nick | Rol | Ne verir | İttifak avantajı |
|---|---|---|---|
| `kurye` | Müşteri | görev | daha yüksek ödeme |
| `s0bek` | Kriptocu | hash/VPN ipucu | VPN hop −%50 maliyet |
| `ghostline` | Ağ hayaleti | honeypot uyarısı, ağ önerisi | ağ değiştirme −20 sn |
| `vera` | Gazeteci | haber/itibar yönetimi | yakalanınca itibar kaybı −%25 |
| `razor` | Rakip | meydan okuma | kazanınca +itibar, kaybedince − |

### 4.2 Mekanik
- IRC kanalı `#wyrm` — 5 NPC, zaman zaman mesaj akışı.
- **Güven (trust) 0–100**: doğru sorular, iyilikler, ortak görevler artırır; yalan/başarısızlık düşürür.
- **İttifak**: trust ≥ 60 → teklif; kabul edilirse pasif avantaj.
- **İhanet**: risk ≥ 85 ve trust < 30 → NPC seni satar (baskın olayı).
- **Akıl alma**: "ne yapmalıyım?" → duruma özel ipucu (AI danışmanın sosyal versiyonu).

### 4.3 Arayüz
```
#wyrm ───────────────────────────────────────────────
ghostline  honeypot kokusu var, 4F2A'ya bağlanma
s0bek      3 hop VPN yeterli, 4. hop gecikme yapar
vera       yarın haber çıkacak, hazır ol
[ mesaj yaz… ]                        [İPUCU] [İTTİFAK]
```

---

## 5. PC Güvenliği (sen de hedefsin)

### 5.1 Güvenlik puanı (0–100)
| Yükseltme | Puan | Fiyat |
|---|---|---|
| Güvenlik duvarı | +20 | ₿3.500 |
| IDS | +20 | ₿6.000 |
| EDR | +25 | ₿12.000 |
| Otomatik güncelleme | +15 | ₿2.500 |
| Güçlü parola | +10 | ₿500 |
| Temel | 20 | — |

### 5.2 Saldırı olayı
- Her 4–8 dakikada bir kontrol: `ihtimal = (100 − güvenlik)/100 × 0.35`.
- Başarılı saldırı: para −%5…15, saygınlık −100, aktif görev iptal, "sistemine sızıldı" bildirimi.
- Güvenlik ≥ 70 ise **karşı saldırı** seçeneği: saldırganı izle → ödül veya itibar.

### 5.3 Arayüz
- "Güvenlik" uygulaması: puan, son olaylar, açık portlar, güncelleme durumu.
- Risk yüksekken saldırı ihtimali artar (sen meşgulken vururlar).

---

## 6. Dolandırılma

| Satıcı | Fiyat | Risk |
|---|---|---|
| Doğrulanmış | ×1.25 | %0 |
| Gri pazar | ×1.00 | %12 sahte |
| Şüpheli ucuz | ×0.70 | %30 sahte |

- **Sahte parça**: para gider, takılmaz, saygınlık −60, "sahte bileşen" damgası.
- **Backdoor'lı araç**: her görevde para −%2 (sessizce).
- **Emanet (escrow)**: +%5 ücret, sahte çıkarsa 2 oyun saatinde iade.
- **Doğrulama**: `checksum` aracı, satıcı geçmişi, benchmark testi.

---

## 7. Ek Öneriler (hacker kafasıyla)

1. **Ölü kutu (dead drop)**: parayı fiziksel olarak bırak, teslim al; iz bırakmaz ama zaman alır.
2. **Botnet**: ele geçirilmiş IoT cihazları → DDoS mini oyunu (savunma odaklı).
3. **Sosyal mühendislik**: telefon görüşmesi senaryoları; doğru cümle seçimi.
4. **USB bırakma**: hedefin otoparkına USB bırak; tıklanma ihtimali.
5. **Dark web forumu**: karma puanı, itibar, satıcı puanları.
6. **Soğuk cüzdan**: parayı korumaya al; yakalanınca kaybetme.
7. **Muhbir**: bir NPC seni FBI'a satabilir; önceden fark et.
8. **Zero-day mezatı**: kapalı teklif; yanlış tahmin parayı yakar.
9. **Rakip yarışı**: aynı sözleşmeye başka hacker da talip; süre kısalır.
10. **Ghost protokolü**: tüm kimliği yak, itibar sıfırla, risk sıfırla.
11. **Kefalet/avukat**: yakalanınca para ödeyip cezayı yarıya indir.
12. **Elektrik/ISP kesintisi**: dünya olayı; iş yarıda kalır.
13. **Donanım arızası**: aşırı overclock → parça yanar.
14. **Şifreli mesajlar**: kendini imha eden sohbet; ekran görüntüsü alma.
15. **Sahte FBI bildirimi**: panik yapıp acele karar vermeni ister (tuzak).

---

## 8. Yol Haritası (P2–P4)

| Faz | İş | Çıktı |
|---|---|---|
| **P2a** | Saat senkronu + risk/trace + arayüz | Risk göstergesi, trace sayacı |
| **P2b** | 240 Wi-Fi üretici + ağ uygulaması | Tarama/bağlanma, honeypot |
| **P2c** | IRC + 5 NPC + güven/ittifak | Sosyal katman |
| **P3a** | Güvenlik puanı + saldırı olayları | Kendi PC'ni savunma |
| **P3b** | Dolandırılma + escrow + doğrulama | Ekonomi riski |
| **P3c** | Görev motoru (çok aşamalı) + rapor | Tam çekirdek döngü |
| **P4** | Android APK + ses + cila | Yayın adayı |

**Kabul kriterleri:**
- Risk 100'de trace başlar, 30 sn içinde kaçış yolu çalışır.
- 240 ağ üretilir; her birinin güvenlik/sinyal/hız değeri vardır.
- Ağ değiştirmek riski düşürür, işi keser.
- IRC'de 5 NPC'den en az biri ittifak teklif eder.
- Güvenlik < 40 iken 10 dakikada en az bir saldırı olayı.
- Dolandırılma oranı satıcı tipine göre değişir.

---

## 9. Kararlar

| # | Soru | Öneri |
|---|---|---|
| 1 | Risk zorlaması ne kadar sert? | Orta: ödeme çarpanı + bazı sözleşme şartları |
| 2 | Wi-Fi sayısı | 240/gün |
| 3 | Yakalanma cezası | Para −%30, itibar −300, seviye −1 |
| 4 | PC saldırısı sıklığı | 4–8 dk kontrol, güvenliğe bağlı |
| 5 | Dolandırılma | Gri %12, şüpheli %30, doğrulanmış %0 |
