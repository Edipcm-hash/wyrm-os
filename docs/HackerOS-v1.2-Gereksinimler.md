# WYRM OS — v1.2 Gereksinimler

> `HackerOS-Yol-Haritasi.md` + `HackerOS-v1.1-Kararlar.md` üzerine eklenen son gereksinimler.

## 1. Yeni gereksinimler

| # | Gereksinim | Uygulama |
|---|---|---|
| 1 | **Yatay (landscape)** oynanacak | Tüm UI 16:9; dikeyde "cihazı çevir" ekranı |
| 2 | **Gerçek masaüstü**: görev çubuğu, başlat menüsü, her şey tıklanabilir | Alt görev çubuğu + başlat menüsü + arama + sistem tepsisi + pencere yönetimi |
| 3 | **Sadece TR + EN** | `i18n.js`, dil düğmesi (tepside), kayıt dil bilgisi |
| 4 | **Süreli hack işlemleri** (site/cihaz/modem/sunucu/PC); zorlaştıkça süre artar | İş kuyruğu: keşif → erişim → sızdırma; süre = zorluk × taban |
| 5 | **Gerçekçi boot**, 10 sn+, yüzlerce satır | BIOS → kernel → systemd (~240 satır), 10–13 sn, atlanabilir |
| 6 | **Playbook klasörü** (masaüstünde) | `/playbook` uygulaması: 7 doküman, arama |
| 7 | **AI danışman** (playbook içinde) | Bağlama duyarlı ipuçları; çözümü vermez, yön verir |
| 8 | **Gerçeklik > dosya boyutu** | 2 GB'a kadar kabul; ses/doku/video varlıkları sonra |

## 2. Süre modeli

```
süre = taban(zorluk) × araç_çarpanı × (1 − seviye_bonusu)
```

| İş | Zorluk | Taban süre | Aşamalar |
|---|---|---|---|
| Port keşfi (modem/PC) | 1 | 12 sn | keşif %100 |
| Web dizin keşfi | 2 | 20 sn | keşif %60, erişim %40 |
| Wi-Fi handshake | 2 | 24 sn | keşif %50, kırma %50 |
| Kimlik doğrulama | 3 | 40 sn | keşif %30, erişim %50, sızdırma %20 |
| Sunucu sızma | 4 | 75 sn | keşif %25, erişim %45, sızdırma %30 |
| Kurumsal ağ | 5 | 120 sn | 3 aşama + iz temizleme |

- İşler arka planda sürer; masaüstünde başka şey yapılabilir.
- İptal: ilerleme kaybı + kısmi ısı.
- Başarısızlık: araç seviyesi düşükse %5–15 ihtimal → ısı artar, tekrar denenir.

## 3. Boot içeriği (gerçekçi)

- ~240 satır: BIOS/UEFI, kernel (memory map, ACPI, SMP, PCI, USB, SCSI, EXT4), systemd (Started/Mounted/Reached), ağ, Tor, güvenlik.
- Satır başına 20–40 ms; segment aralarında 120 ms duraklama; toplam 10–13 sn.
- Gerçekçi ayrıntı: `[FAILED]` + otomatik `[ OK ]` tekrarı, zaman damgaları, `tty1`.
- Atlama: 1.5 sn sonra "atla" ipucu; dokun/ESC.

## 4. Playbook içeriği

```
/playbook
  00-baslangic.md
  01-terminal.md
  02-ag-temelleri.md
  03-araclar.md
  04-gorevler.md
  05-isi-ve-iz.md
  06-guvenlik-ve-etik.md
  99-sozluk.md
```

AI danışman: oyun durumunu okur (görev, ısı, açık araçlar) ve **3 kademeli ipucu** verir:
1. yön ("önce hedefi tara"),
2. komut ("`job start recon 10.20.4.11`"),
3. tam adım + ilgili playbook sayfası.

## 5. Ek öneriler (bu sürüm için)

- **Conky paneli**: sağ üstte CPU/RAM/ısı/ağ; gerçek sistem monitörü hissi.
- **Görev çubuğu rozetleri**: çalışan iş sayısı, okunmamış posta.
- **Başlat menüsünde arama**: uygulama + playbook dokümanı arar.
- **Pencere hatırlama**: boyut/konum kaydı (sonraki sürüm).
- **Klavye kısayolları**: `Ctrl+K` terminal, `Ctrl+M` posta, `Esc` menü kapat.
- **Dil değişimi anında**: kayıt + yeniden yükleme.
- **İş bildirimleri**: tamamlanınca tepside bildirim + ses.
- **"Gerçekçi" ayrıntı**: terminalde `sudo`, `man`, `history`, `ps`, `top` çıktıları.
- **Yatayda dikey uyarı**: telefon çevrilene kadar oyun başlamaz.
