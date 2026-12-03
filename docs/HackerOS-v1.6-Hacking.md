# WYRM OS — v1.6: Derin Hacking Katmanı

> Gerçek bir pentest akışını taklit eden, araçları birbirine bağlayan dikey dilim.
> Amaç: oyuncu "PC başındaymış" hissi. Her komut bir sonrakinin girdisini üretir.

---

## 1. Ağ modeli

Tek bir simüle ağ grafiği; bütün araçlar buradan okur.

| IP | Host | OS | Açık portlar | Not |
|---|---|---|---|---|
| `10.0.4.1` | ev-router | OpenWrt 23.05 | 22, 80, 443 | varsayılan `root:admin` |
| `10.0.4.23` | operator-pc | WyrmOS 2.4 | 22, 8080 | kendi makinemiz |
| `10.20.4.11` | coretek-router | RouterOS 7.11 | 22, 80, **8080** | varsayılan parola |
| `10.20.4.23` | coretek-web | Debian 11 | 22, 80, 443, 3306 | `/backup/users.db` |
| `10.20.4.50` | coretek-db | Ubuntu 22.04 | 22, 3306 | zayıf MySQL |
| `172.16.5.10` | hilton-ap | AirOS 8.7 | 80, 443 | otel ağı |
| `10.13.37.1` | ??? | unknown | **1337** | gizli; Matrix |

Her host: `ports[]`, `creds[]`, `webPaths[]`, `files{}`, `risk`, `net`.
Keşif kalıcı: `S.hack.disc[ip]`, `paths`, `cracked`, `shells`, `loot`.

---

## 2. Zincir (birbirine bağlı)

```
netdiscover                  ağdaki hostları listeler
   └─ portscope 10.20.4.11   portları açar → Görev 01
        └─ curl :8080        admin panelini gösterir
             └─ ssh admin@…  varsayılan parola ile shell
                  └─ privcheck → sudo -i → root
                       └─ logwipe

dirhunter 10.20.4.23         /backup bulunur
   └─ curl /backup/users.db  hash'ler
        └─ hashmate <md5>    → password
             └─ ssh admin@…  shell
                  └─ cat /home/archive/leak.txt
                       └─ exfil … → ~/loot/ → Görev 02
                            └─ logwipe

matrix                       gizli host'u keşfeder
   └─ portscope 10.13.37.1  → 1337
        └─ curl :1337        → Beyaz Tavşan → Görev 03
```

**Bağımlılık kuralı:** her adım öncekinin çıktısını kullanır. Hash olmadan SSH, dizin olmadan hash, port olmadan dizin yok.

---

## 3. Terminal komutları (37)

| Kategori | Komutlar |
|---|---|
| Dosya | `ls, cd, pwd, cat, grep` (boru: `cat x | grep y`) |
| Sistem | `whoami, uname, date, ps, top, free, df, ifconfig, neofetch` |
| Ağ | `netdiscover, portscope, finger, traceroute, ping, whois` |
| Web | `curl, dirhunter, subscan` |
| Erişim | `ssh, privcheck, sudo -i` |
| Kripto | `hashmate, wordlist` |
| Görev | `exfil, logwipe, mission, jobs, job` |
| Diğer | `wiki, matrix, force, help, man, history, clear, exit` |

- **Uzak oturum**: `ssh` sonrası istem `admin@coretek-web:~$` olur; `exit` ile döner.
- **root**: `sudo -i` sonrası istem `root@… #` olur.
- **Boru**: `cat /var/log/auth.log | grep Failed`.

---

## 4. Sanal dosya sistemi

```
/etc/{hosts,passwd,resolv.conf,os-release}
/var/log/{auth.log,syslog}
/home/operator/{readme.txt,playbook/,targets/,loot/,notes/}
/opt/tools/README
```
Uzak host dosyaları: `/var/www/backup/users.db`, `/home/archive/leak.txt`, `/etc/firmware.notes`, `/root/whitepaper.txt`.
`exfil` gerçekten `~/loot/` altına kopyalar; dosya yöneticisinde görünür.

---

## 5. Wiki (fan wiki hissi)

- 16 makale, 6 kategori (Başlangıç, Ağ, Web, Kripto, Erişim, Görevler, Sırlar).
- Arama, topluluk notları (localStorage), "son düzenleme: ghostline".
- Görev çözümleri ve "Beyaz Tavşan" (spoiler) sayfası.
- `wiki` komutu uygulamayı açar.

---

## 6. Easter egg'ler

| Tetik | Sonuç |
|---|---|
| `matrix` | Ekranda yeşil yağmur + **WAKE UP, NEO...**; gizli host açılır |
| `curl http://10.13.37.1:1337` | "The Matrix has you… follow the white rabbit" |
| `force` / `sudo force` | "May the Force be with you." |
| Neofetch | **Guy Fawkes** ASCII maskesi + sistem bilgisi |

---

## 7. Görev zinciri

| ID | Ad | Ödül | Koşul |
|---|---|---|---|
| h1 | İlk Kapı | ₿250 · +120 | `10.20.4.11:8080` keşfi |
| h2 | Sızıntı | ₿900 · +300 | `leak.txt` exfil |
| h3 | Beyaz Tavşan | ₿2500 · +900 | Matrix host keşfi |

Test: zincir baştan sona çalıştırıldı → **6.250 → 9.900 ₿**, saygınlık **4.820 → 6.140**, üç görev de tamam, konsol hatası yok.

---

## 8. Genişleme planı (P3)

### 8.1 Host ve servis çeşitliliği
- 20+ host: web, db, mail, VPN, ICS/SCADA, kamera, yazıcı, NAS, Kubernetes.
- Servisler: SSH, HTTP(S), MySQL, Redis, SMB, FTP, RDP, MQTT, SNMP.
- Her servisin gerçekçi banner'ı ve zafiyet profili.

### 8.2 Araçların derinleşmesi
| Araç | Yetenek |
|---|---|
| PortScope | `-p`, `-sV`, `--fast`, UDP |
| DirHunter | wordlist seçimi, uzantı tahmini, recursive |
| HashMate | hash tipi tanıma, mask saldırısı, kural seti |
| RequestLab | header/parametre düzenleme, cookie, redirect |
| SQLSandbox | hata tabanlı / blind / union seçenekleri |
| ShellLink | anahtar dosyası, agent, tünel |
| PrivCheck | SUID, cron, sudo, kernel ipucu |
| LogWipe | hedefe özel log satırı silme |
| NetDiscover | ARP taraması, OS tahmini |

### 8.3 Bağlantı grafiği
Her araç çıktısı bir **veri düğümü** üretir (`hash`, `credential`, `path`, `banner`, `session`).
Araçlar bu düğümleri tüketir. Böylece "yüzlerce yöntem" aynı grafik üzerinde birleşir.

### 8.4 Gerçeklik detayları
- Komut geçmişi dosyaya yazılır (`~/.zsh_history`).
- Başarısız giriş denemeleri hedefte log bırakır; IDS riski artırır.
- Honeypot host'lar yanlış bilgi verir (sahte hash).
- Ağ kesintisi, yavaş bağlantı, DNS hatası gibi gerçekçi arızalar.

### 8.5 Wiki genişletme
- 60+ makale, ekran görüntüleri, komut örnekleri, "topluluk çözümü" oylaması.
- Oyuncu kendi çözümünü yazıp kaydedebilir (yerel).

---

## 9. Kabul kriterleri

1. Her komut gerçekçi çıktı üretir, hata mesajları anlamlıdır.
2. Zincir bağımlılıkları çalışır; atlanan adım hata verir.
3. `ssh`/`sudo` istem değişimi doğru.
4. `exfil` dosyayı gerçekten kopyalar, dosya yöneticisinde görünür.
5. Wiki aranabilir, notlar kalıcı.
6. `matrix` ve `force` çalışır.
7. Konsol hatası yok; üç görev tamamlanabilir.
