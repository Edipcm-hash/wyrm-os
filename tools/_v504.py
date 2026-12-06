import io, os, glob

root = r"C:\Users\Administrator\Desktop\WYRM-OS"

# 1) masaüstü ikonları kırmızı ton
p = root + r"\prototype\css\style.css"
s = io.open(p, encoding="utf-8").read()
s = s.replace(".dicon:hover{border-color:rgba(124,255,178,.25);background:rgba(124,255,178,.05)}",
              ".dicon:hover{border-color:rgba(210,74,74,.35);background:rgba(210,74,74,.06)}")
s = s.replace(".dicon .g{font-size:24px;line-height:1;color:var(--txt);text-shadow:0 0 12px rgba(124,255,178,.5)}",
              ".dicon .g{font-size:24px;line-height:1;color:#d24a4a;text-shadow:0 0 12px rgba(210,74,74,.55)}")
s = s.replace(".dicon .l{font-size:10px;color:var(--txt-soft);text-align:center;letter-spacing:.02em}",
              ".dicon .l{font-size:10px;color:#c9a0a0;text-align:center;letter-spacing:.02em}")
s = s.replace(".dicon.folder .g{color:var(--amber)}", ".dicon.folder .g{color:#e06060}")
io.open(p, "w", encoding="utf-8").write(s)

# 2) SIRÇA -> KAIROS
files = glob.glob(root + r"\prototype\js\*.js") + [
    root + r"\README.md", root + r"\README.tr.md", root + r"\README.en.md"
] + glob.glob(root + r"\docs\*.md")
count = 0
for f in files:
    try:
        s = io.open(f, encoding="utf-8").read()
    except Exception:
        continue
    n = s.count("SIRÇA") + s.count("Sırça") + s.count("SIRCA")
    if not n:
        continue
    s = s.replace("SIRÇA", "KAIROS").replace("Sırça", "Kairos").replace("SIRCA", "KAIROS")
    io.open(f, "w", encoding="utf-8").write(s)
    count += 1
print("degisen dosya:", count)

# 3) geliştirme dokümanı
dev = """# WYRM OS — Geliştirme Rehberi

> Sürüm 5.0.4 · Android + Windows · tamamen çevrimdışı

## 1. Mimari

```
prototype/            oyunun tamamı (bağımlılık yok)
  index.html          boot / auth / desktop iskeleti
  css/style.css       tema, CRT, uygulama stilleri
  js/
    core*.js          boot, pencere yöneticisi, olaylar
    app.js            kayıt (save), masaüstü, uygulamalar
    missions.js       43 görev, 5 final, sözleşmeler
    skills.js         12 dal / 33 düğüm / 24 sınav
    sites.js          24+ kurum sitesi, tarayıcı, CAPTCHA
    risk.js           iz sürme, yakalanma, polis baskını
    defense.js        mavi takım modu
    irc.js            NPC ittifakları
    economy.js        günlük gider, dayanıklılık
    bank.js           kasa
    server.js         özel sunucu + WRC madenciliği
    wyrms.js          10 rakip WYRM
    expansion.js      Wi-Fi, kargo, phishing, imparatorluk
    v4data.js         şehir/NPC üretimi
    v4.js             canlı şehir, borsa, soygun, dark web, script, üs
    v5story.js        Sıfırıncı Gece: 12 bölüm, seçim, finaller
    i18n*.js          TR/EN sözlükleri + runtime çeviri
android/              WebView kabuk (Gradle 8.14, AGP 8.13)
win/                  Electron 33 kabuk + electron-builder
tools/                Playwright testleri ve üretim scriptleri
docs/                 tasarım, sürüm, oynanış belgeleri
```

## 2. Kayıt (Save)

- Anahtar: `wyrm.save.v5` · şema **5**.
- Eski anahtarlar: v4/v3/v2/v1 otomatik göç.
- Kritik alanlar: `nick, pass, money, rep, heat, ms, city, econ, dark, script, zero, hide2, season, story`.
- `saveSoon()` 800 ms debounce; `pagehide` yalnızca profil varsa yazar.
- Dışa/içe aktarma: Ayarlar → JSON.

## 3. Oyun döngüleri

| Katman | İçerik |
|---|---|
| Anlık | terminal komutu, tarayıcı, cevap/seçim |
| Oturum | görev, operasyon, soygun, 0-day |
| Uzun | şehir tick'i, sezon, prestij, hikâye |

## 4. Test matrisi

| Bot | Kapsam |
|---|---|
| `alpha_bot.mjs` | 11 görev uçtan uca |
| `fuzz_bot.mjs` | 70 rastgele komut, invariant |
| `test_v5.mjs` | açılış, 12 bölüm, 3 final |
| `test_v4*.mjs` | şehir, üs, ekonomi, mod |
| `test_30/alpha2/alpha4/5/beta1` | eski sürüm regresyonu |
| `perf_measure.mjs` | DOM/heap/FPS |

Komut: `node tools/test_v5.mjs` (Playwright).

## 5. Derleme

```bash
# Android
cd android
JAVA_HOME="C:\\Program Files\\Microsoft\\jdk-21..." gradle assembleRelease bundleRelease

# Windows
cd win
pnpm install
node node_modules/electron-builder/cli.js --win --x64
node ... # smoke: WYRM OS.exe --smoke
```

Çıktılar: `dist/WYRM-OS-*.apk`, `dist/win/WYRM OS Setup *.exe`, `dist/win/*-win64.zip`.

## 6. Performans bütçesi

- Açılış < 2 sn (boot animasyonu hariç), heap < 25 MB, 60 fps.
- Şehir tick'i < 8 ms; AI kararları 60 sn'de bir.
- APK < 300 KB (mevcut ~280 KB).

## 7. Yerelleştirme

- TR kaynak; EN `i18n.trmap*.js` + runtime `MutationObserver`.
- Yeni metin eklerken: Türkçe karakter içeren string → çeviri haritasına ekle.
- `test_en.mjs` / EN kapsam kontrolü: TR karakter sayısı.

## 8. Sürüm süreci

1. `android/app/build.gradle` versionCode/Name.
2. `win/package.json` version.
3. APK/AAB + Setup/ZIP derle.
4. `SHA256SUMS-<sürüm>.txt`.
5. `docs/RELEASE-<sürüm>.md`.
6. `git tag` + `gh release create`.
7. README sürüm ve ekran görüntüleri.

## 9. Tasarım ilkeleri

- Tamamen çevrimdışı; ağ isteği yok.
- Elle yazma; kopyala-yapıştır engeli.
- Her saldırının savunması görünür.
- Kalıcı sonuç: yama, haber, itibar, ekip.
- Hikâye omurga; sistemler et.
"""
io.open(root + r"\docs\GELISTIRME.md", "w", encoding="utf-8").write(dev)
print("dev doc ok")
