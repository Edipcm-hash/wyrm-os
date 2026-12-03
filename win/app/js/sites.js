/* WYRM OS — gerçekçi sahte siteler: devlet, banka, hastane, kampüs, admin panelleri */
'use strict';

(function () {
  const SITE = {};

  /* ---------- devlet portalı ---------- */
  SITE['gov.wyrm'] = {
    title: 'e-Devlet Kapısı',
    html: `<div class="site"><div class="url">https://gov.wyrm</div>
      <div class="gov-head"><div class="gov-logo">e-Devlet</div><div class="gov-sub">Kamu Hizmet Kapısı · v4.2</div></div>
      <p class="muted">Giriş için T.C. kimlik numarası ve şifre gerekir.</p>
      <form class="bw-form" data-login="gov" data-captcha="1"><label>T.C. Kimlik No<input name="u" autocomplete="off" placeholder="11 hane" /></label>
      <label>Şifre<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş Yap</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:14px">© 2026 T.C. Kamu Hizmetleri · <a data-go="gov.wyrm/robots.txt">robots.txt</a></p></div>`
  };
  SITE['gov.wyrm/robots.txt'] = {
    title: 'gov.wyrm/robots.txt',
    html: `<div class="site"><div class="url">https://gov.wyrm/robots.txt</div><pre class="raw">User-agent: *
Disallow: /doc/
Disallow: /admin/
# TODO: test kullanıcısı 12345678901 / Edevlet!2026 (kaldırılacak)
</pre></div>`
  };
  SITE['gov.wyrm/dash'] = {
    title: 'e-Devlet · Panel',
    html: `<div class="site"><div class="url">https://gov.wyrm/dashboard</div>
      <h2>Hoş geldiniz</h2><p class="muted">Kimlik: 12345678901 · Yetki: vatandaş</p>
      <div class="dash-grid">
        <a class="dash-card" data-go="gov.wyrm/doc/1042">Belge Sorgula #1042</a>
        <a class="dash-card" data-go="gov.wyrm/doc/1043">Belge Sorgula #1043</a>
        <a class="dash-card" data-go="gov.wyrm/admin">Yönetim Paneli</a>
      </div>
      <p class="muted" style="margin-top:12px">Not: belge numaraları sıralı ve yetki kontrolü yok gibi görünüyor.</p></div>`
  };
  SITE['gov.wyrm/doc/1042'] = {
    title: 'gov.wyrm · belge 1042',
    html: `<div class="site"><div class="url">https://gov.wyrm/doc/1042</div>
      <h2>Vatandaş Kaydı #1042</h2>
      <pre class="raw">Ad Soyad : A. Yilmaz
TC       : 98765432109
Adres    : ... (gizli)
Telefon  : 05** *** ** 41
Not      : IDOR — oturum sahibi bu belgeyi görmemeli.</pre>
      <p class="err">Bu sayfa yetki kontrolü olmadan açıldı.</p>
      <button class="bw-btn" data-act="gov-idor">Kanıtı al</button></div>`
  };
  SITE['gov.wyrm/admin'] = {
    title: 'gov.wyrm · admin',
    html: `<div class="site"><div class="url">https://gov.wyrm/admin</div><h2>Yönetim Paneli</h2>
      <p class="err">403 Forbidden — bu alan için yönetici yetkisi gerekir.</p>
      <p class="muted">İpucu: /admin/login deneyin. Varsayılan parola değiştirilmemiş olabilir.</p>
      <a data-go="gov.wyrm/admin/login">/admin/login</a></div>`
  };
  SITE['gov.wyrm/admin/login'] = {
    title: 'gov.wyrm · admin giriş',
    html: `<div class="site"><div class="url">https://gov.wyrm/admin/login</div><h2>Yönetici Girişi</h2>
      <form class="bw-form" data-login="govadm"><label>Kullanıcı<input name="u" autocomplete="off" placeholder="admin" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted">ipucu: kurulum sihirbazı varsayılanı admin / admin</p></div>`
  };

  /* ---------- banka ---------- */
  SITE['meridyenbank.com'] = {
    title: 'Meridyen Bank',
    html: `<div class="site"><div class="url">https://meridyenbank.com</div>
      <h2>Meridyen Bank · İnternet Şubesi</h2>
      <p class="muted">Müşteri girişi · 7/24</p>
      <form class="bw-form" data-login="bank" data-captcha="1"><label>Müşteri No<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px"><a data-go="meridyenbank.com/haber">Duyurular</a> · <a data-go="meridyenbank.com/api?kategori=1">API</a></p></div>`
  };
  SITE['meridyenbank.com/haber'] = {
    title: 'Meridyen Bank · duyuru',
    html: `<div class="site"><div class="url">https://meridyenbank.com/haber</div><h2>Duyuru</h2>
      <p>Planlı bakım 12.12.2026. API v1 kullanımdan kaldırılacak.</p>
      <p class="muted">API dokümanı: /api?kategori=1 · eski sürüm hâlâ açık.</p></div>`
  };
  SITE['meridyenbank.com/api?kategori=1'] = {
    title: 'Meridyen Bank · API',
    html: `<div class="site"><div class="url">https://meridyenbank.com/api?kategori=1</div><h2>API v1</h2>
      <pre class="raw">{"kategori":1,"ürünler":["vadesiz","altın","fon"]}</pre>
      <p class="muted">Parametre sayısal değil: ?kategori=1' OR '1'='1 deneyin.</p>
      <a data-go="meridyenbank.com/api?kategori=1' OR '1'='1">SQLi dene</a></div>`
  };
  SITE["meridyenbank.com/api?kategori=1' OR '1'='1"] = {
    title: 'Meridyen Bank · API (SQLi)',
    html: `<div class="site"><div class="url">https://meridyenbank.com/api?kategori=1' OR '1'='1</div><h2>SQL Hatası</h2>
      <pre class="raw">You have an error in your SQL syntax...
SELECT * FROM urunler WHERE kategori = 1' OR '1'='1

Dönen kayıtlar: 4.812 (tüm tablo)
admin:5f4dcc3b5aa765d61d8327deb882cf99</pre>
      <button class="bw-btn" data-act="bank-sqli">Kanıtı al</button></div>`
  };

  /* ---------- hastane ---------- */
  SITE['egehastane.gov'] = {
    title: 'Ege Hastanesi',
    html: `<div class="site"><div class="url">https://egehastane.gov</div>
      <h2>Ege Hastanesi · Hasta Portalı</h2>
      <p class="muted">Randevu ve tahlil sonuçları</p>
      <form class="bw-form" data-login="hosp"><label>Hasta No<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Doğrudan kayıt: /hasta/42</p></div>`
  };
  SITE['egehastane.gov/hasta/42'] = {
    title: 'Ege Hastanesi · hasta 42',
    html: `<div class="site"><div class="url">https://egehastane.gov/hasta/42</div>
      <h2>Hasta Kaydı #42</h2>
      <pre class="raw">Hasta   : B. Kaya
Tanı    : ...
Tahlil  : ...
Reçete  : ...
Not     : IDOR — hasta numarası sıralı, yetki kontrolü yok.</pre>
      <button class="bw-btn" data-act="hosp-idor">Kanıtı al</button></div>`
  };

  /* ---------- kampüs ---------- */
  SITE['kampus.wyrm.edu'] = {
    title: 'Kampüs Portalı',
    html: `<div class="site"><div class="url">https://kampus.wyrm.edu</div>
      <h2>WYRM Üniversitesi · Öğrenci Portalı</h2>
      <p class="muted">Ders kayıt · not görüntüleme</p>
      <form class="bw-form" data-login="campus"><label>Öğrenci No<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Not: site kökünde <a data-go="kampus.wyrm.edu/.git/config">.git</a> var gibi.</p></div>`
  };
  SITE['kampus.wyrm.edu/.git/config'] = {
    title: 'kampus · .git/config',
    html: `<div class="site"><div class="url">https://kampus.wyrm.edu/.git/config</div>
      <pre class="raw">[core]
  repositoryformatversion = 0
[remote "origin"]
  url = https://deploy:W1rm!2026@git.wyrm.edu/kampus.git</pre>
      <p class="err">Dağıtım kimliği kaynak kodda sızmış.</p>
      <button class="bw-btn" data-act="campus-git">Kanıtı al</button></div>`
  };

  /* ---------- coretek admin ---------- */
  SITE['coretek.local/admin'] = {
    title: 'Coretek · yönetim',
    html: `<div class="site"><div class="url">http://coretek.local/admin</div>
      <h2>Coretek Yönetim Paneli</h2>
      <p class="muted">Yüklenen dosyalar: /uploads</p>
      <form class="bw-form" data-login="coretek" data-captcha="1"><label>Kullanıcı<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted">ipucu: yedek dosyasında admin parolası var (users.db).</p></div>`
  };
  SITE['coretek.local/uploads'] = {
    title: 'Coretek · uploads',
    html: `<div class="site"><div class="url">http://coretek.local/uploads</div>
      <h2>Index of /uploads</h2><pre class="raw">shell.php   (12 KB)
backup.zip  (4.2 MB)
notes.txt   (2 KB)</pre>
      <p class="err">Yüklenen PHP dosyası çalıştırılabilir — upload filtresi yok.</p>
      <button class="bw-btn" data-act="coretek-upload">Kanıtı al</button></div>`
  };

  /* ---------- belediye ---------- */
  SITE['belediye.wyrm'] = {
    title: 'Belediye Portalı',
    html: `<div class="site"><div class="url">https://belediye.wyrm</div><h2>Belediye e-Hizmet</h2>
      <p class="muted">İmar sorgu · borç ödeme · dilekçe</p>
      <form class="bw-form" data-login="bel"><label>Vatandaş No<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">İmar kayıtları: /imar/88</p></div>`
  };
  SITE['belediye.wyrm/imar/88'] = {
    title: 'belediye · imar 88',
    html: `<div class="site"><div class="url">https://belediye.wyrm/imar/88</div><h2>İmar Kaydı #88</h2>
      <pre class="raw">Parsel   : 4210/12
Malik    : ... (gizli)
Ruhsat   : 2024/118
Not      : IDOR — kayıt numarası sıralı, yetki kontrolü yok.</pre>
      <button class="bw-btn" data-act="proof" data-file="belediye-imar-88.txt" data-rep="160">Kanıtı al</button></div>`
  };

  /* ---------- KOBİ ---------- */
  SITE['kobi.tekstil'] = {
    title: 'Tekstil KOBİ',
    html: `<div class="site"><div class="url">https://kobi.tekstil</div><h2>Tekstil A.Ş.</h2>
      <p class="muted">Kurumsal site · ürün kataloğu</p>
      <p>Yönetim: <a data-go="kobi.tekstil/.env">/admin</a> · <a data-go="kobi.tekstil/.env">.env</a></p></div>`
  };
  SITE['kobi.tekstil/.env'] = {
    title: 'kobi · .env',
    html: `<div class="site"><div class="url">https://kobi.tekstil/.env</div>
      <pre class="raw">APP_ENV=production
DB_HOST=10.20.4.50
DB_USER=coretek
DB_PASS=C0rek!2026
MAIL_FROM=info@kobi.tekstil</pre>
      <p class="err">Üretim ortam değişkenleri herkese açık.</p>
      <button class="bw-btn" data-act="proof" data-file="kobi-env.txt" data-rep="140">Kanıtı al</button></div>`
  };

  /* ---------- sigorta ---------- */
  SITE['sigorta.anadolu'] = {
    title: 'Sigorta Portalı',
    html: `<div class="site"><div class="url">https://sigorta.anadolu</div><h2>Anadolu Sigorta · Müşteri</h2>
      <form class="bw-form" data-login="sig"><label>Poliçe No<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Poliçe detay: /police/1001</p></div>`
  };
  SITE['sigorta.anadolu/police/1001'] = {
    title: 'sigorta · poliçe',
    html: `<div class="site"><div class="url">https://sigorta.anadolu/police/1001</div><h2>Poliçe #1001</h2>
      <pre class="raw">Sigortalı : ... (gizli)
TC        : ... (maskeli)
Teminat   : 2.400.000 TL
Not       : IDOR — poliçe numarası tahmin edilebilir.</pre>
      <button class="bw-btn" data-act="proof" data-file="sigorta-police-1001.txt" data-rep="200">Kanıtı al</button></div>`
  };

  /* ---------- lojistik ---------- */
  SITE['lojistik.hizli'] = {
    title: 'Hızlı Lojistik',
    html: `<div class="site"><div class="url">https://lojistik.hizli</div><h2>Hızlı Lojistik · Takip</h2>
      <p class="muted">Gönderi takip paneli · personel girişi</p>
      <form class="bw-form" data-login="loj"><label>Kullanıcı<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Takip: /takip/TR8842</p></div>`
  };
  SITE['lojistik.hizli/takip/TR8842'] = {
    title: 'lojistik · takip',
    html: `<div class="site"><div class="url">https://lojistik.hizli/takip/TR8842</div><h2>Gönderi TR8842</h2>
      <pre class="raw">Gönderici : ... (gizli)
Alıcı     : ...
Adres     : ...
Not       : IDOR — takip numarası sıralı.</pre>
      <button class="bw-btn" data-act="proof" data-file="lojistik-takip-TR8842.txt" data-rep="170">Kanıtı al</button></div>`
  };

  /* ---------- sağlık zinciri ---------- */
  SITE['saglikzinciri.com'] = {
    title: 'Sağlık Zinciri',
    html: `<div class="site"><div class="url">https://saglikzinciri.com</div><h2>Sağlık Zinciri Hastaneleri</h2>
      <p class="muted">Hasta portalı · tahlil ve rapor görüntüleme</p>
      <form class="bw-form" data-login="sag"><label>Hasta No<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Rapor: /rapor/7788</p></div>`
  };
  SITE['saglikzinciri.com/rapor/7788'] = {
    title: 'saglik · rapor',
    html: `<div class="site"><div class="url">https://saglikzinciri.com/rapor/7788</div><h2>Rapor #7788</h2>
      <pre class="raw">Hasta   : C. Demir
Tanı    : ...
Tahlil  : ...
Doktor  : ...
Not     : IDOR - rapor numarası sıralı, oturum kontrolü yok.</pre>
      <button class="bw-btn" data-act="proof" data-file="saglik-rapor-7788.txt" data-rep="190">Kanıtı al</button></div>`
  };

  /* ---------- üniversite API ---------- */
  SITE['kampus.wyrm.edu/api'] = {
    title: 'Kampüs API',
    html: `<div class="site"><div class="url">https://kampus.wyrm.edu/api</div><h2>Öğrenci API v2</h2>
      <p class="muted">Not sorgulama: /api/notlar?ogrenci=2026001</p>
      <pre class="raw">{"ogrenci":2026001,"notlar":[{"ders":"MAT101","not":88}]}</pre>
      <p class="muted">Yetki kontrolü yok gibi: numarayı değiştir.</p>
      <a data-go="kampus.wyrm.edu/api/notlar?ogrenci=2026002">2026002 dene</a></div>`
  };
  SITE['kampus.wyrm.edu/api/notlar?ogrenci=2026002'] = {
    title: 'kampüs · API 2026002',
    html: `<div class="site"><div class="url">https://kampus.wyrm.edu/api/notlar?ogrenci=2026002</div>
      <h2>Başka öğrencinin notları</h2>
      <pre class="raw">{"ogrenci":2026002,"ad":"...","notlar":[{"ders":"MAT101","not":94}]}
BOLA - nesne düzeyinde yetki kontrolü yok.</pre>
      <button class="bw-btn" data-act="proof" data-file="kampus-api-bola.txt" data-rep="220">Kanıtı al</button></div>`
  };

  /* ---------- KOBİ ERP ---------- */
  SITE['erp.kobi.tekstil'] = {
    title: 'KOBİ ERP',
    html: `<div class="site"><div class="url">http://erp.kobi.tekstil</div><h2>Tekstil ERP v3</h2>
      <form class="bw-form" data-login="erp"><label>Kullanıcı<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Faturalar: /fatura/145</p></div>`
  };
  SITE['erp.kobi.tekstil/fatura/145'] = {
    title: 'erp · fatura',
    html: `<div class="site"><div class="url">http://erp.kobi.tekstil/fatura/145</div><h2>Fatura #145</h2>
      <pre class="raw">Müşteri : ...
Tutar   : 84.500 TL
Vergi No: ...
Not     : IDOR - fatura numarası sıralı.</pre>
      <button class="bw-btn" data-act="proof" data-file="erp-fatura-145.txt" data-rep="210">Kanıtı al</button></div>`
  };

  /* ---------- sınav sistemi ---------- */
  SITE['sinav.kampus.wyrm.edu'] = {
    title: 'Sınav Sistemi',
    html: `<div class="site"><div class="url">https://sinav.kampus.wyrm.edu</div><h2>Kampüs Sınav Sistemi</h2>
      <form class="bw-form" data-login="sinav"><label>Öğrenci No<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Cevap anahtarı: /cevap/42</p></div>`
  };
  SITE['sinav.kampus.wyrm.edu/cevap/42'] = {
    title: 'sinav · cevap 42',
    html: `<div class="site"><div class="url">https://sinav.kampus.wyrm.edu/cevap/42</div><h2>Cevap Anahtarı #42</h2>
      <pre class="raw">Sınav   : MAT101 Final
Süre    : 90 dk
Cevaplar: 1-B 2-A 3-D 4-C ...
Not     : IDOR - cevap anahtarı öğrenci oturumuna açık.</pre>
      <button class="bw-btn" data-act="proof" data-file="sinav-cevap-42.txt" data-rep="230">Kanıtı al</button></div>`
  };

  /* ---------- belediye API ---------- */
  SITE['belediye.wyrm/api/borc?vatandas=1042'] = {
    title: 'belediye · API borç',
    html: `<div class="site"><div class="url">https://belediye.wyrm/api/borc?vatandas=1042</div><h2>Borç Sorgu API</h2>
      <pre class="raw">{"vatandas":1042,"borc":["su 420 TL","emlak 1.240 TL"]}</pre>
      <p class="muted">Numara sıralı; başka vatandaşı dene.</p>
      <a data-go="belediye.wyrm/api/borc?vatandas=1043">1043 dene</a></div>`
  };
  SITE['belediye.wyrm/api/borc?vatandas=1043'] = {
    title: 'belediye · API 1043',
    html: `<div class="site"><div class="url">https://belediye.wyrm/api/borc?vatandas=1043</div>
      <h2>Başka vatandaşın borcu</h2>
      <pre class="raw">{"vatandas":1043,"ad":"...","borc":["su 1.980 TL"]}
BOLA - nesne düzeyinde yetki yok.</pre>
      <button class="bw-btn" data-act="proof" data-file="belediye-api-bola.txt" data-rep="200">Kanıtı al</button></div>`
  };

  /* ---------- lojistik API ---------- */
  SITE['lojistik.hizli/api/takip?no=TR8842'] = {
    title: 'lojistik · API',
    html: `<div class="site"><div class="url">https://lojistik.hizli/api/takip?no=TR8842</div><h2>Takip API</h2>
      <pre class="raw">{"takip":"TR8842","durum":"yolda","alici":"..."}</pre>
      <p class="muted">Başka takip numarası: TR8843</p>
      <a data-go="lojistik.hizli/api/takip?no=TR8843">TR8843 dene</a></div>`
  };
  SITE['lojistik.hizli/api/takip?no=TR8843'] = {
    title: 'lojistik · API TR8843',
    html: `<div class="site"><div class="url">https://lojistik.hizli/api/takip?no=TR8843</div>
      <h2>Başka gönderi</h2>
      <pre class="raw">{"takip":"TR8843","alici":"...","adres":"...","durum":"teslim"}
BOLA - takip numarası ile yetki kontrolü yok.</pre>
      <button class="bw-btn" data-act="proof" data-file="lojistik-api-bola.txt" data-rep="180">Kanıtı al</button></div>`
  };

  /* ---------- ihale ---------- */
  SITE['ihale.belediye.wyrm'] = {
    title: 'Belediye İhale',
    html: `<div class="site"><div class="url">https://ihale.belediye.wyrm</div><h2>Belediye İhale Portalı</h2>
      <form class="bw-form" data-login="ihale"><label>Firma No<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Teklifler: /teklif/501</p></div>`
  };
  SITE['ihale.belediye.wyrm/teklif/501'] = {
    title: 'ihale · teklif 501',
    html: `<div class="site"><div class="url">https://ihale.belediye.wyrm/teklif/501</div><h2>Teklif #501</h2>
      <pre class="raw">Firma   : ...
Tutar   : 4.180.000 TL
Rakip   : 3 firma
Not     : IDOR - teklif numarası sıralı, rakip teklifler görünüyor.</pre>
      <button class="bw-btn" data-act="proof" data-file="ihale-teklif-501.txt" data-rep="240">Kanıtı al</button></div>`
  };

  /* ---------- laboratuvar ---------- */
  SITE['lab.saglikzinciri.com'] = {
    title: 'Sağlık Laboratuvarı',
    html: `<div class="site"><div class="url">https://lab.saglikzinciri.com</div><h2>Merkez Laboratuvar</h2>
      <p class="muted">Numune sonuç sorgu (personel)</p>
      <form class="bw-form" data-login="lab"><label>Numune No<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Sonuç: /sonuc/991</p></div>`
  };
  SITE['lab.saglikzinciri.com/sonuc/991'] = {
    title: 'lab · sonuç',
    html: `<div class="site"><div class="url">https://lab.saglikzinciri.com/sonuc/991</div><h2>Numune #991</h2>
      <pre class="raw">Hasta : ...
Test  : Hemogram
Sonuç : ...
Not   : IDOR - numune numarası sıralı.</pre>
      <button class="bw-btn" data-act="proof" data-file="lab-sonuc-991.txt" data-rep="190">Kanıtı al</button></div>`
  };

  /* ---------- otogar ---------- */
  SITE['otogar.wyrm'] = {
    title: 'Otogar Bilet',
    html: `<div class="site"><div class="url">https://otogar.wyrm</div><h2>Otogar Bilet Sistemi</h2>
      <form class="bw-form" data-login="oto"><label>PNR<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Bilet: /bilet/7781</p></div>`
  };
  SITE['otogar.wyrm/bilet/7781'] = {
    title: 'otogar · bilet',
    html: `<div class="site"><div class="url">https://otogar.wyrm/bilet/7781</div><h2>Bilet #7781</h2>
      <pre class="raw">Yolcu : ...
TC    : ...
Sefer : 34-ANK-07
Not   : IDOR - PNR sıralı, başka yolcu bileti açılıyor.</pre>
      <button class="bw-btn" data-act="proof" data-file="otogar-bilet-7781.txt" data-rep="170">Kanıtı al</button></div>`
  };

  /* ---------- vergi ---------- */
  SITE['vergi.wyrm'] = {
    title: 'Vergi Portalı',
    html: `<div class="site"><div class="url">https://vergi.wyrm</div><h2>Vergi Dairesi · Mükellef</h2>
      <form class="bw-form" data-login="vergi"><label>Mükellef No<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Beyanname: /beyan/2026</p></div>`
  };
  SITE['vergi.wyrm/beyan/2026'] = {
    title: 'vergi · beyan',
    html: `<div class="site"><div class="url">https://vergi.wyrm/beyan/2026</div><h2>Beyanname #2026</h2>
      <pre class="raw">Mükellef : ...
Matrah   : 1.240.000 TL
Vergi    : ...
Not      : IDOR - beyan numarası sıralı.</pre>
      <button class="bw-btn" data-act="proof" data-file="vergi-beyan-2026.txt" data-rep="200">Kanıtı al</button></div>`
  };

  /* ---------- noter ---------- */
  SITE['noter.wyrm'] = {
    title: 'Noter Portalı',
    html: `<div class="site"><div class="url">https://noter.wyrm</div><h2>E-Noter</h2>
      <form class="bw-form" data-login="noter"><label>Belge No<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Belge: /belge/4411</p></div>`
  };
  SITE['noter.wyrm/belge/4411'] = {
    title: 'noter · belge',
    html: `<div class="site"><div class="url">https://noter.wyrm/belge/4411</div><h2>Belge #4411</h2>
      <pre class="raw">Belge   : Vekaletname
Taraflar: ... (gizli)
Not     : IDOR - belge numarası sıralı, taraf bilgileri açık.</pre>
      <button class="bw-btn" data-act="proof" data-file="noter-belge-4411.txt" data-rep="180">Kanıtı al</button></div>`
  };

  /* ---------- emlak ---------- */
  SITE['emlak.wyrm'] = {
    title: 'Emlak Portalı',
    html: `<div class="site"><div class="url">https://emlak.wyrm</div><h2>Emlak · İlan</h2>
      <p class="muted">İlan detay: /ilan/305</p>
      <pre class="raw">{"ilan":305,"fiyat":"4.250.000 TL","il":"İzmir"}</pre>
      <a data-go="emlak.wyrm/ilan/305">İlanı aç</a></div>`
  };
  SITE['emlak.wyrm/ilan/305'] = {
    title: 'emlak · ilan 305',
    html: `<div class="site"><div class="url">https://emlak.wyrm/ilan/305</div><h2>İlan #305</h2>
      <pre class="raw">Fiyat   : 4.250.000 TL
Sahip   : ...
Telefon : 05** *** ** 12
Not     : IDOR - ilan sahibinin iletişimi herkese açık.</pre>
      <button class="bw-btn" data-act="proof" data-file="emlak-ilan-305.txt" data-rep="160">Kanıtı al</button></div>`
  };

  /* ---------- kargo ---------- */
  SITE['kargo.wyrm'] = {
    title: 'Kargo Takip',
    html: `<div class="site"><div class="url">https://kargo.wyrm</div><h2>Kargo Takip</h2>
      <form class="bw-form" data-login="kargo"><label>Takip No<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Gönderi: /gonderi/5521</p></div>`
  };
  SITE['kargo.wyrm/gonderi/5521'] = {
    title: 'kargo · gönderi',
    html: `<div class="site"><div class="url">https://kargo.wyrm/gonderi/5521</div><h2>Gönderi #5521</h2>
      <pre class="raw">Gönderici : ...
Alıcı     : ...
Adres     : ...
Not       : IDOR - takip numarası sıralı.</pre>
      <button class="bw-btn" data-act="proof" data-file="kargo-gonderi-5521.txt" data-rep="190">Kanıtı al</button></div>`
  };

  /* ---------- telekom ---------- */
  SITE['telekom.wyrm'] = {
    title: 'Telekom Müşteri',
    html: `<div class="site"><div class="url">https://telekom.wyrm</div><h2>Telekom Müşteri Portalı</h2>
      <form class="bw-form" data-login="tel"><label>Müşteri No<input name="u" autocomplete="off" /></label>
      <label>Parola<input name="p" type="password" autocomplete="off" /></label>
      <button class="bw-btn" type="submit">Giriş</button><p class="err" data-err></p></form>
      <p class="muted" style="margin-top:12px">Hat: /hat/8842</p></div>`
  };
  SITE['telekom.wyrm/hat/8842'] = {
    title: 'telekom · hat',
    html: `<div class="site"><div class="url">https://telekom.wyrm/hat/8842</div><h2>Hat #8842</h2>
      <pre class="raw">Abone : ...
Tarife: ...
Adres : ...
Not   : IDOR - hat numarası sıralı, abone bilgisi açık.</pre>
      <button class="bw-btn" data-act="proof" data-file="telekom-hat-8842.txt" data-rep="200">Kanıtı al</button></div>`
  };

  /* ---------- enerji ---------- */
  SITE['enerji.wyrm'] = {
    title: 'Enerji Sayaç',
    html: `<div class="site"><div class="url">https://enerji.wyrm</div><h2>Enerji Sayaç Sorgu</h2>
      <p class="muted">Sayaç no: /sayac/4410</p>
      <pre class="raw">{"sayac":4410,"tuketim":"412 kWh"}</pre>
      <a data-go="enerji.wyrm/sayac/4411">4411 dene</a></div>`
  };
  SITE['enerji.wyrm/sayac/4411'] = {
    title: 'enerji · sayaç 4411',
    html: `<div class="site"><div class="url">https://enerji.wyrm/sayac/4411</div><h2>Başka abonenin sayacı</h2>
      <pre class="raw">{"sayac":4411,"abone":"...","tuketim":"1.980 kWh"}
BOLA - sayaç numarası ile yetki kontrolü yok.</pre>
      <button class="bw-btn" data-act="proof" data-file="enerji-sayac-4411.txt" data-rep="180">Kanıtı al</button></div>`
  };

  /* ---------- kimlikler ---------- */
  const CREDS = {
    gov: { u: '12345678901', p: 'Edevlet!2026', dash: 'gov.wyrm/dash', flag: 'gov_login' },
    govadm: { u: 'admin', p: 'admin', dash: 'gov.wyrm/dash', flag: 'gov_admin' },
    bank: { u: 'admin', p: 'admin', dash: 'meridyenbank.com/haber', flag: 'bank_login' },
    hosp: { u: '42', p: 'hasta42', dash: 'egehastane.gov/hasta/42', flag: 'hosp_login' },
    campus: { u: '2026001', p: 'kampus', dash: 'kampus.wyrm.edu/.git/config', flag: 'campus_login' },
    coretek: { u: 'admin', p: 'password', dash: 'coretek.local/uploads', flag: 'coretek_login' },
    bel: { u: '1042', p: 'vatandas', dash: 'belediye.wyrm/imar/88', flag: 'bel_login' },
    sig: { u: '1001', p: 'sigorta', dash: 'sigorta.anadolu/police/1001', flag: 'sig_login' },
    loj: { u: 'personel', p: 'lojistik', dash: 'lojistik.hizli/takip/TR8842', flag: 'loj_login' },
    sag: { u: '7788', p: 'saglik', dash: 'saglikzinciri.com/rapor/7788', flag: 'sag_login' },
    erp: { u: 'admin', p: 'admin', dash: 'erp.kobi.tekstil/fatura/145', flag: 'erp_login' },
    sinav: { u: '2026001', p: 'kampus', dash: 'sinav.kampus.wyrm.edu/cevap/42', flag: 'sinav_login' },
    ihale: { u: '501', p: 'ihale', dash: 'ihale.belediye.wyrm/teklif/501', flag: 'ihale_login' },
    lab: { u: '991', p: 'lab', dash: 'lab.saglikzinciri.com/sonuc/991', flag: 'lab_login' },
    oto: { u: '7781', p: 'otogar', dash: 'otogar.wyrm/bilet/7781', flag: 'oto_login' },
    vergi: { u: '7788', p: 'vergi', dash: 'vergi.wyrm/beyan/2026', flag: 'vergi_login' },
    noter: { u: '4411', p: 'noter', dash: 'noter.wyrm/belge/4411', flag: 'noter_login' },
    kargo: { u: '5521', p: 'kargo', dash: 'kargo.wyrm/gonderi/5521', flag: 'kargo_login' },
    tel: { u: '8842', p: 'telekom', dash: 'telekom.wyrm/hat/8842', flag: 'tel_login' }
  };

  /* ---------- tarayıcı (form + aksiyon destekli) ---------- */
  function renderBrowser4(body) {
    body.innerHTML = '';
    const wrap = el('div', 'bw');
    const tabBar = el('div', 'bw-tabs');
    const bar = el('div', 'bw-bar');
    const back = el('button', 'bw-nav', '‹');
    const fwd = el('button', 'bw-nav', '›');
    const home = el('button', 'bw-nav', '⌂');
    const addr = el('input', 'bw-addr');
    const go = el('button', 'bw-go', 'Git');
    bar.append(back, fwd, home, addr, go);
    const view = el('div', 'bw-view');
    wrap.append(tabBar, bar, view);
    body.appendChild(wrap);

    const tabs = [{ hist: ['start'], hi: 0 }];
    let active = 0;
    const cur = () => tabs[active];

    function keyOf(raw) {
      let u = (raw || '').trim();
      u = u.replace(/^https?:\/\//, '').replace(/\/+$/, '');
      if (!u || u === 'wyrm://start') return 'start';
      if (u.startsWith('search.wyrm')) return u;
      return u;
    }
    function escHtml(x) {
      return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    function drawTabs() {
      tabBar.innerHTML = '';
      tabs.forEach((t, i) => {
        const b = el('button', 'bw-tab' + (i === active ? ' on' : ''), String(i + 1));
        b.addEventListener('click', () => { active = i; paint(cur().hist[cur().hi], false); drawTabs(); });
        tabBar.appendChild(b);
      });
      const add = el('button', 'bw-tab add', '+');
      add.addEventListener('click', () => {
        tabs.push({ hist: ['start'], hi: 0 }); active = tabs.length - 1;
        paint('start', false); drawTabs();
      });
      tabBar.appendChild(add);
    }

    function paint(key, push) {
      if (key.indexOf('view-source:') === 0) {
        const target = key.slice(12);
        const tsite = resolveSite(target);
        view.innerHTML = '<div class="site"><div class="url">view-source:' + escHtml(target) + '</div>' +
          '<h2>SOURCE</h2><pre class="raw">' + escHtml(tsite.html) + '</pre></div>';
        addr.value = 'view-source:' + target;
        const t = cur();
      if (push !== false) { t.hist.splice(t.hi + 1); t.hist.push(key); t.hi = t.hist.length - 1; }
        wire();
        return;
      }
      const t = cur();
      if (push !== false) { t.hist.splice(t.hi + 1); t.hist.push(key); t.hi = t.hist.length - 1; }
      const site = resolveSite(key);
      view.innerHTML = site.html;
      addr.value = key === 'start' ? 'wyrm://start' : 'http://' + key;
      wire();
      view.scrollTop = 0;
    }
    function wire() {
      view.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => {
        e.preventDefault(); paint(a.dataset.go);
      }));
      view.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => act(b.dataset.act, view, b)));
      const form = view.querySelector('form[data-login]');
      if (form && form.hasAttribute('data-captcha')) {
        const code = Math.random().toString(36).slice(2, 6).toUpperCase();
        form.dataset.code = code;
        const box = el('div', 'cap');
        box.innerHTML = 'doğrulama: <b>' + code + '</b>';
        const ci = el('input');
        ci.name = 'c'; ci.placeholder = 'kodu yaz';
        box.appendChild(ci);
        form.insertBefore(box, form.querySelector('button'));
      }
      if (form) form.addEventListener('submit', e => {
        e.preventDefault();
        const key = form.dataset.login;
        const ci = form.querySelector('[name=c]');
        if (ci && ci.value.trim().toUpperCase() !== form.dataset.code) {
          const err0 = form.querySelector('[data-err]');
          if (err0) err0.textContent = 'doğrulama kodu yanlış';
          const nc = Math.random().toString(36).slice(2, 6).toUpperCase();
          form.dataset.code = nc;
          form.querySelector('.cap b').textContent = nc;
          return;
        }
        const u = form.querySelector('[name=u]').value.trim();
        const p = form.querySelector('[name=p]').value;
        const c = CREDS[key];
        const err = form.querySelector('[data-err]');
        if (c && u === c.u && p === c.p) {
          S.flags = S.flags || {};
          S.flags[c.flag] = true; save();
          hackState().flags[c.flag] = true;
          toast('giriş başarılı: ' + key);
          paint(c.dash, false);
        } else if (err) {
          err.textContent = 'hatalı kullanıcı veya parola';
        }
      });
      const sf = view.querySelector('form[data-search]');
      if (sf) sf.addEventListener('submit', e => {
        e.preventDefault();
        const q = (sf.querySelector('input').value || '').trim();
        if (q) paint('search.wyrm?q=' + encodeURIComponent(q));
      });
      const admin = view.querySelector('[data-admin]');
      if (admin) admin.addEventListener('submit', e => e.preventDefault());
    }
    function act(a, v, btn) {
      const H0 = hackState();
      if (a === 'proof') {
        const name = (btn && btn.dataset.file) || 'proof.txt';
        const rep = parseInt((btn && btn.dataset.rep) || '150', 10);
        H0.loot = H0.loot || [];
        if (!H0.loot.some(l => l.includes(name))) H0.loot.push('web:' + name);
        const ld = FSROOT.children.home.children.operator.children.loot;
        ld.children[name] = fsLeaf('kanıt: ' + name + '\nyetkisiz erişim doğrulandı');
        S.rep += rep; save(); renderStatus();
        toast('kanıt alındı: ' + name + ' · +' + rep + ' rep');
        v.innerHTML = '<div class="site"><div class="url">kanıt</div><h2>Kanıt kaydedildi</h2><p>' + name + ' → ~/loot/</p></div>';
        return;
      }
      const H = hackState();
      if (a === 'gov-idor' || a === 'hosp-idor') {
        const name = a === 'gov-idor' ? 'gov-record-1042.txt' : 'hosp-record-42.txt';
        H.loot = H.loot || [];
        if (!H.loot.some(l => l.includes(name))) H.loot.push('web:' + name);
        const lootDir = FSROOT.children.home.children.operator.children.loot;
        lootDir.children[name] = fsLeaf('IDOR kanıtı: ' + name + '\nyetkisiz erişim doğrulandı');
        S.rep += 150; save(); renderStatus();
        toast('kanıt alındı: ' + name + ' · +150 rep');
        v.innerHTML = '<div class="site"><div class="url">kanıt</div><h2>Kanıt kaydedildi</h2><p>' + name + ' → ~/loot/</p>' +
          '<p class="muted">rapor: report komutu</p></div>';
        return;
      }
      if (a === 'bank-sqli') {
        H.flags.bank_sqli = true;
        const lootDir = FSROOT.children.home.children.operator.children.loot;
        lootDir.children['bank-dump.txt'] = fsLeaf('meridyenbank urunler dump (4.812 satır)\nadmin hash: 5f4d...');
        H.loot = H.loot || []; H.loot.push('web:bank-dump.txt');
        S.rep += 260; save(); renderStatus(); toast('SQLi kanıtı alındı · +260 rep');
        v.innerHTML = '<div class="site"><div class="url">kanıt</div><h2>Dump alındı</h2><p>bank-dump.txt → ~/loot/</p></div>';
        return;
      }
      if (a === 'campus-git') {
        H.flags.campus_git = true;
        H.loot = H.loot || []; H.loot.push('web:campus-git.txt');
        const lootDir = FSROOT.children.home.children.operator.children.loot;
        lootDir.children['campus-git.txt'] = fsLeaf('deploy:W1rm!2026@git.wyrm.edu/kampus.git');
        S.rep += 120; save(); renderStatus(); toast('.git sızıntısı kanıtlandı · +120 rep');
        v.innerHTML = '<div class="site"><div class="url">kanıt</div><h2>Kaydedildi</h2><p>campus-git.txt → ~/loot/</p></div>';
        return;
      }
      if (a === 'coretek-upload') {
        H.flags.coretek_upload = true;
        H.loot = H.loot || []; H.loot.push('web:webshell.php');
        S.rep += 200; save(); renderStatus(); toast('upload açığı kanıtlandı · +200 rep');
        v.innerHTML = '<div class="site"><div class="url">kanıt</div><h2>Webshell yüklendi</h2><p>webshell.php → sunucuda çalışıyor (simülasyon)</p></div>';
      }
    }

    go.addEventListener('click', () => paint(keyOf(addr.value)));
    addr.addEventListener('keydown', e => { if (e.key === 'Enter') paint(keyOf(addr.value)); });
    back.addEventListener('click', () => { const t = cur(); if (t.hi > 0) { t.hi--; paint(t.hist[t.hi], false); } });
    fwd.addEventListener('click', () => { const t = cur(); if (t.hi < t.hist.length - 1) { t.hi++; paint(t.hist[t.hi], false); } });
    home.addEventListener('click', () => paint('start'));
    drawTabs();
    paint('start', false);
  }

  /* siteleri kaydet + tarayıcıyı değiştir */
  SITE['start'] = {
    title: 'WYRM Start',
    html: '<div class="site"><div class="url">wyrm://start</div><div class="site-home"><h2>WYRM Start</h2>' +
      '<p class="muted">çevrimdışı intranet · simüle ağ</p>' +
      '<form class="bw-form" data-search="1"><label>ara<input placeholder="gov, banka, otel…" autocomplete="off" /></label>' +
      '<button class="bw-btn" type="submit">ARA</button></form>' +
      '<p><a data-go="coretek.local">coretek.local — Coretek Lojistik</a></p>' +
      '<p><a data-go="10.20.4.11">10.20.4.11 — yönetim arayüzü</a></p>' +
      '<p><a data-go="news.wyrm">news.wyrm — haber</a></p></div></div>'
  };
  Object.assign(SITES, SITE);

  /* büyük/küçük harf duyarsız çözümleme (TR8843 gibi yollar için) */
  const _rsCase = resolveSite;
  resolveSite = function (raw) {
    const k = String(raw || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '');
    if (k.indexOf('search.wyrm') === 0) {
      const q = (raw.split('q=')[1] || '').replace(/\+/g, ' ').trim().toLowerCase();
      const hits = Object.keys(SITES).filter(x => x !== 'start' && x.indexOf(q) !== -1).slice(0, 10);
      return {
        title: 'search · ' + q,
        html: '<div class="site"><div class="url">search.wyrm?q=' + q + '</div><h2>Arama: ' + q + '</h2>' +
          (hits.length ? hits.map(x => '<p><a data-go="' + x + '">' + x + '</a></p>').join('') : '<p>sonuç yok</p>') +
          '<p class="muted"><a data-go="start">başlangıç</a></p></div>'
      };
    }
    const hit = Object.keys(SITE).find(x => x.toLowerCase() === k);
    if (hit) return SITE[hit];
    return _rsCase(raw);
  };
  RENDERERS.browser = renderBrowser4;

  /* curl desteği: metin olarak getir */
  const EXT = window.EXT || (window.EXT = {});
  const oldCurl = EXT.curl;
  EXT.curl = ctx => {
    const key = (ctx.a0 || '').replace(/^https?:\/\//, '').replace(/\/+$/, '');
    const site = SITE[key];
    if (site) {
      const text = site.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      ctx.print('HTTP/1.1 200 OK\nContent-Type: text/html\n\n' + text.slice(0, 420));
      return;
    }
    if (key === 'gov.wyrm/robots.txt') {
      ctx.print('HTTP/1.1 200 OK\n\nUser-agent: *\nDisallow: /doc/\nDisallow: /admin/\n# TODO: test 12345678901 / Edevlet!2026');
      return;
    }
    return oldCurl(ctx);
  };

  window.WYRM_SITES = { SITE, CREDS };
})();
