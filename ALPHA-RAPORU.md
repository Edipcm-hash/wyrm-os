# ALPHA RAPORU — WYRM OS v1.8

> Beta tesliminden önce alpha'yı baştan sona botla oynadım. Sonuçlar aşağıda.

## 1. Ne eklendi

### Görev ağacı (11 hikâye görevi)
| # | Görev | Katmanlar | Ödül |
|---|---|---|---|
| m01 | İlk Kapı | tarama → rapor | ₿250 |
| m02 | Sızıntı | tarama → dizin → hash → shell → exfil → rapor | ₿900 |
| m03 | Gözetim | tarama → snapshot → rapor | ₿450 |
| m09 | Yazıcı | tarama → durum → rapor | ₿300 |
| m04 | Posta Kutusu | tarama → hydra → shell → exfil → rapor | ₿600 |
| m05 | Veritabanı | tarama → SQL dump → rapor | ₿1.200 |
| m06 | Yedekler | tarama → SMB → shell → exfil → rapor | ₿1.500 |
| m07 | Otel | tarama → SMB → rapor | ₿1.800 |
| m08 | Küme | tarama → shell → token → rapor | ₿2.200 |
| m10 | Sessiz Çıkış | risk < %25 + 5 görev → rapor | ₿3.000 |
| m11 | **ORACLE** | matrix + db + k8s → rapor | ₿5.000 |

- **Yan dal**: m09, m02'den sonra açılır (doğrusal değil).
- **Final**: ORACLE sonrası `onFbiList = true`, FBI listesi mesajı ve yeni wiki sayfası.
- **Hikâye sonrası**: `contracts` → her gün 3 yeni prosedürel sözleşme (döngü kırıcı).

### Ödeme ve kilit mantığı
- Ödeme yalnızca `report` ile ve yalnızca tüm katmanlar tamamsa.
- Aynı anda tek aktif görev.
- `req` tamamlanınca tüm uygun görevler açılır (çoklu dal).

## 2. Alpha test yöntemi

### `tools/alpha_bot.mjs`
11 görevin tamamını terminal komutlarıyla oynar, her adımda durumu okur.

**Sonuç:**
| Metrik | Değer |
|---|---|
| Tamamlanan görev | 11 / 11 |
| Para | 6.250 → **23.450** |
| Saygınlık | 4.820 → **10.980** |
| FBI listesi | `true` |
| Konsol hatası | **yok** |

### `tools/fuzz_bot.mjs`
70 rastgele komut (yanlış argüman, olmayan host, geçersiz pencere, rastgele `ssh`, `exfil`, `contract`…).

**Sonuç:** değişmez ihlali **0**, konsol hatası **yok**.
Kontrol edilen değişmezler: para ≥ 0, saygınlık ≥ 0, 0 ≤ risk ≤ 100, aktif görev geçerli.

## 3. Alpha'da bulunan ve düzeltilen mantık hataları

| Hata | Belirti | Düzeltme |
|---|---|---|
| SMB adımı tanınmıyordu | m06/m07 "SMB paylaşımlarını listele" tamamlanmıyordu | `stepDone`'a `smb` eklendi, `H.smb[ip]` kaydı |
| Kilit grafiği tek dal | m09 hiç açılmıyordu | `req` tamamlanınca tüm uygun görevler açılıyor |
| Çift ödeme | Eski otomatik görevler + yeni görev sistemi birlikte ödüyordu | `missionDone` no-op, `EXT_CHECK` devre dışı |
| Terminal kapanınca fuzz kilitleniyordu | bot input bulamıyordu | bot terminali yeniden açıyor (oyun değil, test altyapısı) |
| Wiki penceresi tıklamayı engelliyordu | fuzz botu takılıyordu | bot diğer pencereleri kapatıyor |

## 4. Diğer testler (hepsi geçti)

| Test | Sonuç |
|---|---|
| `test_job.mjs` | iş → ödeme ✔ |
| `test_systems.mjs` | neofetch, dosya, router, satın alma, uyumluluk ✔ |
| `test_hack.mjs` | zincir + Matrix ✔ |
| `test_os2.mjs` | update, güvenlik, sudo, IDE ✔ |
| `shoot.mjs` | 30 ekran görüntüsü, hata yok ✔ |

## 5. Beta için kalanlar

- [ ] Android APK (Capacitor) + yatay kilit
- [ ] Ses (klavye, fan, bildirim)
- [ ] Trace/risk sayacı (v1.4 tasarımı)
- [ ] IRC ittifakları
- [ ] Prestij döngüsü (yeni kimlik)

**Durum:** alpha oynanabilir ve test edildi; beta için paketleme + ses kaldı.
