# WYRM OS 6.0 — Geliştirme Planı

> Çıkış noktası: v5.0.x. v5 hikâye katmanını ve global kimliği getirdi; v6 **derinlik, sonuç ve yayın olgunluğu** sürümü olacak.
> Bu plan; mevcut durum, teknik borç, iş akışları, sprint takvimi, kabul kriterleri ve yayın kontrol listesini içerir.

---

## 1. Mevcut durum (v5.0.x)

| Alan | Durum |
|---|---|
| Platform | Android APK/AAB + Windows Setup/ZIP |
| Kayıt | v5 (`wyrm.save.v5`), v4→v5 göç |
| İçerik | 43 görev, 12 bölümlük ana hikâye, 5 final, 24 kurum, 33 beceri |
| Dünya | 6 bölge, 40 şirket, 120 NPC, 10 rakip WYRM |
| Sistemler | şehir, borsa, soygun, karanlık ağ, script, 0-day, üs, sezon |
| Dil | TR arayüz + EN çeviri katmanı (`trmap1..6`) |
| Kimlik | Global ASCII nickler (KAIROS, KORO, LYRA, RIVET, VERA) |
| Test | Playwright botları + manuel cihaz testi |

### Tespit edilen sorunlar

1. **Tekrar hissi:** görevlerin çoğu aynı “tara → exploit → shell → loot” fiil zinciri.
2. **Seçim derinliği:** yaklaşım seçimi var ama sonuçları sınırlı; gerçek bedel/alternatif yok.
3. **İçerik geniş ama sığ:** 40 şirket/120 NPC’nin çoğu dekoratif.
4. **Teknik borç:** runtime çeviri (DOM observer), asset önbelleği, ekran görüntüsü boru hattı, dağınık testler.
5. **Yayın hazırlığı:** mağaza metni/ekran görüntüleri/trailer ve mağaza içi tutarlılık eksik.
6. **Denge:** ekonomi ve risk ödülleri beta oynanışına göre ayarlı değil.

---

## 2. v6 tezi

> **“Daha az sistem, daha çok sonuç.”**

v6’da yeni sistem eklemek yerine mevcut sistemleri **anlamlı seçim** ve **kalıcı sonuç** etrafında derinleştireceğiz. Oyuncu 10. saatte de “bir iş daha” demeli; bunun için her operasyonun farklı çözümü, her kararın görünür bedeli olmalı.

### Tasarım ilkeleri

- **Seçim > içerik:** her hedefe en az 2 gerçek yol.
- **Sonuç > ödül:** para değil, dünya durumu değişsin.
- **Az ama öz:** 12 el yapımı bölüm, 60 derin storylet.
- **Açıklanabilir AI:** oyuncu nedenini görebilsin.
- **Global kimlik:** ASCII nickler, TR cümleler.
- **Çevrimdışı:** ağ isteği yok, telemetri yok.

---

## 3. İş akışları (workstreams)

### A. Operasyon 2.0 — çekirdek derinlik

Her operasyon 4 aşama:

1. **İstihbarat:** 2–3 ipucu; eksik bilgiyle karar.
2. **Plan:** yaklaşım (teknik / sosyal / fiziksel) + ekip + araç.
3. **Uygulama:** deterministik beceri kontrolü (puzzle/sıra/telefon), RNG değil.
4. **Kaçış ve sonuç:** ısı, haber, yama, ilişki, ekip sadakati.

**Kabul kriterleri**
- 12 operasyonun her biri en az 3 farklı yolla bitirilebilir.
- Aynı operasyon 2. oynayışta farklı sonuç üretir.
- Başarısızlık yeni yol açar (hapishane/kaçış), oyunu bitirmez.

### B. Antagonist 2.0 — KAIROS / KORO / ORACLE-9

- **KAIROS:** iş veren, geçmişi bilir; teklifleri reddedilebilir.
- **KORO:** nemesis; hafıza tutar, hamlelerine göre karşılık verir.
- **ORACLE-9:** şehir AI’sı; finalde taraf seçimi.
- Oyuncu profili: TTP parmak izi, tanınma göstergesi, karşı önlemler.
- **Mahkeme:** yakalanınca avukat/kanıt/ceza; itibar ve final etkisi.

**Kabul**
- KORO 3 farklı oyuncu davranışına 3 farklı tepki verir.
- Tanınma paneli “neden” gösterir.

### C. Ekip ve Üs 2.0

- 3 isimli ekip (LYRA, RIVET, VERA): yetenek, sadakat, kişisel yay.
- Görev atama; yaralanma/ölüm; ihanet.
- Üs ızgarası enerji/soğutma ile operasyon lojistiği.
- Asenkron baskınlar; savunma kurulumu.

**Kabul**
- Ekip üyesi kaybı sonraki operasyonların çözümünü değiştirir.
- Enerji aşımı operasyonu engeller.

### D. Dünya ve Sezon 2.0

- 6 bölge kontrolü; devriye/CCTV/sokak güvenliği.
- Fraksiyon savaşı; seçim/baskın/ifşa olayları.
- 8 haftalık sezon: dünya tohumu, mutator, yerel skor.
- NG+ hayaleti; eski görev gücü.

**Kabul**
- Bölge kontrolü somut avantaj/dezavantaj üretir.
- Sezon sonu skor tablosu ve özet.

### E. İçerik ve Anlatı

| İçerik | v5 | v6 |
|---|---|---|
| Ana bölüm | 12 | **12 (yeniden yazılmış, dallı)** |
| Storylet | 0 | **60** |
| Görev | 43 | **50 (12 ana + 38 yan)** |
| Final | 5 | **5 (daha derin epilog)** |
| Kurum | 24 | **30** |
| NPC | 120 | **120 (24 isimli)** |
| Beceri | 33 | **40** |
| Sınav | 24 | **30** |

**Kabul**
- Ana hikâye 6–8 saatte biter; yan içerik 20+ saat.
- Her perde en az 2 doruk noktası.

### F. Teknik ve Yayın

- **Save v6** + göç; deterministik simülasyon; seed’li tick.
- **İçerik JSON pipeline:** görev/site/storylet verisi koddan ayrılır.
- **Build-time i18n:** runtime DOM çevirisi yerine derleme sırasında TR/EN paketleri.
- **Asset pipeline:** hash’li dosya adları (önbellek sorunu biter), otomatik ekran görüntüsü.
- **Test matrisi:** unit + Playwright + save göç + performans + i18n audit.
- **Yayın:** Play Console, data safety, içerik derecelendirmesi, 8 ekran görüntüsü, 30 sn trailer.

**Kabul**
- APK < 350 KB, açılış < 2 sn, heap < 25 MB, tick < 8 ms.
- EN’de 0 Türkçe karakter (isimler ASCII).
- Save v5→v6 göç testi.

---

## 4. Sprint takvimi (12 hafta)

| Sprint | Hafta | Çıktı | Kabul |
|---|---|---|---|
| S0 | 1 | Dondurma + temizlik: eski kod/asset, ölçüm tabanı | Build yeşil, audit 0 |
| S1 | 2 | Save v6 iskeleti + göç | v5→v6 testi |
| S2 | 3 | Operasyon 2.0 prototipi (1 bölüm, 3 yol) | Oynanabilir |
| S3 | 4 | İstihbarat/plan UI + beceri kontrolü | 3 yol testi |
| S4 | 5 | Antagonist profili + tanınma paneli | KORO tepkileri |
| S5 | 6 | Ekip atama/sadakat/ölüm | Ekip testi |
| S6 | 7 | Üs lojistiği + baskın | Enerji testi |
| S7 | 8 | Bölge kontrolü + sezon | Harita testi |
| S8 | 9 | 12 bölümün dallandırılması | 2 oynayış farkı |
| S9 | 10 | 60 storylet + 30 site | İçerik audit |
| S10 | 11 | Build-time i18n + asset pipeline | EN 0 karakter |
| S11 | 12 | Denge, performans, mağaza paketi | Yayın kontrolü |

> Genel sürüm: **6.0.0** (iç kapılar M1–M4; dışarıya tek sürüm).

---

## 5. Teknik mimari

```
core/        save, i18n, window manager, events
sim/         city, npc, economy, seasons, director
systems/     missions, skills, trace, defense, bank, server, empire
content/     missions/*.json, sites/*.json, storylets/*.json
ui/          apps, components
tools/       bots, screenshot, balance, i18n build
```

### Save v6

```
S = {
  schema: 6, meta: { seed, season, version },
  player: { nick, faction, profile, deadman },
  city: { districts, companies, npcs, events, news },
  npc2: { memory, relations },
  econ: { holdings, heist, auction },
  dark: { vpn, threads, market },
  script: { files, runs }, zero: { done },
  hide2: { grid, raidWins },
  story: { phase, ep, clues, crew, ending },
  season: { week, score, mutators, ghost }
}
```

### İçerik pipeline

- `content/*.json` → build script → `content.bundle.js`.
- Şema doğrulama; eksik alan = build hatası.
- TR/EN anahtarları yan yana; çeviri zorunlu.

### i18n

- Kaynak: `tr.json`, `en.json`.
- Build: `i18n.bundle.js`; runtime sadece `t(key)`.
- Audit: `tools/audit_i18n.mjs` → 0 eksik anahtar.

---

## 6. Test ve QA

| Test | Kapsam | Sıklık |
|---|---|---|
| `unit` | save, ekonomi, hasar | her commit |
| `alpha_bot` | 11 görev akışı | her PR |
| `v6_ops_bot` | 12 operasyon × 3 yol | günlük |
| `save_bot` | v5→v6 göç | her PR |
| `i18n_audit` | TR/EN eksik anahtar, TR karakter | her PR |
| `perf_bot` | tick/heap/fps | haftalık |
| `shot_bot` | ekran görüntüleri (hash’li ad) | her sürüm |
| manuel | Android 36 + Windows | her sürüm |

**Yayın kapısı:** tüm botlar yeşil + 0 audit + cihaz testi + mağaza kontrolü.

---

## 7. Yayın kontrol listesi

- [ ] versionCode 600 / versionName 6.0.0
- [ ] APK + AAB imzalı; Windows Setup + ZIP
- [ ] SHA256SUMS
- [ ] Play Console: açıklama, data safety, içerik derecelendirmesi
- [ ] 8 ekran görüntüsü (TR/EN), feature graphic, 30 sn trailer
- [ ] Gizlilik politikası + kullanım şartları
- [ ] README + docs güncel (v6)
- [ ] Release notu + tag + GitHub release
- [ ] Android 36 cihaz testi + Windows smoke

---

## 8. Ölçüm (çevrimdışı)

- Oturum süresi (hedef 25+ dk).
- “Bir iş daha” oranı (playtest anketi %70+).
- İlk perdeyi bitirme (%60+).
- Farklı fiil kullanımı (operasyon başına 3+).
- Çökme/hatasız oturum (%99,5).
- APK boyutu, açılış, tick.

---

## 9. Riskler

| Risk | Etki | Azaltma |
|---|---|---|
| Kapsam şişmesi | Gecikme | Sprint başına içerik dondurma |
| Derinlik yerine içerik | Tekrar | Operasyon prototipi önce |
| İçerik yazımı | Yetişmez | Storylet şablonu + veri |
| i18n borcu | Tutarsızlık | Build-time zorunlu |
| Asset önbelleği | Eski görsel | Hash’li adlar |
| Denge | Oynanış | `balance_sim` + playtest |

---

## 10. İlk 10 iş (hemen)

1. Eski asset/kod temizliği + ölçüm tabanı.
2. Save v6 şeması ve göç.
3. Operasyon 2.0 veri modeli.
4. Bir bölümü 3 yolla prototiple.
5. İstihbarat/plan UI.
6. KORO hafıza/profil.
7. Ekip atama.
8. Build-time i18n.
9. Hash’li asset + screenshot botu.
10. Mağaza metni ve görselleri.

---

## 11. Yapılmayacaklar

- Online/multiplayer, bulut LLM, gerçek ağ isteği.
- 3D motor, reklam/enerji/pay-to-win.
- Sonsuz prosedürel içerik (kalite yerine hacim).
- Türkçe cümlelerde zorunlu ASCII (yalnızca isimler global).

---

## 12. Kapanış

v6’nın başarısı “kaç sistem var” değil, **oyuncunun kaç farklı hikâye anlatabildiği** olacak. Hedef: aynı oyunu iki kez oynayan iki oyuncunun farklı sonlar ve farklı şehirler görmesi.
