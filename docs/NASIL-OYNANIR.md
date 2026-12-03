# WYRM OS — Nasıl Oynanır (Detaylı)

> Bu kılavuz oyunu ilk kez açan biri için yazıldı. İlk 15 dakikadan başlar, tüm sistemleri tek tek açıklar, takıldığınızda ne yapacağınızı söyler.

---

## 1. Oyun nedir?

WYRM OS kurgusal bir hacker işletim sistemidir. Gerçek bir makine gibi açılır; sizi terminali olan bir masaüstüne bırakır. Kurgusal şirketlere ve devlet sistemlerine karşı iş alır, kanıt toplar, para ve saygınlık kazanırsınız.

- **Tamamen çevrimdışıdır.** İnternet izni yok, gerçek ağ yok, gerçek araç yok.
- Amaç: hacking mantığını (saldırı + savunma) öğrenmek ve hikâyeyi bitirmek.

## 2. İlk açılış — ilk 15 dakika

### Adım 1: Operatör oluştur
Oyun açılınca boot ekranı gelir (~10 sn, `ESC` ile atlanır). Ardından:

- **Operatör adı**: istediğin ad (ör. `operator`)
- **Şifre**: en az 4 karakter — bu senin kayıt şifren, unutma.

> Hazır şifre yoktur. Daha önce oluşturduysan aynı şifreyle giriş yaparsın.

### Adım 2: Sistemi güncelle
Masaüstünde üstte **“SİSTEM GÜNCELLEMESİ GEREKLİ”** bandı çıkar. O bitmeden mağaza, tarayıcı, posta ve wiki kilitlidir.

1. **Terminal** ikonuna tıkla.
2. `update` yaz, Enter.
3. “sistem güncellendi” mesajını gör.

### Adım 3: İlk görevi al
1. **Tor Posta** (zarf ikonu) → **m01 · İlk Kapı** → **GÖREVİ KABUL ET**.
2. Terminale dön: `portscope 10.20.4.11`
3. `report` → ₿250 ve +120 saygınlık.

Sağ alttaki **“SIRADAKİ ADIM”** kartı her an ne yapacağını söyler. Karttaki komuta tıklarsan terminale hazır yazılır; sadece Enter'a bas.

### Adım 4: İkinci görev (tam zincir)
`m02 · Sızıntı` şu katmanları ister:

```
accept m02
portscope 10.20.4.23
dirhunter 10.20.4.23
hashmate 5f4dcc3b5aa765d61d8327deb882cf99
ssh admin@10.20.4.23
exfil /home/archive/leak.txt
exit
report
```

Bu zincir oyunun temel döngüsünü öğretir: **tara → zafiyet bul → kimlik kır → gir → kanıt al → raporla**.

---

## 3. Arayüz

| Bölüm | Ne işe yarar |
|---|---|
| Masaüstü ikonları | 17 uygulama; çift tık yerine tek tık açar |
| Pencereler | Sürüklenebilir; aynı anda en fazla **4** pencere |
| Pencere düğmeleri | `–` küçült, `⧉` yapıştır (tile), `×` kapat |
| Görev çubuğu | Açık pencereler + Başlat menüsü + dil (TR/EN) + saat |
| Sağ üst conky | CPU, RAM, NET, RISK, aktif iş sayısı |
| Sağ alt kart | Sıradaki adım + komut + başarım sayacı |

**Kısayollar:** Windows'ta `F11` tam ekran, `Ctrl+Shift+I` geliştirici araçları. Android'de yatay mod zorunlu.

---

## 4. Temel döngü

```
Görev al → Keşif → Erişim → Kanıt → Rapor → Para/Rep → Yeni araç ve görev
```

- **Para (₿)** harcanır: donanım, tamir, günlük gider.
- **Saygınlık (rep)** seviyeni ve prestijini büyütür.
- **Beceri puanı** görevlerden gelir; yetenek ağacında harcanır.

---

## 5. Terminal — komut rehberi

### Temel
| Komut | Açıklama |
|---|---|
| `help` | komut listesi |
| `update` | sistem güncellemesi (ilk iş) |
| `ls`, `cd`, `cat`, `pwd` | dosya sistemi |
| `whoami`, `neofetch`, `date`, `ps`, `df` | sistem bilgisi |
| `clear`, `history` | ekran/geçmiş |
| `next`, `guide` | rehber: sıradaki adım |
| `logbook` | görev günlüğü |

### Keşif
| Komut | Açıklama |
|---|---|
| `portscope <ip>` | port taraması |
| `finger <ip>` | servis/versiyon |
| `dirhunter <ip>` | web dizin keşfi |
| `snmpwalk <ip>` | SNMP numaralandırma |
| `wifi` | 240 kurgusal Wi-Fi; `wifi scan`, `wifi connect <no>` |

### Erişim
| Komut | Açıklama |
|---|---|
| `hydra <ip> [port]` | kimlik denemesi |
| `hashmate <hash>` | hash kırma |
| `sqlmap <ip>` | SQL enjeksiyonu |
| `smb <ip>` | SMB paylaşımları |
| `ssh <kullanıcı>@<ip>` | uzak oturum; `exit` ile çık |
| `sudo -i` | root (uzak oturumda) |
| `kube` | k8s tokenı okuma (shell içinde) |

### Kanıt ve gizlilik
| Komut | Açıklama |
|---|---|
| `exfil <yol>` | dosyayı `~/loot/` altına al |
| `loot` | toplanan kanıtlar |
| `logwipe` | risk −15 |
| `vpn up/down` | risk −8 |
| `security` | güvenlik durumu |
| `matrix` | eeaster egg (gizli hedef) |

### İş ve ilerleme
| Komut | Açıklama |
|---|---|
| `accept <görev>` / `report` | görev al / bitir |
| `mission` | görev listesi ve katmanlar |
| `skills`, `skill open <id>` | yetenek ağacı |
| `contracts`, `contract accept <no>` | günlük sözleşmeler |
| `defense start/scan/patch/log` | savunma modu |
| `rival`, `rival challenge` | rakip düellosu |
| `economy`, `repair` | giderler, donanım tamiri |
| `prestige` | yeni kimlik (ORACLE sonrası) |
| `career` | kariyer özeti |
| `export`, `import` | kayıt dışa/içe aktarma |

> Bilinmeyen komutta terminal **benzer komut önerir**; kapalı beceride **hangi düğümün kaç puan olduğunu** söyler.

---

## 6. Görevler — 23 görev, 3 perde

| Perde | Görevler | Ne öğretir |
|---|---|---|
| I · Giriş | m01–m11 | tarama, hash, SMB, SQL, kamera, k8s, ORACLE |
| II · Düşüş | m12–m16 | köprü, kamera ağı, sızıntı zinciri, savunma, rakip |
| III · Kapanış | m17–m23 | devlet, kule, son gece + **3 final** |

Her görev 3–6 **katman** ister. Katmanlar görev kartında ve **Görev Günlüğü** uygulamasında ✔/○ olarak görünür. Bitince: `report`.

### İlk görevlerin çözümü
- **m01**: `portscope 10.20.4.11` → `report`
- **m02**: yukarıdaki tam zincir
- **m03**: `portscope 10.20.4.70` → `curl http://10.20.4.70/snapshot.jpg` → `report`
- **m04**: `portscope 10.20.4.60` → `hydra 10.20.4.60` → `ssh mailadmin@10.20.4.60` → `exfil /var/mail/ceo.eml` → `exit` → `report`

Takılırsan: `mission` (eksik katmanları gösterir), `next`, ya da IRC'de **İPUCU İSTE**.

---

## 7. Yetenek ağacı ve puanlar

- **12 dal, 33 düğüm.** Her düğümde **SALDIRI** ve **SAVUNMA** notu var.
- Görev başına **+1 puan**, tier ≥3 görevlerde **+2**.
- Her dalda **2 sınav** (toplam 24); doğru cevap **+1 puan**.

**Komut kapıları** (kapalıysa komut çalışmaz):

| Komut | Gerekli düğüm |
|---|---|
| `sqlmap` | Enjeksiyon |
| `smb` | SMB & Kimlik Aktarımı |
| `kube` | Kubernetes & Docker |
| `wifi` | Kablosuz Temeller |
| `vpn` | Anonimlik & İz |
| `exfil`, `logwipe` | Sızdırma & Kalıcılık |
| `security` | Log & Olay Müdahale |

Başlangıçta 3 puanın var. İlk yatırım önerisi: **Enjeksiyon** (2) veya **Kimlik & Oturum** (1) + **Anonimlik** (1).

---

## 8. Risk ve iz sürme

- Her yüksek riskli iş riski artırır. Conky'de **RISK** yüzdesi görünür.
- Risk **%100** olursa üstte kırmızı **İZ SÜRME** bandı ve **30 saniye** başlar (ghostline ittifakıyla 40).
- Kaçış: `logwipe` (−15), `vpn up` (−8), `wifi connect` (−12).
- Risk **%50 altına** inerse iptal.
- Süre biterse **yakalanırsın**: para −%30, rep −300, seviye −1, görev iptal.

**Altın kural:** büyük işten önce `vpn up` + temiz Wi-Fi; işten sonra `logwipe`.

---

## 9. Savunma modu (mavi takım)

Kendi PC'ne saldırı gelebilir (ya da `defense start` ile tatbikat):

```
defense start     → 45 sn, üstte mavi bant
defense scan      → saldırganı bul
defense patch     → kural yaz, saldırıyı bitir
defense log       → olay kaydı
```

- Erken `patch` reddedilir.
- Başarı: ₿250, +200 rep, güvenlik +8. Başarısızlık: para −%10, rep −150, güvenlik −10.

---

## 10. IRC — ittifaklar

`#wyrm` kanalında 5 NPC: **kurye**, **s0bek**, **ghostline**, **vera**, **razor**.

1. NPC'ye tıkla → **İPUCU İSTE** (güven +2).
2. Güven **60** olunca **İTTİFAK KUR** aktifleşir.
3. İttifak avantajı otomatik: ödeme +%10 / rep +%10 / trace +10 sn / ceza −%50.
4. İttifak kurunca o NPC'nin **ittifak görevi** açılır; koşullar sağlanınca **TESLİM ET**.
5. 2+ ittifakla **ORTAK GÖREV** (₿2.500) açılır.

---

## 11. Ekonomi

- Günlük gider **₿220** (kira 120 + ISP 60 + elektrik 40). Gün değişince otomatik kesilir.
- Bakiye yetmezse **rep −100**, donanım −10.
- Donanım her görevde **−%2** yıpranır; `%30` altında uyarı.
- `repair`: ₿300 → %100.
- `economy`: durum; `economy pay`: elle öde.

---

## 12. Rakip `razor`

- Zamanla güç kazanır; seni geçerse uyarı.
- `rival`: güç karşılaştırması.
- `rival challenge`: kazanırsan ₿300 +150 rep; kaybedersen −100 rep.

---

## 13. Kayıt, prestij, başarımlar

- Kayıt otomatik. **Ayarlar → KAYIT** ile dışa/içe aktar (JSON metin veya dosya).
- **Prestij**: ORACLE sonrası `prestige confirm`. Görevler sıfırlanır; beceriler, ittifaklar, başarımlar kalır. Her prestij ödülleri +%10 artırır.
- **8 başarım** sağ alt kartta sayılır.
- 90 saniye boşta kalırsan rehber dürtme gönderir.

---

## 14. Kurumlar ve tarayıcı

- Tarayıcıda 24 kurum: `gov.wyrm`, `meridyenbank.com`, `egehastane.gov`, `kampus.wyrm.edu`, `belediye.wyrm`, `vergi.wyrm`, `kargo.wyrm`…
- Giriş formları gerçekten çalışır. Kanıt butonları `~/loot/` altına dosya yazar.
- İpuçları site içinde gizli: `robots.txt`, `.env`, `.git/config`, varsayılan parolalar.

---

## 15. Finaller

m20 sonrası üç final açılır; **ilk bitirdiğin** hikâyenin sonunu belirler:

| Final | Koşul | Sonuç |
|---|---|---|
| Kanıt Yayını | gov admin + kampüs .git | `publish` (saygınlık) |
| Karanlık Anlaşma | banka SQLi + ERP | `deal` (para) |
| Temiz Çıkış | risk < %10 | `clean` (prestij) |

Diğer finaller kilitlenir: “bu perde kapandı”.

---

## 16. Takıldığında

1. Sağ alt **Sıradaki Adım** kartına bak.
2. `mission` veya **Görev Günlüğü** → eksik katman.
3. `next` / `guide`.
4. IRC'de **İPUCU İSTE**.
5. **Wiki** ve **Playbook** uygulamaları.
6. Terminal hatasını oku: genelde eksik komut/argüman veya kapalı beceri söyler.

## 17. SSS

**Şifrem ne?** İlk açılışta sen belirlersin; hazır şifre yok. Unuttuysan Ayarlar → PROFİLİ SIFIRLA (tüm ilerleme gider).

**İnternet gerekli mi?** Hayır, hiç.

**Dil değişir mi?** Ayarlar → dil/language (TR/EN).

**Oyun dondu mu?** Pencere sayısı 4'ü geçmez; küçült veya kapat. `clear` ile terminali temizle.

**Kaydım nerede?** Cihazda (localStorage). Windows: `%APPDATA%\wyrm-os`; Android: uygulama verisi.

**Gerçek hack yapıyor muyum?** Hayır. Her şey kurgusal; gerçek ağ bağlantısı yok.
