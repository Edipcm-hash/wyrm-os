# WYRM OS — Mevcut Özellikler (v1.5 / P1.5)

> Bu dosya, `prototype/` altındaki çalışan prototipin **gerçek** özellik listesidir.
> Tarih: 3 Aralık 2026 · Durum: P1.5 tamam, P2 planlı.

## Sayılarla

| Ölçü | Değer |
|---|---|
| Uygulama | 15 |
| Terminal komutu | 60 |
| Araç (kilitli/açık) | 50 |
| Donanım parçası | 43 (10 CPU, 6 anakart, 8 RAM, 6 GPU, 5 NIC, 4 PSU, 4 SSD) |
| Playbook dokümanı | 8 (TR + EN) |
| Wiki makalesi | 28 |
| Ağ host'u | 13 |
| Hacking görevi | 11 |
| İş tipi | 6 |
| Boot satırı | 215 |
| Aynı anda pencere | 4 |
| Dil | 2 (TR/EN) |
| Ekran görüntüsü | 24 |

---

## 1. Açılış

- **Gerçekçi boot**: BIOS → kernel (memory map, ACPI, PCI, USB, sürücüler) → systemd (`[ OK ]`, `[FAILED]` + retry) → Tor → login. **215 satır**, ~10 sn.
- İlerleme çubuğu + yüzde + servis sayacı.
- **Atla**: `ESC`, dokunma veya "atla" düğmesi (1.2 sn sonra görünür).
- **Yatay zorunluluğu**: dikeyde "cihazı çevir" ekranı.

## 2. Oturum

- İlk açılış: operatör adı (3–16 karakter, `a-z0-9_.-`), şifre (min 4) + tekrar.
- Sonraki açılışlar: giriş; hatalı şifrede titreme + mesaj.
- Şifre düz metin değil, hash olarak saklanır.
- Giriş ekranında dil değiştirme ve ASCII ejderha.

## 3. Masaüstü

- **ASCII iki ejderha duvar kâğıdı**, itibara göre 5 kademe (tek ejderha → çift → pullar → gözler).
- **11 masaüstü simgesi**: Playbook, Terminal, Tor Posta, Araçlar, İşler, Sıralama, Tarayıcı, Dosyalar, Ağ, Blackmarket, Ayarlar.
- **Görev çubuğu**: Başlat, pencere düğmeleri, **⧉ düzenle**, iş rozeti, dil, ağ göstergesi, saat, güç.
- **Başlat menüsü**: arama (uygulama + playbook), kullanıcı + seviye, 2 sütun uygulama listesi, alt bilgi (Ayarlar / Oturumu kapat / Yeniden başlat).
- **Conky paneli** (sağ üst): CPU %, RAM %, ağ durumu, risk %, çalışan iş sayısı; 1.4 sn'de bir canlı güncellenir.
- Saat cihazın yerel saatini gösterir (HH:MM), 15 sn'de bir yenilenir.

## 4. Pencere yönetimi

- Aynı anda **en fazla 4 pencere**; 5.'de uyarı.
- **Sürükleme**: fare ve parmakla, başlık çubuğundan; en az 80 px görünür kalır; sürüklerken gölge/opaklık.
- **Çift tık** başlık: tam ekran / geri al.
- Küçült / büyüt / kapat.
- Görev çubuğu düğmeleri: öne getir, aktifken küçült.
- **⧉ düzenle**: 1 tam, 2 yan yana, 3 (sol tam + sağ ikiye), 4 (2×2 ızgara).
- İçerik kaydırma: dokunmatik uyumlu (`pan-y`, `overscroll-behavior`).

## 5. Uygulamalar

### 5.1 Terminal
- Açılışta **neofetch** (ASCII logo + gerçek donanım: CPU, GPU, RAM, disk, NIC, OS, kernel, uptime, rep/para/seviye).
- 27 komut: `help, ls, cd, pwd, cat, neofetch, uname, free, df, ps, top, ifconfig, ping, whois, curl, open, man, history, job, jobs, cancel, logwipe, whoami, date, sudo, clear, exit`.
- Komut geçmişi (↑/↓), `job start <tip> <hedef>`, iş iptali, `logwipe` risk düşürme.
- Terminal ve dosya yöneticisi **aynı sanal dosya sistemini** kullanır.

### 5.2 Dosya yöneticisi
- `/home/operator` altında gezinme: `playbook/`, `targets/`, `notes/`, `tools/`, `readme.txt`.
- Yol çubuğu, yukarı, ana dizin.
- Dosya önizleme (metin) + **"Terminalde aç"**.
- İlk dosya otomatik önizlenir.
- `targets/10.20.4.11.txt` içinde router varsayılan parolası (bulmaca).

### 5.3 Tarayıcı
- Adres çubuğu, geri / ileri / ana sayfa / Git.
- Siteler: `wyrm://start`, `coretek.local`, `news.wyrm`, `search.wyrm?q=...`, **`10.20.4.11` router admin paneli**, 404 sayfası.
- **Çalışan admin girişi**: `admin / c0rek!2026` → panel; Wi-Fi adı değiştirme, **8080 portu aç/kapat** (durum kaydedilir).
- Sayfa içi bağlantılar tıklanabilir.

### 5.4 Blackmarket
- **43 parça**: 10 işlemci, 6 anakart, 8 RAM, 6 ekran kartı, 5 ağ kartı, 4 PSU, 4 SSD.
- Sekmeler, sistem özeti (CPU/anakart/RAM/GPU/NIC/PSU + güç yükü).
- **Uyumluluk zorunlu**: soket, RAM tipi, max RAM, PSU ≥ CPU+GPU+120W, GPU ≤ 330 mm.
- **Seviye şartı** ve **para** kontrolü; uyumsuz parçada neden gösterilir.
- Satın alma anında sisteme takılır; **neofetch ve iş hızı** güncellenir.
- Fiyatlar 1.800–120.000 ₿ (görev ödülleri 250–5.000 ₿).

### 5.5 İşler
- 6 iş tipi: `recon` 12 sn, `dirb` 20, `handshake` 24, `auth` 40, `server` 75, `corp` 120.
- Aşamalar (keşif → erişim → sızdırma → iz), ilerleme çubuğu, kalan süre, iptal.
- Arka planda çalışır; masaüstü kullanılabilir.
- Tamamlanınca para + saygınlık + risk; bildirim.

### 5.6 Tor Posta
- 2 mesaj: Görev 01 briefing'i + karşılama.
- **"Görevi kabul et"** → görev durumu kaydedilir.

### 5.7 Playbook
- 8 doküman (TR/EN): başlangıç, terminal, ağ temelleri, araçlar, görevler, risk/iz, etik, sözlük.
- **AI Danışman**: duruma göre yön verir (görev alınmamış, tarama yapılmamış, risk yüksek, araç kilitli, iş çalışıyor).
- Çözümü vermez, yönlendirir.

### 5.8 Sıralama
- 10 kurgusal hacker + oyuncu satırı.
- **Yüzsüz posterler**, takma adlar, bounty, saygınlık, ülke (TR/EN).
- #1: ORACLE.

### 5.9 Araçlar
- 50 araç, 8 kategori (keşif, ağ, kimlik, web, kablosuz, sistem, kripto, adli).
- Seviyeye göre kilit/açık; tıklayınca terminale yönlendirme.

### 5.10 Ağ
- 4 simüle Wi-Fi (SSID, güvenlik, sinyal, bağlı/bağlı değil).
- Not: 240 ağlık dinamik tarayıcı **P2'de**.

### 5.11 Ayarlar
- CRT tarama çizgileri aç/kapat.
- Dil değiştirme (TR ↔ EN, anında yeniden yükleme).
- Profil sıfırlama (onaylı).

## 6. Dil ve içerik

- Tüm arayüz, uygulama adları, playbook, posta, AI cevapları, sıralama konumları **TR + EN**.
- Dil seçimi `localStorage`'da kalıcı; giriş ekranı, tepsi ve ayarlardan değiştirilebilir.

## 7. Kayıt

- `localStorage` → `wyrm.save.v2` (eski `v1`'den göç).
- Saklanan: nick, şifre hash'i, seviye, saygınlık, para, risk, görev sayısı, kabul edilen görev, **donanım**, ayarlar, router durumu.
- Bozuk kayıt → varsayılana döner.

## 8. Test altyapısı

- `tools/shoot.mjs` — 20 ekran görüntüsü (boot, giriş, masaüstü, playbook, terminal, işler, posta, araçlar, market, dosyalar, tarayıcı, EN, tile, drag).
- `tools/test_job.mjs` — iş başlat → tamamla → ödeme doğrulaması.
- `tools/test_systems.mjs` — neofetch, dosya önizleme, router girişi, satın alma, uyumsuzluk reddi.
- Tüm testlerde **konsol hatası yok**.

---

## 9. Henüz yok (P2+ planı)

| Sistem | Durum |
|---|---|
| Risk/trace sayacı ve yakalanma | Tasarım hazır (v1.4), kod yok |
| 240 hayali Wi-Fi + tarama/bağlanma | Tasarım hazır, kod yok |
| IRC + 5 NPC + güven/ittifak | Tasarım hazır, kod yok |
| PC güvenliği + saldırı olayları | Tasarım hazır, kod yok |
| Dolandırılma / escrow | Tasarım hazır, kod yok |
| Görev motoru (çok aşamalı + rapor) | Kısmi (iş tipleri var) |
| Saat saniyesi + senkron göstergesi | Planlı |
| Boot'ta gerçek donanım satırları | Planlı |
| Ses (klavye, fan, bildirim) | Yok |
| **Android APK** | ✅ 101 KB · dist/WYRM-OS-1.9.0-alpha.apk |
| Global çoklu masaüstü | Planlı |

## 10. Bilinen sınırlar

- Demo profil: `operator`, sv 12, 6.250 ₿ (test için).
- Wi-Fi listesi statik; ağ değiştirme riski etkilemiyor.
- Router'da açılan port tarama sonuçlarına henüz yansımıyor.
- İş ödülleri sabit; zorluk/aşama bazlı değişkenlik yok.
- Saat HH:MM (saniye yok).
- Ses ve dokunsal geri bildirim yok.


---

## 11. Hacking katmanı (v1.6)

### 11.1 Ağ modeli
7 host: ev-router, operator-pc, coretek-router, coretek-web, coretek-db, hilton-ap, gizli Matrix host'u (`10.13.37.1:1337`).
Her hostta portlar, servis sürümleri, zafiyetler, kimlikler, web yolları ve dosyalar var.

### 11.2 Bağlantılı zincir
`netdiscover → portscope → finger → dirhunter → curl → hashmate → ssh → privcheck → sudo -i → cat → exfil → logwipe`
Her adım öncekinin çıktısını kullanır. Hash olmadan SSH, dizin olmadan hash çalışmaz.

### 11.3 Terminal
37 komut; uzak oturum (`admin@coretek-web:~$`), root istemi (`#`), boru desteği (`cat x | grep y`).
Neofetch: **Guy Fawkes** ASCII maskesi + gerçek donanım bilgisi.

### 11.4 Wiki
16 makale, 6 kategori, arama, topluluk notları (kalıcı), görev çözümleri, "Beyaz Tavşan" spoiler sayfası.

### 11.5 Easter egg
- `matrix` → yeşil yağmur + **WAKE UP, NEO...** + gizli host
- `curl http://10.13.37.1:1337` → "follow the white rabbit"
- `force` / `sudo force` → "May the Force be with you."

### 11.6 Görev zinciri
| ID | Ödül | Koşul |
|---|---|---|
| h1 İlk Kapı | ₿250 · +120 | 8080 keşfi |
| h2 Sızıntı | ₿900 · +300 | leak.txt exfil |
| h3 Beyaz Tavşan | ₿2500 · +900 | Matrix host |

Test: 6.250 → 9.900 ₿, saygınlık 4.820 → 6.140, üç görev de tamam, konsol hatası yok.


---

## 12. v1.7 — Editör, zorunlu güncelleme, güvenlik

### 12.1 Editör (VS Code benzeri)
- Solda proje dosyaları, sağda satır numaralı editör.
- Yeni dosya, kaydet (Ctrl+S), sil, terminale geç.
- Dosyalar sanal dosya sistemine yazılır (`/home/operator/projects/`), dosya yöneticisinde görünür.
- Sekme = 2 boşluk; dil etiketi, satır/karakter sayacı.

### 12.2 Zorunlu sistem güncellemesi
- Her açılışta masaüstünde **"SİSTEM GÜNCELLEMESİ GEREKLİ"** bandı.
- Terminalde `update` (veya `sudo apt update`) çalıştırılana kadar **pazar, tarayıcı, posta, wiki** kilitli.
- Güncelleme: ~2.5 sn gerçekçi apt çıktısı → güvenlik +10, risk −5.

### 12.3 Güvenlik / IDS
- `security` taraması: güncelleme durumu, güvenlik puanı, yerel portlar, son girişler, olay günlüğü.
- Rastgele saldırı: her 60 sn `(100−güvenlik)/100 × 0.35` ihtimal; başarılıysa para −%7, itibar −120, "SİSTEMİNE SIZILDI".
- Sızıntı 2 dakikada bir ek kayıp; `security --clean` (₿500) temizler.
- `update` güvenliği +10 artırır.

### 12.4 Wi-Fi, VPN, IDS
- `wifi scan` → **240 ağ** (SSID, WPA3/2/Açık, sinyal, hız, gizli honeypot, risk).
- `wifi connect <no>` → yeni ağ, risk −12; honeypot ise +35.
- `vpn up` → risk −8; `ids` → risk/detect/honeypot durumu.

### 12.5 Yeni host ve görevler
13 host (mail, kamera, yazıcı, k8s, NAS, otel PMS dahil), 8 görev.
`hydra`, `sqlmap`, `smb`, `snmpwalk`, `graph`, `hosts`, `creds`, `loot`, `hint` komutları.

Test: update → güvenlik 65; zincir + `sudo -i` (root istemi); h4/h5/h6/h7/h8 tamam; editör kaydı VFS'e yazıldı; konsol hatası yok.


---

## 13. Yetenek ağacı ve hedef siteler (v2.0)

- **12 dal, 33 düğüm**, her düğümde saldırı + savunma notu.
- Başlangıç 3 puan; görev başına +1 (tier≥3: +2).
- **Komut kapıları**: sqlmap→Enjeksiyon, smb→SMB, kube→K8s, wifi→Kablosuz, exfil→Sızdırma…
- **Gerçekçi siteler**: gov.wyrm (e-Devlet, IDOR), meridyenbank.com (SQLi), egehastane.gov (IDOR), kampus.wyrm.edu (.git), coretek.local/admin (upload), hepsi giriş formlu.
- Terminal: benzer komut önerisi, eksik beceri bildirimi, kullanım örneği.


---

## 14. İz sürme, IRC, sınavlar (v2.1)

- **Trace**: risk %100 → 30 sn (ghostline ile 40) kırmızı bant; logwipe/vpn/wifi ile düşür; süre biterse para −%30, rep −300, seviye −1.
- **IRC**: 5 NPC, güven 0–100, güven ≥60 ittifak; ödeme/rep/trace/ceza avantajları.
- **Sınav**: 12 dal için birer soru; doğru cevap +1 beceri puanı.


---

## 15. Rehber ve başarımlar (v2.2)

- **Sıradaki Adım kartı**: duruma göre otomatik güncellenen görev/komut; tıkla → terminale yaz.
- **İlk tur**: update → accept → portscope → report; adım başına +40 rep.
- **8 başarım**, sayaç kartta.
- 
ext ve guide komutları; 90 sn hareketsizlikte dürtme.


---

## 16. Ses, titreşim, prestij (v1.1)

- **Ses**: WebAudio synth (tuş, başarı, hata, alarm, boot), dosyasız.
- **Titreşim**: alarm/başarı/hata desenleri; ayarlardan kapatılabilir.
- **Prestij**: ORACLE sonrası yeni kimlik; görevler sıfırlanır, beceriler korunur, ödül +%10/prestij.


---

## 17. İttifak görevleri, kariyer (v1.2)

- Her NPC için ittifak sonrası özel görev (koşul + ödül, tek sefer).
- career komutu ve Ayarlar > KARİYER vitrini.
- Trace sırasında duvarkağıdı sarsıntısı (pencereler sabit).


---

## 18. Yeni kurumlar, canlı IRC, prestij geçmişi (v1.3)

- 12 kurum: sağlık zinciri, KOBİ ERP, üniversite API (BOLA) eklendi.
- IRC kanalında NPC'ler 18 sn'de bir konuşur.
- Prestij geçmişi kaydı ve career çıktısı.


---

## 19. 15 kurum, prestij grafiği, ortam sesi (v1.4)

- Sınav, belediye API, lojistik API eklendi; toplam 15 hedef.
- career blok grafikli prestij geçmişi.
- IRC NPC diyalogları ve 55 Hz ortam uğultusu (ayardan kapatılabilir).
- Site çözümleme artık büyük/küçük harf duyarsız.


---

## 20. 18 kurum, ortak görev, siren (v1.5)

- İhale, laboratuvar, otogar eklendi (18 kurum).
- Ayarlarda grafiksel prestij bar kartı.
- 2+ ittifakla açılan ortak görev (₿2.500).
- Risk >60 iken periyodik siren sesi.


---

## 21. Windows sürümü (v1.5.0)

- Electron 33 tabanlı masaüstü uygulaması.
- Kurulum: dist/win/WYRM OS Setup 1.5.0.exe (71 MB).
- Kurulumsuz: dist/win/WYRM-OS-1.5.0-win64.zip (113 MB).
- F11 tam ekran, Ctrl+Shift+I devtools, veri %APPDATA%\\wyrm-os.
- Kurulum ve exe smoke testi geçti.


---

## 22. 21 kurum, NPC paslama, erişilebilirlik (v1.6)

- Vergi, noter, emlak eklendi; 21 kurum.
- İttifak görevi sonrası NPC, işi başka NPC ye paslıyor (+8 güven).
- Klavye erişilebilirliği: tabindex, Enter/Space, Escape, focus halkası, reduced-motion.
- Windows paketi 1.6.0 ile senkronlandı.


---

## 23. Kayıt v3, görev günlüğü, savunma (v1.7)

- Kayıt şeması v3 + otomatik göç; dışa/içe aktarma (metin + dosya).
- Görev Günlüğü uygulaması ve logbook komutu.
- Savunma modu: defense start/scan/patch/log, mavi takım bandı ve ödüller.
- Android 1.7.0 (135.9 KB) ve Windows 1.7.0 paketleri.


---

## 24. Perde II, rakip AI, harita (v1.8)

- m12 Kopru, m13 Kamera Agi, m14 Sizinti Zinciri (toplam 14 gorev).
- Rakip razor: guc yarisi, 
ival challenge, odul/ceza.
- Ag haritasi: 12 hedef, durum renkleri, tikla-tara.
- Android 1.8.0 (138.2 KB) ve Windows 1.8.0 paketleri.


---

## 25. Perde II finali + ekonomi (v1.9)

- m15 Baskin, m16 Kapanis; toplam 16 gorev.
- Ekonomi: gunluk 220 TL gider, donanim dayanikliligi, repair.
- Kargo, telekom, enerji ile 24 kurum.
- Android 1.9.0 (140.1 KB) + Windows 1.9.0.


---

## 26. Perde III + 3 final + 24 sinav (2.0.0-rc1)

- m17-m20 Perde III; m21/m22/m23 uc final, birbirini kilitler.
- Her dalda 2 sinav (toplam 24), +2 puan/dal.
- Prestij zaman cizelgesi tarihli.
- Android 2.0.0-rc1 (141.4 KB) + Windows 2.0.0-rc1.
