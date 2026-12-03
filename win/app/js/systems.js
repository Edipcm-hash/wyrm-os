/* WYRM OS — P1 sistemleri: donanım/blackmarket, dosya yöneticisi, tarayıcı, terminal */
'use strict';

/* ================================================================== donanım */
const HW_DB = {
  cpu: [
    { id: 'cpu_i3_12100f', name: 'Intel i3-12100F', socket: 'LGA1700', cores: 4, threads: 8, ghz: 4.3, tdp: 58, perf: 3, price: 6000, minLvl: 1 },
    { id: 'cpu_i5_12400f', name: 'Intel i5-12400F', socket: 'LGA1700', cores: 6, threads: 12, ghz: 4.4, tdp: 65, perf: 4, price: 12000, minLvl: 3 },
    { id: 'cpu_i5_13600k', name: 'Intel i5-13600K', socket: 'LGA1700', cores: 14, threads: 20, ghz: 5.1, tdp: 125, perf: 6, price: 26000, minLvl: 8 },
    { id: 'cpu_i7_13700k', name: 'Intel i7-13700K', socket: 'LGA1700', cores: 16, threads: 24, ghz: 5.4, tdp: 125, perf: 8, price: 42000, minLvl: 12 },
    { id: 'cpu_i9_14900k', name: 'Intel i9-14900K', socket: 'LGA1700', cores: 24, threads: 32, ghz: 6.0, tdp: 253, perf: 10, price: 78000, minLvl: 20 },
    { id: 'cpu_r5_5600', name: 'AMD Ryzen 5 5600', socket: 'AM4', cores: 6, threads: 12, ghz: 4.4, tdp: 65, perf: 4, price: 11000, minLvl: 4 },
    { id: 'cpu_r7_5800x3d', name: 'AMD Ryzen 7 5800X3D', socket: 'AM4', cores: 8, threads: 16, ghz: 4.5, tdp: 105, perf: 7, price: 28000, minLvl: 10 },
    { id: 'cpu_r5_7600', name: 'AMD Ryzen 5 7600', socket: 'AM5', cores: 6, threads: 12, ghz: 5.1, tdp: 65, perf: 6, price: 24000, minLvl: 9 },
    { id: 'cpu_r7_7800x3d', name: 'AMD Ryzen 7 7800X3D', socket: 'AM5', cores: 8, threads: 16, ghz: 5.0, tdp: 120, perf: 9, price: 46000, minLvl: 15 },
    { id: 'cpu_r9_7950x', name: 'AMD Ryzen 9 7950X', socket: 'AM5', cores: 16, threads: 32, ghz: 5.7, tdp: 170, perf: 10, price: 82000, minLvl: 22 }
  ],
  mb: [
    { id: 'mb_b660m', name: 'ASUS B660M-K', socket: 'LGA1700', ram: 'DDR4', maxRam: 128, slots: 2, pcie: 4, price: 8000, minLvl: 1 },
    { id: 'mb_z790', name: 'MSI Z790 Tomahawk', socket: 'LGA1700', ram: 'DDR5', maxRam: 192, slots: 4, pcie: 5, price: 26000, minLvl: 8 },
    { id: 'mb_b550m', name: 'Gigabyte B550M', socket: 'AM4', ram: 'DDR4', maxRam: 128, slots: 4, pcie: 4, price: 14000, minLvl: 6 },
    { id: 'mb_x570', name: 'ASUS X570-Pro', socket: 'AM4', ram: 'DDR4', maxRam: 128, slots: 4, pcie: 4, price: 30000, minLvl: 12 },
    { id: 'mb_b650m', name: 'ASRock B650M', socket: 'AM5', ram: 'DDR5', maxRam: 128, slots: 2, pcie: 4, price: 24000, minLvl: 9 },
    { id: 'mb_x670e', name: 'ASUS X670E Hero', socket: 'AM5', ram: 'DDR5', maxRam: 192, slots: 4, pcie: 5, price: 64000, minLvl: 18 }
  ],
  ram: [
    { id: 'ram_8_ddr4', name: '8GB DDR4-2666', type: 'DDR4', gb: 8, speed: 2666, price: 1800, minLvl: 1 },
    { id: 'ram_16_ddr4', name: '16GB DDR4-3200 (2x8)', type: 'DDR4', gb: 16, speed: 3200, price: 3500, minLvl: 1 },
    { id: 'ram_32_ddr4', name: '32GB DDR4-3600 (2x16)', type: 'DDR4', gb: 32, speed: 3600, price: 7000, minLvl: 5 },
    { id: 'ram_64_ddr4', name: '64GB DDR4-3600 (2x32)', type: 'DDR4', gb: 64, speed: 3600, price: 15000, minLvl: 10 },
    { id: 'ram_16_ddr5', name: '16GB DDR5-5600', type: 'DDR5', gb: 16, speed: 5600, price: 9000, minLvl: 8 },
    { id: 'ram_32_ddr5', name: '32GB DDR5-6000', type: 'DDR5', gb: 32, speed: 6000, price: 16000, minLvl: 10 },
    { id: 'ram_64_ddr5', name: '64GB DDR5-6000', type: 'DDR5', gb: 64, speed: 6000, price: 32000, minLvl: 15 },
    { id: 'ram_128_ddr5', name: '128GB DDR5-5600', type: 'DDR5', gb: 128, speed: 5600, price: 70000, minLvl: 22 }
  ],
  gpu: [
    { id: 'gpu_1650', name: 'GTX 1650 4GB', power: 75, length: 229, vram: 4, perf: 2, price: 12000, minLvl: 1 },
    { id: 'gpu_3050', name: 'RTX 3050 8GB', power: 130, length: 242, vram: 8, perf: 4, price: 22000, minLvl: 5 },
    { id: 'gpu_3060', name: 'RTX 3060 12GB', power: 170, length: 242, vram: 12, perf: 5, price: 38000, minLvl: 8 },
    { id: 'gpu_4070', name: 'RTX 4070 12GB', power: 200, length: 244, vram: 12, perf: 7, price: 72000, minLvl: 14 },
    { id: 'gpu_4080', name: 'RTX 4080 16GB', power: 320, length: 336, vram: 16, perf: 9, price: 120000, minLvl: 22 },
    { id: 'gpu_7900xtx', name: 'RX 7900 XTX 24GB', power: 355, length: 287, vram: 24, perf: 9, price: 110000, minLvl: 20 }
  ],
  nic: [
    { id: 'nic_1g', name: '1G Ethernet (onboard)', speed: 1000, price: 0, minLvl: 1 },
    { id: 'nic_25g', name: '2.5G PCIe NIC', speed: 2500, price: 4000, minLvl: 4 },
    { id: 'nic_wifi6e', name: 'Wi-Fi 6E + BT 5.3', speed: 2400, price: 6500, minLvl: 6 },
    { id: 'nic_10g', name: '10G SFP+ NIC', speed: 10000, price: 12000, minLvl: 10 },
    { id: 'nic_10g2', name: '10G Dual Port NIC', speed: 20000, price: 22000, minLvl: 16 }
  ],
  psu: [
    { id: 'psu_550', name: '550W 80+ Bronze', watts: 550, price: 4500, minLvl: 1 },
    { id: 'psu_750', name: '750W 80+ Gold', watts: 750, price: 9000, minLvl: 6 },
    { id: 'psu_1000', name: '1000W 80+ Platinum', watts: 1000, price: 18000, minLvl: 12 },
    { id: 'psu_1200', name: '1200W 80+ Titanium', watts: 1200, price: 28000, minLvl: 18 }
  ],
  ssd: [
    { id: 'ssd_512', name: '512GB NVMe', gb: 512, price: 3000, minLvl: 1 },
    { id: 'ssd_1t', name: '1TB NVMe', gb: 1024, price: 5500, minLvl: 4 },
    { id: 'ssd_2t', name: '2TB NVMe', gb: 2048, price: 10000, minLvl: 8 },
    { id: 'ssd_4t', name: '4TB NVMe', gb: 4096, price: 18000, minLvl: 14 }
  ]
};

const HW_DEFAULT = { cpu: 'cpu_i3_12100f', mb: 'mb_b660m', ram: 'ram_16_ddr4', gpu: 'gpu_1650', nic: 'nic_1g', psu: 'psu_550', ssd: 'ssd_512' };
const HW_LABEL = { cpu: 'İşlemci', mb: 'Anakart', ram: 'RAM', gpu: 'Ekran kartı', nic: 'Ağ kartı', psu: 'Güç kaynağı', ssd: 'Disk' };

function hwItem(cat, id) { return (HW_DB[cat] || []).find(x => x.id === id); }
function hwEnsure() {
  if (!S.hw || !S.hw.cpu) S.hw = Object.assign({}, HW_DEFAULT);
  return S.hw;
}
function hw() { return hwEnsure(); }
function hwCheck(cat, id) {
  const H = hw();
  const p = hwItem(cat, id);
  if (!p) return 'unknown part';
  const cpu = hwItem('cpu', H.cpu), mb = hwItem('mb', H.mb), ram = hwItem('ram', H.ram), psu = hwItem('psu', H.psu), gpu = hwItem('gpu', H.gpu);
  if (cat === 'cpu' && p.socket !== mb.socket) return 'soket uyumsuz: ' + p.socket + ' ≠ ' + mb.socket;
  if (cat === 'mb') {
    if (p.socket !== cpu.socket) return 'anakart ' + p.socket + ', CPU ' + cpu.socket;
    if (p.ram !== ram.type) return 'anakart ' + p.ram + ', RAM ' + ram.type;
  }
  if (cat === 'ram') {
    if (p.type !== mb.ram) return 'RAM ' + p.type + ', anakart ' + mb.ram;
    if (p.gb > mb.maxRam) return 'max RAM ' + mb.maxRam + 'GB';
  }
  if (cat === 'gpu') {
    if (p.power + cpu.tdp + 120 > psu.watts) return 'PSU yetersiz: ' + (p.power + cpu.tdp + 120) + 'W > ' + psu.watts + 'W';
    if (p.length > 330) return 'kasa derinliği 330mm, kart ' + p.length + 'mm';
  }
  if (cat === 'psu' && p.watts < cpu.tdp + gpu.power + 120) return 'PSU en az ' + (cpu.tdp + gpu.power + 120) + 'W olmalı';
  return null;
}
function hwBuy(cat, id) {
  const p = hwItem(cat, id);
  if (!p) return;
  if (hw()[cat] === id) { toast('zaten takılı'); return; }
  if (S.level < p.minLvl) { toast('seviye yetersiz · sv ' + p.minLvl + ' gerekli'); return; }
  const err = hwCheck(cat, id);
  if (err) { toast('uyumsuz: ' + err); return; }
  if (S.money < p.price) { toast('para yetersiz · ₿' + p.price + ' gerekli'); return; }
  S.money -= p.price; hw()[cat] = id; save(); renderStatus();
  toast(HW_LABEL[cat] + ' yükseltildi: ' + p.name);
  if (openWins.has('shop')) { const w = openWins.get('shop'); if (w) RENDERERS.shop(w.element.querySelector('.win-body')); }
}
function hwSpeed() {
  const cpu = hwItem('cpu', hw().cpu), nic = hwItem('nic', hw().nic);
  const s = 1.18 - cpu.perf * 0.065 - Math.min(0.18, nic.speed / 60000);
  return Math.max(0.42, Math.min(1.0, s));
}
function hwSummary() {
  const H = hw();
  const cpu = hwItem('cpu', H.cpu), gpu = hwItem('gpu', H.gpu), ram = hwItem('ram', H.ram), mb = hwItem('mb', H.mb), nic = hwItem('nic', H.nic), ssd = hwItem('ssd', H.ssd), psu = hwItem('psu', H.psu);
  return {
    cpuName: cpu.name, cpuCores: cpu.cores, cpuThreads: cpu.threads, cpuGhz: cpu.ghz,
    gpuName: gpu.name, gpuVram: gpu.vram,
    ramGb: ram.gb, ramType: ram.type, ramSpeed: ram.speed, ramMax: mb.maxRam,
    mbName: mb.name, nicName: nic.name, nicSpeed: nic.speed,
    ssdGb: ssd.gb, psuW: psu.watts, powerDraw: cpu.tdp + gpu.power + 120
  };
}

/* ================================================================== dosya sistemi */
function stripHtml(h) {
  return h.replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n\n').replace(/<li>/gi, '· ')
    .replace(/<[^>]+>/g, '').replace(/\n{3,}/g, '\n\n').trim();
}
function buildVFS() {
  const pb = {};
  DOCS.forEach(d => {
    const doc = d[window.LANG] || d.tr;
    pb[d.id + '.md'] = { type: 'file', text: stripHtml(doc.body), read: true };
  });
  return {
    '/home/operator': {
      type: 'dir', children: {
        'readme.txt': { type: 'file', text: 'WYRM OS 2.4 — operatör notları\n\n1) playbook/ oku\n2) Tor Posta\'dan iş al\n3) ısıyı 100 yapma\n4) router paneline 10.20.4.11 üzerinden gir' },
        'playbook': { type: 'dir', children: pb },
        'targets': {
          type: 'dir', children: {
            'coretek.txt': { type: 'file', text: 'coretek.local\n10.20.4.11\nnginx 1.18 · Debian 11\n/backup dizini açık olabilir' },
            '10.20.4.11.txt': { type: 'file', text: 'Router admin paneli\nhttp://10.20.4.11\nkullanıcı: admin\nparola: c0rek!2026\nnot: firmware notlarında varsayılan parola değiştirilmemiş' }
          }
        },
        'notes': {
          type: 'dir', children: {
            'gorev-01.md': { type: 'file', text: '# Görev 01 — İlk Kapı\nhedef: 10.20.4.11\nistenen: port listesi + servis sürümleri\nödeme: ₿250' }
          }
        },
        'tools': {
          type: 'dir', children: {
            'list.txt': { type: 'file', text: TOOLS.map(t => t[0] + '  [' + t[1] + ', sv ' + t[2] + ']').join('\n') }
          }
        }
      }
    }
  };
}
let VFS = null;
function vfs() { if (!VFS) VFS = buildVFS(); return VFS; }
function vfsGet(path) {
  const root = vfs();
  if (path === '/') return { type: 'dir', children: { 'home': { type: 'dir', children: { operator: root['/home/operator'] } } } };
  const parts = path.replace(/^\/+|\/+$/g, '').split('/');
  if (parts[0] === 'home' && parts[1] === 'operator') {
    let node = root['/home/operator'];
    for (let i = 2; i < parts.length && node; i++) node = node.children && node.children[parts[i]];
    return node;
  }
  return null;
}

/* ================================================================== tarayıcı */
const SITES = {
  'start': {
    title: 'WYRM Start',
    html: '<div class="site-home"><h2>WYRM Start</h2><p class="muted">çevrimdışı intranet · simüle ağ</p>' +
      '<div class="links">' +
      '<a data-go="coretek.local">coretek.local</a>' +
      '<a data-go="10.20.4.11">10.20.4.11 · router</a>' +
      '<a data-go="news.wyrm">news.wyrm</a>' +
      '<a data-go="search.wyrm?q=coretek">search.wyrm</a>' +
      '</div><div class="tips">ipucu: adres çubuğuna IP yaz, admin paneline gir.</div></div>'
  },
  'coretek.local': {
    title: 'Coretek Lojistik A.Ş.',
    html: '<div class="site"><div class="url">http://coretek.local</div><h2>Coretek Lojistik A.Ş.</h2>' +
      '<p>Kurumsal müşteri portalı · sürüm 3.2.1<br>Sunucu: nginx 1.18 · Debian 11</p>' +
      '<p class="muted">Bakım 12.12.2026 · Kariyer · İletişim</p>' +
      '<hr><p>Yönetim paneli: <a data-go="10.20.4.11">10.20.4.11</a></p></div>'
  },
  'news.wyrm': {
    title: 'news.wyrm',
    html: '<div class="site"><div class="url">http://news.wyrm</div><h2>Haber akışı</h2>' +
      '<p>· Kimliği belirsiz bir grup, son 48 saatte üç kurumsal ağda iz bıraktı.</p>' +
      '<p>· Coretek, eski sunucularını kapatmadığını doğruladı.</p>' +
      '<p>· FBI "en çok arananlar" listesi güncellendi: 10 yüzsüz poster.</p></div>'
  },
  'search.wyrm': {
    title: 'search.wyrm',
    html: '' // dinamik
  }
};

function siteKey(raw) {
  let u = (raw || '').trim().toLowerCase();
  u = u.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  if (!u) u = 'start';
  if (u === 'start' || u === 'wyrm://start' || u === 'home') return 'start';
  if (u.startsWith('search.wyrm')) return 'search.wyrm';
  return u;
}
function resolveSite(raw) {
  const key = siteKey(raw);
  if (key === 'search.wyrm') {
    const q = (raw.split('?')[1] || '').replace(/q=/, '');
    return {
      title: 'search.wyrm · ' + q,
      html: '<div class="site"><div class="url">http://search.wyrm?q=' + q + '</div><h2>Arama: ' + q + '</h2>' +
        '<p>3 sonuç bulundu</p><p><a data-go="coretek.local">coretek.local — Coretek Lojistik</a></p>' +
        '<p><a data-go="10.20.4.11">10.20.4.11 — yönetim arayüzü</a></p>' +
        '<p><a data-go="news.wyrm">news.wyrm — haber</a></p></div>'
    };
  }
  if (key === '10.20.4.11') return routerSite();
  if (SITES[key]) return SITES[key];
  return {
    title: 'bulunamadı',
    html: '<div class="site err"><div class="url">' + raw + '</div><h2>404 · site bulunamadı</h2>' +
      '<p>Bu adres simüle intranette yok.</p><p><a data-go="start">başlangıç sayfası</a></p></div>'
  };
}
function routerSite() {
  if (!S.net) S.net = { authed: false, port8080: false, ssid: 'EV-WYRM' };
  if (!S.net.authed) {
    return {
      title: '10.20.4.11 · giriş',
      html: '<div class="site"><div class="url">http://10.20.4.11/admin</div><h2>Coretek Router · Admin</h2>' +
        '<p class="muted">varsayılan parola değiştirilmediyse firmware notlarına bak.</p>' +
        '<form class="bw-form" data-admin="1"><label>kullanıcı<input id="rUser" autocomplete="off" /></label>' +
        '<label>parola<input id="rPass" type="password" autocomplete="off" /></label>' +
        '<button class="bw-btn" type="submit">Giriş</button><p class="err" id="rErr"></p></form></div>'
    };
  }
  return {
    title: '10.20.4.11 · panel',
    html: '<div class="site"><div class="url">http://10.20.4.11/admin</div><h2>Router Paneli</h2>' +
      '<p class="muted">admin olarak giriş yapıldı</p>' +
      '<div class="bw-row"><span>Wi-Fi adı</span><input id="rSsid" value="' + (S.net.ssid || 'EV-WYRM') + '" /></div>' +
      '<div class="bw-row"><span>Port 8080</span><button class="bw-btn" data-toggle="8080">' + (S.net.port8080 ? 'AÇIK' : 'KAPALI') + '</button></div>' +
      '<div class="bw-row"><span>Firmware</span><span>v1.4.2 (güncel değil)</span></div>' +
      '<p class="muted">değişiklikler tarayıcıda kalıcıdır; tarama sonuçlarını etkiler.</p></div>'
  };
}

/* ================================================================== render: tarayıcı */
function renderBrowser2(body) {
  body.innerHTML = '';
  const wrap = el('div', 'bw');
  const bar = el('div', 'bw-bar');
  const back = el('button', 'bw-nav', '‹');
  const fwd = el('button', 'bw-nav', '›');
  const home = el('button', 'bw-nav', '⌂');
  const addr = el('input', 'bw-addr');
  const go = el('button', 'bw-go', 'Git');
  bar.append(back, fwd, home, addr, go);
  const view = el('div', 'bw-view');
  wrap.append(bar, view);
  body.appendChild(wrap);

  const hist = ['start']; let hi = 0;

  function paint(key, push) {
    if (push) { hist.splice(hi + 1); hist.push(key); hi = hist.length - 1; }
    const site = resolveSite(key);
    view.innerHTML = site.html;
    addr.value = key === 'start' ? 'wyrm://start' : 'http://' + key;
    wireSite();
  }
  function wireSite() {
    $$('[data-go]', view).forEach(a => a.addEventListener('click', e => {
      e.preventDefault(); paint(a.dataset.go, true); addr.value = 'http://' + a.dataset.go;
    }));
    const form = $('[data-admin]', view);
    if (form) form.addEventListener('submit', e => {
      e.preventDefault();
      const u = $('#rUser', view).value.trim();
      const p = $('#rPass', view).value;
      if (u === 'admin' && p === 'c0rek!2026') {
        S.net = S.net || {}; S.net.authed = true; save();
        paint('10.20.4.11', false); toast('router paneline giriş yapıldı');
      } else {
        $('#rErr', view).textContent = 'hatalı kullanıcı veya parola';
      }
    });
    const tgl = $('[data-toggle="8080"]', view);
    if (tgl) tgl.addEventListener('click', () => {
      S.net.port8080 = !S.net.port8080; save();
      tgl.textContent = S.net.port8080 ? 'AÇIK' : 'KAPALI';
      toast('port 8080 ' + (S.net.port8080 ? 'açıldı' : 'kapatıldı'));
    });
    const ssid = $('#rSsid', view);
    if (ssid) ssid.addEventListener('change', () => {
      S.net.ssid = ssid.value; save(); toast('Wi-Fi adı güncellendi: ' + ssid.value);
    });
  }

  const nav = key => { paint(key, true); };
  go.addEventListener('click', () => nav(siteKey(addr.value)));
  addr.addEventListener('keydown', e => { if (e.key === 'Enter') nav(siteKey(addr.value)); });
  back.addEventListener('click', () => { if (hi > 0) { hi--; paint(hist[hi], false); } });
  fwd.addEventListener('click', () => { if (hi < hist.length - 1) { hi++; paint(hist[hi], false); } });
  home.addEventListener('click', () => nav('start'));
  paint('start', false);
}

/* ================================================================== render: dosya yöneticisi */
function renderFiles2(body) {
  body.innerHTML = '';
  const wrap = el('div', 'fm');
  const bar = el('div', 'fm-bar');
  const up = el('button', 'fm-btn', '↑');
  const home = el('button', 'fm-btn', '⌂');
  const crumb = el('div', 'fm-crumb');
  bar.append(up, home, crumb);
  const main = el('div', 'fm-main');
  const list = el('div', 'fm-list');
  const view = el('div', 'fm-view');
  main.append(list, view);
  wrap.append(bar, main);
  body.appendChild(wrap);

  let path = '/home/operator';
  let selected = null;

  function parent(p) { const s = p.replace(/\/$/, '').split('/'); s.pop(); return s.join('/') || '/'; }
  function render() {
    const node = vfsGet(path);
    crumb.textContent = path;
    list.innerHTML = '';
    if (!node || node.type !== 'dir') { list.textContent = 'dizin bulunamadı'; return; }
    const entries = Object.entries(node.children || {});
    if (!entries.length) list.innerHTML = '<div class="fm-empty">boş dizin</div>';
    entries.forEach(([name, item]) => {
      const row = el('button', 'fm-row' + (item.type === 'dir' ? ' dir' : ''), '<span class="i">' + (item.type === 'dir' ? '▸' : '·') + '</span>' + name);
      row.addEventListener('click', () => {
        if (item.type === 'dir') { path = (path === '/' ? '' : path) + '/' + name; selected = null; render(); view.innerHTML = '<div class="fm-empty">dosya seç</div>'; }
        else { selected = name; showFile(item, name); }
        $$('.fm-row', list).forEach(r => r.classList.remove('on'));
        row.classList.add('on');
      });
      list.appendChild(row);
    });
  }
  function showFile(item, name) {
    view.innerHTML = '<div class="fm-head">' + name + '</div><pre class="fm-text">' +
      (item.text || '(ikili dosya)').replace(/</g, '&lt;') + '</pre>' +
      '<button class="fm-open">Terminalde aç</button>';
    $('.fm-open', view).addEventListener('click', () => { openApp('terminal'); toast('cat ' + name); });
  }
  up.addEventListener('click', () => { path = parent(path); render(); });
  home.addEventListener('click', () => { path = '/home/operator'; render(); });
  render();
  const firstNode = vfsGet(path);
  const firstFile = Object.entries((firstNode && firstNode.children) || {}).find(([, it]) => it.type === 'file');
  if (firstFile) showFile(firstFile[1], firstFile[0]);
  else view.innerHTML = '<div class="fm-empty">dosya seç</div>';
}

/* ================================================================== render: blackmarket */
function renderMarket(body) {
  body.innerHTML = '';
  const H = hw();
  const sum = hwSummary();
  const head = el('div', 'mk-head');
  head.innerHTML = '<div><b>BLACKMARKET</b><span class="muted"> · yasal değil, gerçek değil</span></div>' +
    '<div class="mk-money">₿ ' + S.money.toLocaleString('tr-TR') + '</div>';
  body.appendChild(head);

  const sys = el('div', 'mk-sys');
  sys.innerHTML = '<div class="mk-sys-t">SİSTEM</div>' +
    '<div class="mk-sys-grid">' +
    '<span>CPU</span><b>' + sum.cpuName + '</b>' +
    '<span>Anakart</span><b>' + sum.mbName + '</b>' +
    '<span>RAM</span><b>' + sum.ramGb + 'GB ' + sum.ramType + ' / max ' + sum.ramMax + 'GB</b>' +
    '<span>GPU</span><b>' + sum.gpuName + '</b>' +
    '<span>NIC</span><b>' + sum.nicName + '</b>' +
    '<span>PSU</span><b>' + sum.psuW + 'W · yük ' + sum.powerDraw + 'W</b>' +
    '</div>' +
    '<div class="mk-warn">uyumluluk: soket / RAM tipi / PSU / kasa derinliği kontrol edilir</div>';
  body.appendChild(sys);

  const tabs = el('div', 'mk-tabs');
  const cats = ['cpu', 'mb', 'ram', 'gpu', 'nic', 'psu', 'ssd'];
  let active = 'cpu';
  const grid = el('div', 'mk-grid');

  function renderCat(cat) {
    active = cat;
    $$('.mk-tab', tabs).forEach(t => t.classList.toggle('on', t.dataset.cat === cat));
    grid.innerHTML = '';
    HW_DB[cat].forEach(p => {
      const owned = H[cat] === p.id;
      const err = hwCheck(cat, p.id);
      const locked = S.level < p.minLvl;
      const poor = S.money < p.price;
      const card = el('div', 'mk-card' + (owned ? ' owned' : ''));
      card.innerHTML = '<div class="mk-name">' + p.name + '</div>' +
        '<div class="mk-spec">' + specLine(cat, p) + '</div>' +
        '<div class="mk-foot"><span class="mk-price' + (poor ? ' poor' : '') + '">₿ ' + p.price.toLocaleString('tr-TR') + '</span>' +
        '<span class="mk-lvl">sv ' + p.minLvl + '</span></div>' +
        (owned ? '<div class="mk-tag">takılı</div>' : err ? '<div class="mk-tag bad">uyumsuz: ' + err + '</div>' : locked ? '<div class="mk-tag">kilitli</div>' : '');
      if (!owned) {
        const b = el('button', 'mk-buy', 'SATIN AL');
        b.disabled = !!err || locked || poor;
        b.addEventListener('click', () => hwBuy(cat, p.id));
        card.appendChild(b);
      }
      grid.appendChild(card);
    });
  }
  function specLine(cat, p) {
    if (cat === 'cpu') return p.socket + ' · ' + p.cores + 'C/' + p.threads + 'T · ' + p.ghz + 'GHz · ' + p.tdp + 'W';
    if (cat === 'mb') return p.socket + ' · ' + p.ram + ' · max ' + p.maxRam + 'GB · PCIe ' + p.pcie;
    if (cat === 'ram') return p.type + ' · ' + p.gb + 'GB · ' + p.speed + 'MT/s';
    if (cat === 'gpu') return p.vram + 'GB · ' + p.power + 'W · ' + p.length + 'mm';
    if (cat === 'nic') return p.speed >= 1000 ? (p.speed / 1000) + ' Gbps' : p.speed + ' Mbps';
    if (cat === 'psu') return p.watts + 'W 80+';
    if (cat === 'ssd') return p.gb + 'GB NVMe';
    return '';
  }
  cats.forEach(c => {
    const b = el('button', 'mk-tab' + (c === active ? ' on' : ''), HW_LABEL[c]);
    b.dataset.cat = c;
    b.addEventListener('click', () => renderCat(c));
    tabs.appendChild(b);
  });
  body.append(tabs, grid);
  renderCat(active);
}

/* ================================================================== render: terminal */
function neofetchText() {
  const s = hwSummary();
  const pad = (k, v) => k.padEnd(9) + v;
  return [
    '      ◈◈◈        ' + S.nick + '@wyrm',
    '    ◈◈   ◈◈      ' + '---------------',
    '   ◈◈ ◉ ◉ ◈◈     ' + pad('OS', 'WyrmOS 2.4 "Kırmızı Çağ"'),
    '   ◈◈  ◈  ◈◈     ' + pad('Kernel', '6.8.0-wyrm'),
    '    ◈◈◈◈◈◈◈      ' + pad('Uptime', uptime()),
    '      ◈◈◈        ' + pad('Shell', 'zsh-sim'),
    '                 ' + pad('CPU', s.cpuName + ' (' + s.cpuCores + 'C/' + s.cpuThreads + 'T @ ' + s.cpuGhz + 'GHz)'),
    '                 ' + pad('GPU', s.gpuName),
    '                 ' + pad('RAM', s.ramGb + 'GB ' + s.ramType + '-' + s.ramSpeed + ' / ' + s.ramMax + 'GB'),
    '                 ' + pad('Disk', s.ssdGb + 'GB NVMe'),
    '                 ' + pad('NIC', s.nicName),
    '                 ' + pad('Rep', S.rep + '   ₿ ' + S.money + '   sv ' + S.level),
    '                 ' + pad('Tools', TOOLS.length + ' · jobs ' + JOBS.filter(j => j.status === 'running').length)
  ].join('\n');
}
function uptime() {
  const ms = Date.now() - (S.created || Date.now());
  const m = Math.floor(ms / 60000);
  return Math.floor(m / 60) + 's ' + (m % 60) + 'dk';
}

function renderTerminal2(body) {
  body.innerHTML = '';
  const term = el('div', 'term');
  const out = el('div', 'term-out');
  const line = el('div', 'term-line');
  const ps1 = el('span', 'ps1', S.nick + '@wyrm:~$');
  const inp = el('input');
  inp.autocomplete = 'off'; inp.spellcheck = false;
  line.append(ps1, inp);
  term.append(out, line);
  body.appendChild(term);

  let cwd = '/home/operator';
  const print = (html, cls) => {
    const d = el('div', cls || '', html);
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
  };
  const printRaw = t => print(t.replace(/&/g, '&amp;').replace(/</g, '&lt;'));

  print('<span class="ok">' + neofetchText().replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>');
  print('');
  print('<span class="dim">yardım için </span><span class="cmd">help</span>');
  print('');

  const hist = []; let hi = -1;
  const run = raw => {
    const cmdline = raw.trim();
    print('<span class="cmd">' + S.nick + '@wyrm:' + cwd.replace('/home/operator', '~') + '$ ' + cmdline.replace(/</g, '&lt;') + '</span>');
    if (!cmdline) return;
    hist.push(cmdline); hi = hist.length;
    const [cmd, ...args] = cmdline.split(/\s+/);
    const a0 = args[0] || '', a1 = args[1] || '', a2 = args[2] || '';
    const abs = p => (!p ? cwd : p.startsWith('/') ? p : (cwd === '/' ? '' : cwd) + '/' + p).replace(/\/+/g, '/');
    switch (cmd) {
      case 'help':
        print(['komutlar:',
          '  ls [dizin]              dosyalar',
          '  cd <dizin>              dizin değiştir',
          '  pwd                     geçerli dizin',
          '  cat <dosya>             dosya oku',
          '  neofetch                sistem bilgisi',
          '  curl <adres>            siteyi getir',
          '  open <uygulama>         uygulama aç',
          '  job start <tip> [hedef] iş başlat',
          '  jobs / cancel <id>      işler',
          '  logwipe                 ısı -15',
          '  ifconfig / ping / whois / ps / free / df / top',
          '  man <komut> / history / clear / exit'].join('\n'));
        break;
      case 'ls': {
        const node = vfsGet(abs(a0));
        if (!node || node.type !== 'dir') { print('ls: ' + (a0 || cwd) + ': dizin yok', 'err'); break; }
        print(Object.entries(node.children).map(([n, it]) => (it.type === 'dir' ? n + '/' : n)).join('   '));
        break;
      }
      case 'cd': {
        const target = a0 === '..' ? cwd.replace(/\/[^/]+$/, '') || '/' : abs(a0 || '/home/operator');
        const node = vfsGet(target);
        if (node && node.type === 'dir') { cwd = target; ps1.textContent = S.nick + '@wyrm:' + cwd.replace('/home/operator', '~') + '$'; }
        else print('cd: ' + (a0 || '') + ': dizin yok', 'err');
        break;
      }
      case 'pwd': print(cwd); break;
      case 'cat': {
        const node = vfsGet(abs(a0));
        if (node && node.type === 'file') printRaw(node.text);
        else print('cat: ' + (a0 || '') + ': dosya yok', 'err');
        break;
      }
      case 'neofetch': print('<span class="ok">' + neofetchText().replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>'); break;
      case 'uname': print('Linux wyrm 6.8.0-wyrm #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux'); break;
      case 'free': {
        const s = hwSummary();
        print('               total        used        free\nMem:        ' + (s.ramGb * 1024) + '        ' + Math.round(s.ramGb * 1024 * 0.38) + '        ' + Math.round(s.ramGb * 1024 * 0.62));
        break;
      }
      case 'df': {
        const s = hwSummary();
        print('Filesystem      Size  Used Avail Use% Mounted on\n/dev/nvme0n1p2  ' + s.ssdGb + 'G  ' + Math.round(s.ssdGb * 0.42) + 'G  ' + Math.round(s.ssdGb * 0.58) + 'G  42% /');
        break;
      }
      case 'ps':
        print('  PID TTY          TIME CMD\n  812 ?        00:00:04 tor\n  990 tty1     00:00:01 wyrm-shell\n 1024 tty1     00:00:00 wyrm-ai\n 1337 tty1     00:00:00 ' + S.nick + '-session');
        break;
      case 'top':
        print('top - 12:00:01 up 4:12,  1 user,  load average: 0.42, 0.38, 0.31\nTasks: 214 total,   1 running\n%Cpu(s):  ' + (10 + (S.heat | 0)) + '.0 us\nMiB Mem :  32768.0 total');
        break;
      case 'ifconfig':
        print('eth0: flags=4163<UP,BROADCAST,RUNNING>  mtu 1500\n        inet 10.0.4.23  netmask 255.255.255.0\n        ether 02:42:ac:11:00:02\nlo: flags=73<UP,LOOPBACK>  mtu 65536\n        inet 127.0.0.1  netmask 255.0.0.0');
        break;
      case 'curl': {
        const site = resolveSite(a0 || 'start');
        printRaw(stripHtml(site.html).slice(0, 600) || '(boş)');
        break;
      }
      case 'open': {
        const map = { terminal: 'terminal', mail: 'mail', browser: 'browser', files: 'files', market: 'shop', shop: 'shop', playbook: 'playbook', jobs: 'jobs', rank: 'rank', settings: 'settings' };
        if (map[a0]) { openApp(map[a0]); print('açıldı: ' + a0, 'dim'); }
        else print('open: bilinmeyen uygulama ' + a0, 'err');
        break;
      }
      case 'ping':
        print('PING ' + (a0 || '10.20.4.11') + ' 56(84) bytes of data.');
        for (let i = 0; i < 3; i++) print('64 bytes from ' + (a0 || '10.20.4.11') + ': icmp_seq=' + (i + 1) + ' ttl=63 time=' + (1.2 + Math.random()).toFixed(2) + ' ms', 'dim');
        break;
      case 'whois':
        print(['Domain: coretek.local', 'IP: ' + (a0 || '10.20.4.11'), 'Owner: Coretek Lojistik A.Ş.', 'Country: TR', 'Updated: 2026-09-14'].join('\n'));
        break;
      case 'job': {
        if (a0 === 'start' || a0 === 'run') {
          const j = startJob(a1 || 'recon', a2 || '10.20.4.11');
          if (j) print('[+] job #' + j.id + ' başladı · ' + j.dur + 's · ETA', 'ok');
          else print('bilinmeyen tip: ' + a1, 'err');
        } else print('kullanım: job start <recon|dirb|handshake|auth|server|corp> <hedef>', 'warn');
        break;
      }
      case 'jobs': print(JOBS.length ? JOBS.map(j => '#' + j.id + ' ' + j.type + ' ' + j.target + ' ' + j.status + ' ' + Math.round(j.elapsed / j.dur * 100) + '%').join('\n') : 'iş yok'); break;
      case 'cancel': {
        const j = JOBS.find(x => x.id === parseInt(a0, 10) && x.status === 'running');
        if (j) { j.status = 'cancelled'; S.heat = Math.min(100, S.heat + 4); save(); renderStatus(); print('[!] #' + j.id + ' iptal', 'warn'); }
        else print('iptal edilecek iş yok', 'warn');
        break;
      }
      case 'logwipe': S.heat = Math.max(0, S.heat - 15); save(); renderStatus(); print('[+] izler temizlendi · ısı -15', 'ok'); break;
      case 'man': print((a0 || 'help') + ' — WYRM OS kılavuzu: playbook/ dizinine bak.'); break;
      case 'history': print(hist.map((h, i) => '  ' + (i + 1) + '  ' + h).join('\n')); break;
      case 'whoami': print(S.nick + ' · operator · sv ' + S.level); break;
      case 'date': print(now().toString()); break;
      case 'sudo': print('zaten root\'sun. burada herkes tanrı, sorun orada.', 'warn'); break;
      case 'clear': out.innerHTML = ''; break;
      case 'exit': closeApp('terminal'); break;
      default: print(cmd + ': komut bulunamadı. help yaz.', 'err');
    }
    print('');
  };

  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') { const v = inp.value; inp.value = ''; run(v); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { if (hi > 0) { hi--; inp.value = hist[hi]; } e.preventDefault(); }
    else if (e.key === 'ArrowDown') { if (hi < hist.length - 1) { hi++; inp.value = hist[hi]; } else { hi = hist.length; inp.value = ''; } e.preventDefault(); }
  });
  setTimeout(() => inp.focus(), 100);
}

/* ================================================================== bağla */
hwEnsure();
if (typeof RENDERERS !== 'undefined') {
  RENDERERS.shop = renderMarket;
  RENDERERS.files = renderFiles2;
  RENDERERS.browser = renderBrowser2;
  RENDERERS.terminal = renderTerminal2;
  const shopApp = (typeof APPS !== 'undefined') ? APPS.find(a => a.id === 'shop') : null;
  if (shopApp) { shopApp.name = 'app.market'; shopApp.icon = '₿'; }
}
const setWH = (id, w, h) => { const a = APPS.find(x => x.id === id); if (a) { a.w = w; a.h = h; } };
setWH('browser', 940, 620);
setWH('files', 840, 540);
setWH('shop', 900, 620);
setWH('terminal', 780, 500);
setWH('playbook', 900, 640);

window.hwSpeed = hwSpeed;
window.hwSummary = hwSummary;
window.HW_DB = HW_DB;
