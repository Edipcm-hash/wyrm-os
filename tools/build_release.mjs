import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = 'C:/Users/Administrator/Desktop/WYRM-OS';
const js = path.join(root, 'prototype/js');
const shots = path.join(root, 'docs/screenshots');
const out = path.join(root, 'dist/hashed');
fs.mkdirSync(out, { recursive: true });

// build-time i18n doğrulama
let keys = new Set();
let dup = 0;
for (const f of fs.readdirSync(js).filter(x => /^i18n\.(trmap|content)/.test(x))) {
  const src = fs.readFileSync(path.join(js, f), 'utf8');
  const m = src.match(/\{[\s\S]*\}/);
  if (!m) continue;
  let obj;
  try { obj = JSON.parse(m[0]); } catch { continue; }
  for (const k of Object.keys(obj)) {
    if (keys.has(k)) dup++;
    keys.add(k);
  }
}
if (keys.size < 1000) throw new Error('i18n anahtar sayısı düşük: ' + keys.size);

// hash'li asset manifestosu
const manifest = {};
for (const f of fs.readdirSync(shots).filter(x => x.endsWith('.png'))) {
  const buf = fs.readFileSync(path.join(shots, f));
  const h = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 12);
  const dest = f.replace(/\.png$/, '-' + h + '.png');
  fs.copyFileSync(path.join(shots, f), path.join(out, dest));
  manifest[f] = { file: dest, sha256: h, bytes: buf.length };
}
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(JSON.stringify({ i18nKeys: keys.size, duplicates: dup, assets: Object.keys(manifest).length, out }, null, 1));
