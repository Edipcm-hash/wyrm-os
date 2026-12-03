# WYRM OS — v1.8: Görev Ağacı ve Alpha Testi

> 11 katmanlı hikâye görevi + günlük prosedürel sözleşmeler + tutarlılık testleri.

---

## 1. Görev ağacı

| # | Görev | Tier | Katmanlar | Ödül | Kilit |
|---|---|---|---|---|---|
| m01 | İlk Kapı | 1 | port tarama → rapor | ₿250 · +120 | — |
| m02 | Sızıntı | 1 | tarama → dizin → hash → shell → exfil → rapor | ₿900 · +300 | m01 |
| m03 | Gözetim | 2 | tarama → snapshot → rapor | ₿450 · +180 | m02 |
| m09 | Yazıcı | 1 | tarama → durum sayfası → rapor | ₿300 · +100 | m02 |
| m04 | Posta Kutusu | 2 | tarama → hydra → shell → exfil → rapor | ₿600 · +220 | m03 |
| m05 | Veritabanı | 3 | tarama → SQL dump → rapor | ₿1.200 · +420 | m04 |
| m06 | Yedekler | 3 | tarama → SMB → shell → exfil → rapor | ₿1.500 · +520 | m05 |
| m07 | Otel | 4 | tarama → SMB → rapor | ₿1.800 · +600 | m06 |
| m08 | Küme | 4 | tarama → shell → token → rapor | ₿2.200 · +700 | m07 |
| m10 | Sessiz Çıkış | 5 | risk < %25 + 5 görev → rapor | ₿3.000 · +1.000 | m09 |
| m11 | **ORACLE** | 6 | matrix + db + k8s kanıtları → rapor | ₿5.000 · +2.000 | m10 |

**Toplam ödül:** ₿17.150 · +6.260 saygınlık (başlangıç 6.250/+4.820 → ~23.400/+11.080).

## 2. Katman mantığı

Her görev 3–6 adımdan oluşur ve her adım **farklı bir sistem** gerektirir:

| Katman | Gereken | Örnek |
|---|---|---|
| Keşif | `portscope` | m01 |
| Web | `dirhunter` + `curl` | m02 |
| Kripto | `hashmate` | m02 |
| Kimlik | `hydra` | m04 |
| Erişim | `ssh` | m02, m04, m06, m08 |
| Yetki | `sudo -i` / `kube` | m08 |
| Veri | `exfil` | m02, m04, m06 |
| Gözlem | `curl /snapshot.jpg` | m03 |
| SMB | `smb` | m06, m07 |
| SQL | `sqlmap` | m05 |
| Gizlilik | `risk < 25` | m10 |
| Sır | `matrix` | m11 |

## 3. Prosedürel sözleşmeler (döngü kırıcı)

Hikâye bittikten sonra oyun bitmez:
- `contracts` → her gün tarih tohumuyla **3 yeni sözleşme**.
- Türler: port raporu · dizin raporu · erişim kanıtı.
- Ödül host riskine göre ölçeklenir (₿120–₿1.000).
- Her gün farklı host ve ödül → tekrar hissi azalır.

## 4. "Asla döngüye girme" kuralları

1. Her görev **yeni bir komut veya yeni bir host** öğretir.
2. Aynı host iki farklı görevde farklı katmanla kullanılır (ör. coretek-web: web → hash → shell).
3. Görev sırası doğrusal değil: m09, m02'den sonra yan dal olarak açılır.
4. Hikâye sonrası günlük sözleşmeler + planlanan prestij (yeni kimlik).
5. Her tamamlanan görev wiki'ye yeni bir sayfa veya ipucu ekler.

## 5. Tutarlılık kuralları

- Ödeme yalnızca `report` ile, yalnızca tüm adımlar tamamsa.
- Görev kabulü tek aktif görevle sınırlı.
- Kilit açma: `req` tamamlanınca otomatik; çoklu yan dal desteklenir.
- Loot kaydı hem `S.hack.loot` hem sanal dosya sisteminde (`~/loot/`).
- Risk 0–100 aralığında; negatif olamaz.
- Para/saygınlık negatife düşmez.

## 6. Alpha testi (bot)

`tools/alpha_bot.mjs` — 11 görevin tamamını komutlarla oynar:

| Görev | Sonuç |
|---|---|
| m01–m11 | ✅ hepsi tamam |
| Para | 6.250 → **27.100** |
| Saygınlık | 4.820 → **12.300** |
| FBI listesi | `true` |
| Konsol hatası | yok |

`tools/fuzz_bot.mjs` — 70 rastgele komut:
- Değişmez ihlali: **0**
- Konsol hatası: **yok**

## 7. Beta kriterleri (henüz değil)

- [x] 11 görev tamamlanabilir
- [x] Rastgele komutlarda çökme yok
- [x] Ödeme/risk tutarlı
- [ ] Android APK + yatay kilit
- [ ] Ses
- [ ] Trace/risk sayacı (v1.4)
- [ ] IRC ittifakları
