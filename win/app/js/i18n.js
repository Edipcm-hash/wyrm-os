/* WYRM OS — TR/EN sözlük + playbook içeriği */
'use strict';

const I18N = {
  tr: {
    'rotate.title': 'Cihazı yatay çevir',
    'rotate.sub': 'WYRM OS yatay modda çalışır',
    'boot.skip': 'atla (ESC)',
    'boot.init': 'çekirdek yükleniyor…',
    'auth.note': 'çevrimdışı · yerel · iz bırakmaz',
    'auth.user': 'operatör adı',
    'auth.pass': 'şifre',
    'auth.pass2': 'şifre (tekrar)',
    'auth.create': 'Sistemi kur',
    'auth.login': 'Giriş yap',
    'auth.new': 'Yeni operatör · ilk açılış',
    'auth.ret': 'Operatör girişi',
    'auth.lang': 'dil',
    'auth.errUser': 'operatör adı: 3–16 karakter (a-z, 0-9, _ . -)',
    'auth.errPass': 'şifre en az 4 karakter olmalı',
    'auth.errMatch': 'şifreler eşleşmiyor',
    'auth.errWrong': 'hatalı şifre',
    'task.start': 'Başlat',
    'task.settings': 'Ayarlar',
    'task.logout': 'Oturumu kapat',
    'task.restart': 'Yeniden başlat',
    'task.search': 'uygulama ara…',
    'app.terminal': 'Terminal',
    'app.terminal.s': 'kabuk · zsh-sim',
    'app.playbook': 'Playbook',
    'app.playbook.s': 'saha el kitabı + AI',
    'app.skills': 'Yetenekler',
    'app.skills.s': 'beceri ağacı',
    'app.ide': 'Editör',
    'app.ide.s': 'kod / not defteri',
    'app.skills': 'Skills',
    'app.skills.s': 'skill tree',
    'app.ide': 'Editor',
    'app.ide.s': 'code / notes',
    'app.wiki': 'Wiki',
    'app.wiki.s': 'topluluk bilgi bankası',
    'app.tools': 'Araçlar',
    'app.tools.s': '50 araç',
    'app.mail': 'Tor Posta',
    'app.mail.s': 'görevler',
    'app.browser': 'Tarayıcı',
    'app.browser.s': 'simüle intranet',
    'app.rank': 'Sıralama',
    'app.rank.s': 'dünya listesi',
    'app.jobs': 'İşler',
    'app.jobs.s': 'çalışan işlemler',
    'app.files': 'Dosyalar',
    'app.files.s': '/home',
    'app.net': 'Ağ',
    'app.net.s': 'wi-fi · vpn',
    'app.shop': 'Blackmarket',
    'app.market': 'Blackmarket',
    'app.shop.s': 'yükseltmeler',
    'app.settings': 'Ayarlar',
    'app.settings.s': 'sistem',
    'conky.title': 'WYRM · SİSTEM',
    'conky.net': 'çevrimdışı',
    'conky.heat': 'RİSK',
    'conky.jobs': 'İŞ',
    'jobs.title': 'İşler',
    'jobs.empty': 'çalışan iş yok. Terminalde `job start recon <ip>` dene.',
    'jobs.phase': 'aşama',
    'jobs.eta': 'kalan',
    'jobs.cancel': 'iptal',
    'jobs.done': 'tamamlandı',
    'jobs.running': 'çalışıyor',
    'jobs.reward': 'ödül',
    'mail.title': 'Tor Posta',
    'mail.accept': 'Görevi kabul et',
    'mail.accepted': 'görev kabul edildi',
    'rank.title': 'Dünya Sıralaması',
    'rank.you': 'sen',
    'tools.title': 'Araç Merkezi',
    'tools.locked': 'kilitli',
    'tools.run': 'çalıştır',
    'tools.runmsg': 'araç hazır · terminalde kullan',
    'dragon.tier': 'duvar kâğıdı kademesi',
    'set.title': 'Ayarlar',
    'set.crt': 'CRT tarama çizgileri',
    'set.lang': 'dil',
    'app.bank': 'Banka', 'app.bank.s': 'güvenli kasa',
    'bank.title': 'WYRM Bank', 'bank.safe': 'cezalardan korunur',
    'bank.wallet': 'cüzdan', 'bank.vault': 'kasa', 'bank.amount': 'tutar',
    'bank.deposit': 'YATIR', 'bank.withdraw': 'ÇEK',
    'bank.note': 'Kasadaki para yakalanma ve savunma cezalarından etkilenmez; günlük %0,5 faiz işler.',
    'bank.log': 'hareketler', 'bank.empty': 'henüz hareket yok', 'bank.interest': 'faiz',
    'bank.err': 'geçersiz tutar veya yetersiz bakiye',
    'app.server': 'Sunucu', 'app.server.s': 'özel düğüm',
    'srv.online': 'bağlı', 'srv.offline': 'kapalı',
    'srv.files': 'DOSYALAR', 'srv.mining': 'MADENCİLİK',
    'srv.note': 'Gizli depolar; indirilenler ~/tools altına düşer.',
    'srv.get': 'İNDİR', 'srv.taken': 'zaten alındı', 'srv.noFile': 'dosya yok',
    'srv.got': 'indirildi',
    'srv.effects': 'Etkiler: gizlilik kiti risk −10 · miner-boost hız +%10 · 0-day +1 beceri puanı',
    'srv.rate': 'hız', 'srv.pending': 'bekleyen', 'srv.total': 'toplam',
    'srv.start': 'BAŞLAT', 'srv.stop': 'DURDUR', 'srv.claim': 'TALEP ET',
    'srv.mineNote': 'Madencilik riski çok az artırır; kazanç cüzi (1 WRC ≈ ₿0,02).',
    'srv.started': 'madencilik başladı', 'srv.stopped': 'madencilik durdu',
    'srv.claimed': 'talep edildi', 'srv.nothing': 'talep edilecek coin yok',
    'app.wyrms': "WYRM'ler", 'app.wyrms.s': 'rakip düğümler',
    'app.notes': 'Notlar', 'app.notes.s': 'elle not al',
    'wyrm.note': 'bağlan, hackle, çal, arka kapı bırak',
    'wyrm.unknown': 'bilinmiyor', 'wyrm.scanned': 'tarandı',
    'wyrm.hackedState': 'HACKLENDİ', 'wyrm.backdoored': 'BACKDOOR',
    'wyrm.already': 'zaten hacklendi', 'wyrm.scanFirst': 'önce tara',
    'wyrm.hacked': 'erişim sağlandı', 'wyrm.failed': 'başarısız · risk +12',
    'wyrm.needAccess': 'önce hackle', 'wyrm.stolen': 'zaten çalındı',
    'wyrm.backdoor': 'arka kapı bırakıldı',
    'wyrm.allyOk': 'ittifak kuruldu',
    'manual.head': 'MANUEL MOD', 'manual.toggle': 'elle yazma',
    'manual.commands': 'komut ustalığı', 'manual.paste': 'yapıştırma',
    'manual.blocked': 'ENGELLİ', 'manual.allowed': 'serbest',
    'manual.on': 'manuel mod açık', 'manual.off': 'manuel mod kapalı',
    'manual.noPaste': 'manuel mod: yapıştırma kapalı',
    'notes.title': 'NOT DEFTERİ', 'notes.hint': 'ipuçlarını elle yaz',
    'notes.ph': 'IP, parola, fikir…',
    'app.empire': 'İmparatorluk', 'app.empire.s': 'ritim · depo · sosyal',
    'app.city': 'Kırmızı Şehir', 'app.city.s': 'harita · şirket · haber',
    'app.dark': 'Karanlık Ağ', 'app.dark.s': 'onion · forum · pazar',
    'app.script': 'WYRM Script', 'app.script.s': 'otomasyon · 0day',
    'app.base': 'Üs 2.0', 'app.base.s': 'ızgara · enerji · savunma',
    'app.story': 'Sıfırıncı Gece', 'app.story.s': 'hikâye · seçim · sonuç',
    'app.ops': 'Operasyonlar', 'app.ops.s': 'istihbarat · plan · kaçış',
    'ops.title': 'OPERASYONLAR', 'ops.done': 'tamamlanan',
    'events.title': 'OLAYLAR', 'events.hint': 'Yeni olay tetiklemek için aşağıdaki düğme.', 'events.next': 'SONRAKİ OLAY', 'events.one': 'olay',
    'app.events': 'Olaylar', 'app.events.s': '60 storylet · seçim · sonuç',
    'v5.photo': '2.3 MB · 03:33 · kaynak bilinmiyor', 'v5.clues': 'ipucu', 'v5.act': 'perde',
    'v5.act1': 'I. PERDE — FOTOĞRAF', 'v5.act2': 'II. PERDE — İHANET', 'v5.act3': 'III. PERDE — SIFIR',
    'set.reset': 'Profili sıfırla',
    'set.resetq': 'tüm ilerleme silinsin mi?',
    'set.done': 'ayar kaydedildi',
    'pb.title': 'Playbook',
    'pb.ai': 'AI Danışman',
    'pb.placeholder': 'takıldığın yeri yaz…',
    'pb.send': 'SOR',
    'pb.hello': 'Merhaba. Takıldığın yerde yön veririm; çözümü vermem. Görev, ısı veya araç hakkında sorabilirsin.',
    'ai.noMission': 'Önce bir iş al. Tor Posta\'yı aç, "Görev 01 · İlk Kapı"yı kabul et. Sonra hedefi tara.',
    'ai.scan': 'Hedefi taramadan erişemezsin. Terminalde `job start recon 10.20.4.11` çalıştır; iş birkaç saniye sürer.',
    'ai.heat': 'Isın %{h}. Yüksek ısı iz sürmeyi başlatır. Bir VPN katmanı ekle veya işi bitirip `logwipe` kullan.',
    'ai.tools': 'Kilitli araçlar seviye ile açılır. Seviye atlamak için görev tamamla ve playbook quizlerini çöz.',
    'ai.jobs': 'İşler arka planda sürer. İşler penceresinden ilerlemeyi görebilir, gerekirse iptal edebilirsin.',
    'ai.generic': 'Kısa cevap: playbook\'ta "Görevler" ve "Isı ve iz" bölümlerini oku. Sonra hedefi tara, erişim kur, raporu gönder.',
    'toast.welcome': 'hoş geldin, %{n}',
    'toast.jobStarted': 'iş başladı: %{j}',
    'toast.jobDone': 'iş tamamlandı: %{j} (+₿%{m}, +%{r} rep)',
    'toast.jobCancel': 'iş iptal edildi',
    'toast.copied': 'kopyalandı'
  },
  en: {
    'rotate.title': 'Rotate your device',
    'rotate.sub': 'WYRM OS runs in landscape',
    'boot.skip': 'skip (ESC)',
    'boot.init': 'loading kernel…',
    'auth.note': 'offline · local · leaves no trace',
    'auth.user': 'operator name',
    'auth.pass': 'password',
    'auth.pass2': 'password (repeat)',
    'auth.create': 'Install system',
    'auth.login': 'Sign in',
    'auth.new': 'New operator · first boot',
    'auth.ret': 'Operator sign-in',
    'auth.lang': 'language',
    'auth.errUser': 'operator: 3–16 chars (a-z, 0-9, _ . -)',
    'auth.errPass': 'password must be at least 4 chars',
    'auth.errMatch': 'passwords do not match',
    'auth.errWrong': 'wrong password',
    'task.start': 'Start',
    'task.settings': 'Settings',
    'task.logout': 'Sign out',
    'task.restart': 'Restart',
    'task.search': 'search apps…',
    'app.terminal': 'Terminal',
    'app.terminal.s': 'shell · zsh-sim',
    'app.playbook': 'Playbook',
    'app.playbook.s': 'field manual + AI',
    'app.skills': 'Yetenekler',
    'app.skills.s': 'beceri ağacı',
    'app.ide': 'Editör',
    'app.ide.s': 'kod / not defteri',
    'app.wiki': 'Wiki',
    'app.wiki.s': 'community knowledge base',
    'app.tools': 'Tools',
    'app.tools.s': '50 tools',
    'app.mail': 'Tor Mail',
    'app.mail.s': 'contracts',
    'app.browser': 'Browser',
    'app.browser.s': 'simulated intranet',
    'app.rank': 'Ranking',
    'app.rank.s': 'world board',
    'app.jobs': 'Jobs',
    'app.jobs.s': 'running tasks',
    'app.files': 'Files',
    'app.files.s': '/home',
    'app.net': 'Network',
    'app.net.s': 'wi-fi · vpn',
    'app.shop': 'Black Market',
    'app.market': 'Black Market',
    'app.shop.s': 'upgrades',
    'app.settings': 'Settings',
    'app.settings.s': 'system',
    'conky.title': 'WYRM · SYSTEM',
    'conky.net': 'offline',
    'conky.heat': 'RISK',
    'conky.jobs': 'JOBS',
    'jobs.title': 'Jobs',
    'jobs.empty': 'no running jobs. try `job start recon <ip>` in the terminal.',
    'jobs.phase': 'phase',
    'jobs.eta': 'eta',
    'jobs.cancel': 'cancel',
    'jobs.done': 'done',
    'jobs.running': 'running',
    'jobs.reward': 'reward',
    'mail.title': 'Tor Mail',
    'mail.accept': 'Accept contract',
    'mail.accepted': 'contract accepted',
    'rank.title': 'World Ranking',
    'rank.you': 'you',
    'tools.title': 'Tool Center',
    'tools.locked': 'locked',
    'tools.run': 'run',
    'tools.runmsg': 'tool ready · use it in terminal',
    'dragon.tier': 'wallpaper tier',
    'set.title': 'Settings',
    'set.crt': 'CRT scanlines',
    'set.lang': 'language',
    'app.bank': 'Bank', 'app.bank.s': 'secure vault',
    'bank.title': 'WYRM Bank', 'bank.safe': 'protected from penalties',
    'bank.wallet': 'wallet', 'bank.vault': 'vault', 'bank.amount': 'amount',
    'bank.deposit': 'DEPOSIT', 'bank.withdraw': 'WITHDRAW',
    'bank.note': 'Money in the vault is safe from capture and defense penalties; earns 0.5% daily interest.',
    'bank.log': 'transactions', 'bank.empty': 'no transactions yet', 'bank.interest': 'interest',
    'bank.err': 'invalid amount or insufficient balance',
    'app.server': 'Server', 'app.server.s': 'private node',
    'srv.online': 'online', 'srv.offline': 'offline',
    'srv.files': 'FILES', 'srv.mining': 'MINING',
    'srv.note': 'Secret storage; downloads land in ~/tools.',
    'srv.get': 'GET', 'srv.taken': 'already taken', 'srv.noFile': 'no such file',
    'srv.got': 'downloaded',
    'srv.effects': 'Effects: stealth kit risk −10 · miner-boost +10% rate · 0-day +1 skill point',
    'srv.rate': 'rate', 'srv.pending': 'pending', 'srv.total': 'total',
    'srv.start': 'START', 'srv.stop': 'STOP', 'srv.claim': 'CLAIM',
    'srv.mineNote': 'Mining raises risk slightly; payout is tiny (1 WRC ≈ ₿0.02).',
    'srv.started': 'mining started', 'srv.stopped': 'mining stopped',
    'srv.claimed': 'claimed', 'srv.nothing': 'nothing to claim',
    'app.wyrms': 'WYRMs', 'app.wyrms.s': 'rival nodes',
    'app.notes': 'Notes', 'app.notes.s': 'write by hand',
    'wyrm.note': 'connect, hack, steal, plant a backdoor',
    'wyrm.unknown': 'unknown', 'wyrm.scanned': 'scanned',
    'wyrm.hackedState': 'HACKED', 'wyrm.backdoored': 'BACKDOOR',
    'wyrm.already': 'already hacked', 'wyrm.scanFirst': 'scan first',
    'wyrm.hacked': 'access granted', 'wyrm.failed': 'failed · risk +12',
    'wyrm.needAccess': 'hack it first', 'wyrm.stolen': 'already stolen',
    'wyrm.backdoor': 'backdoor planted',
    'wyrm.allyOk': 'alliance formed',
    'manual.head': 'MANUAL MODE', 'manual.toggle': 'manual typing',
    'manual.commands': 'command mastery', 'manual.paste': 'paste',
    'manual.blocked': 'BLOCKED', 'manual.allowed': 'allowed',
    'manual.on': 'manual mode on', 'manual.off': 'manual mode off',
    'manual.noPaste': 'manual mode: paste disabled',
    'notes.title': 'NOTEBOOK', 'notes.hint': 'write hints by hand',
    'notes.ph': 'IPs, passwords, ideas…',
    'app.empire': 'Empire', 'app.empire.s': 'rhythm · storage · social',
    'app.city': 'Red City', 'app.city.s': 'map · companies · news',
    'app.dark': 'Dark Web', 'app.dark.s': 'onion · forum · market',
    'app.script': 'WYRM Script', 'app.script.s': 'automation · 0day',
    'app.base': 'Base 2.0', 'app.base.s': 'grid · power · defense',
    'app.story': 'Night Zero', 'app.story.s': 'story · choice · consequence',
    'app.ops': 'Operations', 'app.ops.s': 'intel · plan · escape',
    'ops.title': 'OPERATIONS', 'ops.done': 'completed',
    'events.title': 'EVENTS', 'events.hint': 'Use the button below to trigger a new event.', 'events.next': 'NEXT EVENT', 'events.one': 'event',
    'app.events': 'Events', 'app.events.s': '60 storylets · choice · consequence',
    'v5.photo': '2.3 MB · 03:33 · source unknown', 'v5.clues': 'clues', 'v5.act': 'act',
    'v5.act1': 'ACT I — PHOTO', 'v5.act2': 'ACT II — BETRAYAL', 'v5.act3': 'ACT III — ZERO',
    'set.reset': 'Reset profile',
    'set.resetq': 'delete all progress?',
    'set.done': 'settings saved',
    'pb.title': 'Playbook',
    'pb.ai': 'AI Advisor',
    'pb.placeholder': 'type where you are stuck…',
    'pb.send': 'ASK',
    'pb.hello': 'Hi. I point you in the right direction, I do not hand out solutions. Ask about contracts, heat or tools.',
    'ai.noMission': 'Take a contract first. Open Tor Mail and accept "Contract 01 · First Door". Then scan the target.',
    'ai.scan': 'You cannot get in without scanning. Run `job start recon 10.20.4.11`; the job takes a few seconds.',
    'ai.heat': 'Your heat is %{h}. High heat starts a trace. Add a VPN hop or finish and run `logwipe`.',
    'ai.tools': 'Locked tools unlock with level. Complete contracts and playbook quizzes to level up.',
    'ai.jobs': 'Jobs run in the background. Watch progress in the Jobs window and cancel if needed.',
    'ai.generic': 'Short answer: read "Contracts" and "Heat and trace" in the playbook. Then scan, access, report.',
    'toast.welcome': 'welcome, %{n}',
    'toast.jobStarted': 'job started: %{j}',
    'toast.jobDone': 'job done: %{j} (+₿%{m}, +%{r} rep)',
    'toast.jobCancel': 'job cancelled',
    'toast.copied': 'copied'
  }
};

const DOCS = [
  {
    id: '00-baslangic',
    tr: {
      title: '00 · Başlangıç',
      body: '<h3>Başlangıç</h3><p>WYRM OS, çevrimdışı bir pentest simülasyonudur. Gerçek bir ağa bağlanmaz; tüm hedefler oyunun kendi modelinde üretilir.</p><p>İlk adım: <b>Tor Posta</b> → <b>Görev 01</b> → kabul et. Sonra <b>Terminal</b> → <code>job start recon 10.20.4.11</code>.</p><p>Takılırsan bu klasördeki AI Danışman\'a yaz. Sana yön verir, çözümü vermez.</p>'
    },
    en: {
      title: '00 · Getting started',
      body: '<h3>Getting started</h3><p>WYRM OS is an offline pentest simulation. It never touches a real network; every target is generated by the game model.</p><p>First step: <b>Tor Mail</b> → <b>Contract 01</b> → accept. Then <b>Terminal</b> → <code>job start recon 10.20.4.11</code>.</p><p>Stuck? Ask the AI Advisor in this folder. It gives direction, not answers.</p>'
    }
  },
  {
    id: '01-terminal',
    tr: {
      title: '01 · Terminal',
      body: '<h3>Terminal</h3><p>Kabuk, sistemle konuştuğun yerdir. Temel komutlar:</p><ul><li><code>help</code> — komut listesi</li><li><code>ls</code>, <code>cat</code> — dosyalar</li><li><code>job start recon &lt;ip&gt;</code> — iş başlat</li><li><code>jobs</code> — çalışan işler</li><li><code>logwipe</code> — izleri temizle (ısı düşürür)</li><li><code>whoami</code>, <code>date</code>, <code>neofetch</code></li></ul><p>Her komut bir iz bırakabilir. Tarama ve giriş denemeleri ısı üretir.</p>'
    },
    en: {
      title: '01 · Terminal',
      body: '<h3>Terminal</h3><p>The shell is where you talk to the system. Basics:</p><ul><li><code>help</code> — command list</li><li><code>ls</code>, <code>cat</code> — files</li><li><code>job start recon &lt;ip&gt;</code> — start a job</li><li><code>jobs</code> — running jobs</li><li><code>logwipe</code> — clean traces (lowers heat)</li><li><code>whoami</code>, <code>date</code>, <code>neofetch</code></li></ul><p>Every command may leave a trace. Scans and login attempts raise heat.</p>'
    }
  },
  {
    id: '02-ag-temelleri',
    tr: {
      title: '02 · Ağ temelleri',
      body: '<h3>Ağ temelleri</h3><p><b>IP</b> bir cihazın adresidir. <b>Port</b> o cihazdaki servisin kapısıdır: 22 SSH, 80 HTTP, 443 HTTPS, 3306 MySQL.</p><p><b>Servis</b> portun arkasındaki programdır (nginx, OpenSSH…). Sürüm bilgisi açık bulmak için ipucudur.</p><p>Bir hedefi anlamak için önce portlarını, sonra servis sürümlerini, sonra yapılandırma hatalarını incelersin.</p>'
    },
    en: {
      title: '02 · Networking basics',
      body: '<h3>Networking basics</h3><p>An <b>IP</b> is a device address. A <b>port</b> is a door to a service: 22 SSH, 80 HTTP, 443 HTTPS, 3306 MySQL.</p><p>A <b>service</b> is the program behind the port (nginx, OpenSSH…). Its version is a clue for finding weaknesses.</p><p>To understand a target you check ports, then versions, then misconfigurations.</p>'
    }
  },
  {
    id: '03-araclar',
    tr: {
      title: '03 · Araçlar',
      body: '<h3>Araçlar</h3><p>Araçlar seviyeyle açılır ve <b>kalıcıdır</b>. Yakalanınca seviye düşer, araçlar silinmez; yalnızca üst seviye işler kilitlenir.</p><p>Kategoriler: keşif, ağ, kimlik, web, kablosuz, sistem, kripto, adli.</p><p>Her aracın bir süresi vardır: zor iş = uzun süre. İşler arka planda çalışır; bu sırada başka pencere açabilirsin.</p>'
    },
    en: {
      title: '03 · Tools',
      body: '<h3>Tools</h3><p>Tools unlock with level and are <b>permanent</b>. Getting caught lowers your level but never deletes tools; only high-tier jobs lock.</p><p>Categories: recon, network, identity, web, wireless, system, crypto, forensics.</p><p>Every tool takes time: harder job = longer run. Jobs keep running in the background while you use other windows.</p>'
    }
  },
  {
    id: '04-gorevler',
    tr: {
      title: '04 · Görevler',
      body: '<h3>Görevler</h3><p>Bir görev beş aşamadır: briefing → keşif → erişim → hedef eylem → rapor.</p><p>Ödeme ve saygınlık raporu gönderince gelir. Isı, iş sırasında yükselir.</p><p>Yakalanırsan: seviye −2, saygınlık −250…−800, donanım −1, ısı sıfırlanır. Araçlar kalır.</p>'
    },
    en: {
      title: '04 · Contracts',
      body: '<h3>Contracts</h3><p>Each contract has five stages: briefing → recon → access → objective → report.</p><p>Payment and reputation arrive when you file the report. Heat rises during the job.</p><p>If caught: level −2, reputation −250…−800, hardware −1, heat reset. Tools stay.</p>'
    }
  },
  {
    id: '05-isi-ve-iz',
    tr: {
      title: '05 · Isı ve iz',
      body: '<h3>Isı ve iz</h3><p>Her eylem ısı üretir. %100\'e ulaşırsa <b>iz sürme</b> başlar ve yakalanırsın.</p><p>Düşürmek için: <code>logwipe</code>, VPN katmanı, işi erken bitirmek, gereksiz tarama yapmamak.</p><p>Aynı araç kombinasyonunu tekrarlamak "MO" oluşturur; FBI seni daha hızlı tanır.</p>'
    },
    en: {
      title: '05 · Heat and trace',
      body: '<h3>Heat and trace</h3><p>Every action adds heat. At 100% a <b>trace</b> starts and you get caught.</p><p>Lower it with: <code>logwipe</code>, a VPN hop, finishing early, avoiding unnecessary scans.</p><p>Repeating the same tool combo builds an "MO"; the FBI identifies you faster.</p>'
    }
  },
  {
    id: '06-guvenlik-ve-etik',
    tr: {
      title: '06 · Güvenlik ve etik',
      body: '<h3>Güvenlik ve etik</h3><p>Bu oyun tamamen kurgusaldır. Gerçek sistemlere saldırı öğretmez; kavramları ve savunmayı öğretir.</p><p>Gerçek hayatta izinsiz erişim suçtur. İyi bir operatör, yetkisi olmayan sisteme dokunmaz; bulduğu açığı sorumlu şekilde bildirir.</p>'
    },
    en: {
      title: '06 · Security and ethics',
      body: '<h3>Security and ethics</h3><p>This game is fiction. It does not teach attacks on real systems; it teaches concepts and defense.</p><p>Unauthorized access is a crime in real life. A good operator does not touch systems without permission and reports findings responsibly.</p>'
    }
  },
  {
    id: '99-sozluk',
    tr: {
      title: '99 · Sözlük',
      body: '<h3>Sözlük</h3><p><b>Port:</b> servisin kapısı. <b>Handshake:</b> iki tarafın el sıkışması (Wi-Fi/ TLS). <b>Hash:</b> tek yönlü özet. <b>Proxy:</b> aracı sunucu. <b>Tor:</b> katmanlı anonimlik ağı. <b>Trace:</b> iz sürme. <b>MO:</b> tekrarlanan yöntem imzası.</p>'
    },
    en: {
      title: '99 · Glossary',
      body: '<h3>Glossary</h3><p><b>Port:</b> a service door. <b>Handshake:</b> two-party negotiation (Wi-Fi/TLS). <b>Hash:</b> one-way digest. <b>Proxy:</b> relay server. <b>Tor:</b> layered anonymity network. <b>Trace:</b> tracking attempt. <b>MO:</b> repeated method signature.</p>'
    }
  }
];

const MAIL = [
  {
    id: 'm1',
    tr: {
      subj: 'Görev 01 · İlk Kapı',
      meta: 'anonim · 3 saat önce · ödeme emanette',
      body: 'Coretek lojistik firmasının eski bir sunucusu hâlâ açık. Senden tek bir şey istiyorum: o sunucuda hangi servislerin çalıştığını doğrula.\n\nHedef: 10.20.4.11\nKanıt: port listesi + servis sürümleri\n\nİz bırakma.',
      pay: '₿ 250 · itibar +120 · zorluk ★'
    },
    reward: { money: 250, rep: 120, heat: 8, difficulty: 1 }
  },
  {
    id: 'm2',
    tr: {
      subj: 'Hoş geldin',
      meta: 'anonim · dün · şifreli',
      body: 'Sistemi kurdun. İyi.\n\nKurallar basit: hedefe zarar verme, kanıtı getir, izini sil. Isı yükselirse FBI seni bulur; listede adın çıkarsa işler değişir.\n\nAraçlarını seviye atlayarak aç. Playbook\'u oku. Acele etme.',
      pay: '—'
    },
    reward: null
  }
];

function tr(key, vars) {
  const dict = I18N[window.LANG] || I18N.tr;
  let s = dict[key] != null ? dict[key] : (I18N.tr[key] != null ? I18N.tr[key] : key);
  if (vars) Object.keys(vars).forEach(k => { s = s.replace('%{' + k + '}', vars[k]); });
  return s;
}
function docById(id) {
  const d = DOCS.find(x => x.id === id);
  return d ? (d[window.LANG] || d.tr) : { title: id, body: '' };
}
