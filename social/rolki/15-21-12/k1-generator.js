#!/usr/bin/env node
// Liczba dnia (F4) bez mapy: node src/k1.js <k1.json> [--podglad]
// Styl jak w rolkach z mapą (kalka, tusz, logo, Atkinson). Liczby z komunikatu GUS wpisane w JSON-ie.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dlugoscPliku, wykryjCisze, czasyZNagrania, czasySzacowane, przesun, OGON } from './audio.js';
import { KOLORY } from './strona.js';

const require = createRequire(import.meta.url);
const KORZEN = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const FPS = 30;
const K = KOLORY;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function html(r) {
  const assets = join(KORZEN, 'assets');
  const plik = (n) => pathToFileURL(join(assets, n)).href;
  const font = (w) => ['latin', 'latin-ext'].map((z) => `@font-face{font-family:A;font-weight:${w};src:url(${plik(`fonts/atkinson-hyperlegible-next-${z}-${w}-normal.woff2`)}) format('woff2');}`).join('');
  const sceny = r.sceny.map((s, i) => {
    let tresc = '';
    if (s.typ === 'liczba') tresc = `<div class="duza">${esc(s.liczba)}</div><div class="podpis">${esc(s.podpis)}</div>`;
    if (s.typ === 'koszyk') tresc = `<div class="kosz"><div class="duza m">${esc(s.od)}</div><div class="strz">↓</div><div class="duza">${esc(s.do)}</div></div><div class="podpis">${esc(s.podpis)}</div>`;
    if (s.typ === 'slupki') {
      const max = Math.max(...s.slupki.map((b) => Math.abs(b.v)));
      tresc = `<div class="sl">${s.slupki.map((b, j) => `<div class="w"><div class="et"><span>${esc(b.nazwa)}</span><b>${esc(b.tekst)}</b></div><div class="tor"><i class="${b.v < 0 ? 'neg' : ''}" data-w="${(Math.abs(b.v) / max * 100).toFixed(1)}" data-j="${j}"></i></div></div>`).join('')}</div>${s.podpis ? `<div class="podpis">${esc(s.podpis)}</div>` : ''}`;
    }
    if (s.typ === 'tekst') tresc = `<div class="tekst">${s.linie.map((l) => `<div>${esc(l)}</div>`).join('')}</div>`;
    return `<section data-i="${i}"><h1>${s.teza.map((l) => `<div class="l">${esc(l)}</div>`).join('')}</h1>${tresc}</section>`;
  }).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
${font(400)}${font(700)}${font(800)}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:${K.kalka};font-family:A,sans-serif;color:${K.tusz}}
#glowa{position:absolute;left:0;width:1080px;top:212px;display:flex;justify-content:center}
#glowa img{height:80px;width:auto}
section{position:absolute;inset:0;opacity:0}
h1{position:absolute;left:60px;top:322px;width:960px;text-align:center;font-size:80px;font-weight:800;line-height:1.02;letter-spacing:-0.02em}
h1 .l{white-space:nowrap}
.duza{font-size:300px;font-weight:800;line-height:1;letter-spacing:-0.03em;font-variant-numeric:tabular-nums}
section>.duza{position:absolute;left:0;width:1080px;top:760px;text-align:center}
.podpis{position:absolute;left:100px;width:880px;text-align:center;top:1130px;font-size:44px;color:${K.olowek};line-height:1.2}
.kosz{position:absolute;left:0;width:1080px;top:640px;display:flex;flex-direction:column;align-items:center;gap:10px}
.kosz .duza{font-size:200px}.kosz .m{color:${K.olowek}}.strz{font-size:120px;font-weight:800;color:${K.olowek};line-height:1}
.kosz~.podpis{top:1260px}
.sl{position:absolute;left:80px;width:920px;top:620px;display:flex;flex-direction:column;gap:56px}
.et{display:flex;justify-content:space-between;align-items:baseline;font-size:46px;font-weight:700;margin-bottom:12px}
.et b{font-size:64px;font-weight:800;font-variant-numeric:tabular-nums}
.tor{height:44px;background:${K.arkusz};box-shadow:inset 0 0 0 2px ${K.linia}}
.tor i{display:block;height:44px;background:${K.tusz};width:0}
.tor i.neg{background:${K.korekta}}
.tekst{position:absolute;left:80px;width:920px;top:700px;font-size:68px;font-weight:700;line-height:1.2;text-align:center;display:flex;flex-direction:column;gap:40px}
#data{position:absolute;left:0;width:1080px;top:1700px;text-align:center;font-size:28px;color:${K.olowek};font-weight:400}
</style></head><body>
<div id="glowa"><img src="${plik('faktografia-logo-granat.svg')}"></div>
${sceny}
<div id="data">${esc(r.data)}</div>
<script>
const WEJ=0.35;
window.kontrola=()=>{const b=[];document.querySelectorAll('h1').forEach((h,i)=>{h.parentElement.style.opacity=1;h.querySelectorAll('.l').forEach((l)=>{if(l.scrollWidth>961)b.push('Scena '+(i+1)+': linijka za długa ('+l.scrollWidth+' px)');});h.parentElement.style.opacity=0;});return b;};
window.klatka=(i,t)=>{
  document.querySelectorAll('section').forEach((s)=>{
    const a=+s.dataset.i===i?Math.min(1,t/WEJ):0; s.style.opacity=a; s.style.transform='translateY('+((1-a)*24)+'px)';
    s.querySelectorAll('.tor i').forEach((el)=>{const d=+el.dataset.j*0.35+0.15, p=Math.max(0,Math.min(1,(t-d)/0.7)); el.style.width=(el.dataset.w*(1-Math.pow(1-p,3)))+'%';});
  });
};
</script></body></html>`;
}

async function main() {
  const arg = process.argv.slice(2);
  const podglad = arg.includes('--podglad');
  const r = JSON.parse(readFileSync(arg.find((x) => !x.startsWith('--')), 'utf8'));
  const wyj = resolve(join(KORZEN, 'wyjscie', `${r.nr}-${r.slug}`));
  mkdirSync(wyj, { recursive: true });
  const lektor = existsSync(join(wyj, 'lektor.mp3')) ? join(wyj, 'lektor.mp3') : null;
  if (!lektor && !podglad) throw new Error('Brak lektor.mp3');
  const zdania = r.sceny.map((s) => s.lektor);
  let czasy, T;
  if (lektor) {
    const dl = dlugoscPliku(lektor);
    if (r.sceny.every((x) => typeof x.start === 'number')) {
      // Początki scen z znaczników czasu słów z nagrania (ElevenLabs).
      czasy = r.sceny.map((x, j) => ({ od: x.start, do: j + 1 < r.sceny.length ? r.sceny[j + 1].start - 0.05 : dl }));
    } else czasy = przesun(czasyZNagrania(zdania, dl, wykryjCisze(lektor)));
    T = Math.max(czasy.at(-1).do + OGON, dl + 0.5);
  } else {
    czasy = przesun(czasySzacowane(zdania));
    T = czasy.at(-1).do + OGON;
  }
  T = Math.round(T * FPS) / FPS;
  const plikHtml = join(wyj, 'klatka.html');
  writeFileSync(plikHtml, html(r));
  const { chromium } = require('playwright');
  const przegl = await chromium.launch();
  const p = await przegl.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto(pathToFileURL(plikHtml).href);
  await p.evaluate(() => document.fonts.ready);
  const bl = await p.evaluate(() => window.kontrola());
  if (bl.length) { await przegl.close(); throw new Error('Kontrola układu:\n- ' + bl.join('\n- ')); }
  const idx = (t) => { let i = 0; czasy.forEach((c, j) => { if (t >= c.od - 0.05) i = j; }); return i; };
  const zrzut = async (t, plikWyj, typ = 'png') => {
    const i = idx(t);
    await p.evaluate(([a, b]) => window.klatka(a, b), [i, Math.max(0, t - Math.max(0, czasy[i].od - 0.05))]);
    return p.screenshot({ path: plikWyj, type: typ, ...(typ === 'jpeg' ? { quality: 92 } : {}) });
  };
  for (const [j, c] of czasy.entries()) await zrzut(Math.min(T - 0.05, c.do - 0.05), join(wyj, `kadr-s${j + 1}.png`));
  console.log('Długość', T.toFixed(1), 's; czasy', czasy.map((c) => `${c.od.toFixed(1)}-${c.do.toFixed(1)}`).join(' '));
  if (podglad) { await przegl.close(); return; }
  const n = Math.round(T * FPS);
  const ff = spawn('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', lektor,
    '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11,apad[a]', '-map', '0:v', '-map', '[a]', '-t', T.toFixed(3),
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-movflags', '+faststart', join(wyj, 'rolka.mp4')],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  const koniec = new Promise((ok, zle) => ff.on('close', (c) => (c === 0 ? ok() : zle(new Error(`ffmpeg ${c}`)))));
  for (let i = 0; i < n; i++) {
    const buf = await zrzut(i / FPS, undefined, 'jpeg');
    if (!ff.stdin.write(buf)) await new Promise((ok) => ff.stdin.once('drain', ok));
  }
  ff.stdin.end();
  await koniec;
  await przegl.close();
  console.log('Gotowe:', join(wyj, 'rolka.mp4'));
}
main().catch((e) => { console.error(e.message); process.exit(1); });
