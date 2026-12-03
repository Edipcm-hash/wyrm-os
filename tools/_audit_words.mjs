import { chromium } from 'playwright';
const BASE = 'file:///C:/Users/Administrator/Desktop/WYRM-OS/prototype/index.html';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
await ctx.addInitScript(() => localStorage.setItem('wyrm.lang', 'en'));
const page = await ctx.newPage();
await page.goto(BASE + '?shot=desktop&app=browser');
await page.waitForTimeout(900);

const RE = /\b(ve|bir|için|ile|gibi|yok|var|daha|çok|sonra|önce|olarak|olan|tüm|her|bu|şu|tara|gizli|dizini|al|gönder|rapor|görev|kanıt|hedef|dosya|kullanıcı|şifre|sunucu|kayıt|ödeme|tamir|ittifak|güven|sözleşme|çalış|başla|bitir|aç|kapat|oku|yaz|bul|gir)\b/i;

async function scan(sel) {
  return await page.evaluate(s => {
    const re = /\b(ve|bir|için|ile|gibi|yok|var|daha|çok|sonra|önce|olarak|olan|tüm|her|bu|şu|tara|gizli|dizini|al|gönder|rapor|görev|kanıt|hedef|dosya|kullanıcı|şifre|sunucu|kayıt|ödeme|tamir|ittifak|güven|sözleşme)\b/i;
    return [...new Set(Array.from(document.querySelectorAll(s + ' *'))
      .filter(e => e.children.length === 0)
      .map(e => e.textContent.trim())
      .filter(t => t.length > 2 && re.test(t)))].slice(0, 6);
  }, sel);
}

const keys = await page.evaluate(() => Object.keys(SITES));
let bad = 0;
for (const k of keys) {
  await page.fill('.bw-addr', k); await page.press('.bw-addr', 'Enter'); await page.waitForTimeout(180);
  const r = await scan('.bw-view');
  if (r.length) { bad++; console.log('SITE', k, JSON.stringify(r)); }
}
console.log('sites flagged:', bad, '/', keys.length);

let appBad = 0;
for (const id of await page.evaluate(() => APPS.map(a => a.id))) {
  await page.evaluate(x => { for (const [w] of Array.from(openWins)) closeApp(w); openApp(x); }, id);
  await page.waitForTimeout(350);
  const r = await scan('body');
  if (r.length) { appBad++; console.log('APP', id, JSON.stringify(r)); }
}
console.log('apps flagged:', appBad);
await browser.close();
