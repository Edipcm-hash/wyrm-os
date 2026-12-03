# WYRM OS — Çeviri Durumu (TR/EN)

## Özet

- **TR**: oyunun ana dili; tüm içerik özgün.
- **EN**: arayüz + tüm oyun içi metinler (görevler, siteler, beceriler, terminal çıktısı, IRC, savunma, ekonomi) İngilizceye çevrildi.
- Denetim: 58 kurum sayfası, 17 uygulama ve terminal komutları tarandı → **Türkçe karakter içeren metin: 0**.

## Nasıl çalışıyor?

1. **Statik UI**: `i18n.js` içindeki `I18N.tr` / `I18N.en` sözlükleri (menüler, düğmeler, ayarlar).
2. **İçerik sözlüğü**: `i18n.trmap.js` (~860 dize), `i18n.trmap2.js` (kalanlar), `i18n.content.js` (görev/beceri/IRC metinleri, 234 dize).
3. **Çalışma zamanı katmanı**: `i18n.runtime.js` — `LANG=en` iken DOM metin düğümlerini, `placeholder/title/aria-label` niteliklerini ve `<pre>` bloklarını çevirir; dinamik terminal satırları için kelime/ek sözlüğü vardır.
4. Dil değişimi: **Ayarlar → dil/language** → sayfa yenilenir, `wyrm.lang` kaydedilir.

## Denetim yöntemi

```bash
node tools/audit_en.mjs        # uygulamalar + komutlar + 5 site
node tools/_audit_sites.mjs    # 58 kurum sayfası
node tools/_collect_residual.mjs
```

Her tarama, `LANG=en` ile sayfadaki metin düğümlerinde Türkçe karakter arar; kalanlar sözlüğe eklenir.

## Bilinen sınırlar

- Çeviriler **makine destekli**; bazı cümlelerde dil bilgisi doğal olmayabilir (ör. "remove router ports" → "scan router ports" daha iyi olurdu).
- Özel adlar korunur (kurye, s0bek, razor, Coretek, yer adları).
- Teknik terimler (port, shell, SMB, kube) İngilizce bırakıldı — oyunun terminolojisi.
- TR modunda hiçbir değişiklik yok.

## Sürüm

- `1.0.1` — EN katmanı ilk kez tam kapsamlı.
- APK: 178.6 KB (sözlükler dahil).
