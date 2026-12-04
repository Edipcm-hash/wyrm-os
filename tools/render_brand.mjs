import { chromium } from 'playwright';
import fs from 'node:fs';

const SVG = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
<circle cx="32" cy="32" r="29.5" fill="none" stroke="#7cffb2" stroke-opacity=".28" stroke-width="1" stroke-dasharray="3 7"/>
<circle cx="32" cy="32" r="24" fill="none" stroke="#7cffb2" stroke-opacity=".5" stroke-width=".8" stroke-dasharray="1 6"/>
<path d="M16 54 L20 42 L24 34 L12 22 L26 30 L22 12 L32 28 L40 24 L54 30 L56 36 L48 38 L46 41 L44 38 L48 46 L40 46 L36 42 L34 52 L24 56 Z" fill="#7cffb2"/>
<path d="M40 31 L47 33 L43 37 Z" fill="#05070a"/>
<circle cx="43.5" cy="34" r="1.1" fill="#ffd166"/><circle cx="51" cy="33" r="0.8" fill="#05070a"/>
<path d="M36 42 L46 41" stroke="#05070a" stroke-width=".8" fill="none" opacity=".6"/>
</svg>`;

const html = `<!doctype html><html><body style="margin:0;background:transparent">
<div id="box" style="width:512px;height:512px;display:flex;align-items:center;justify-content:center;background:#05100b">
${SVG.replace('<svg ', '<svg width="440" height="440" ')}
</div></body></html>`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 });
await p.setContent(html);
await p.waitForTimeout(300);
await p.locator('#box').screenshot({ path: 'C:/Users/Administrator/Desktop/WYRM-OS/shots/brand-512.png' });
await b.close();
console.log('rendered');
