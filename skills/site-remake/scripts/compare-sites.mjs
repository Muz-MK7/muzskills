#!/usr/bin/env node
// Compares two folders made by measure-site.mjs and puts their screenshots side by side.
// Usage: node compare-sites.mjs <reference folder> <remake folder> [output folder]
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const [from, to, out = 'site-compare'] = process.argv.slice(2);
if (!from || !to) {
  console.error('Usage: node compare-sites.mjs <reference folder> <remake folder> [output folder]');
  process.exit(2);
}
const load = async (folder) => {
  try { return JSON.parse(await readFile(path.join(folder, 'measure.json'), 'utf8')); } catch { console.error(`No measure.json in ${folder}. Run measure-site.mjs first.`); process.exit(2); }
};
const [ref, own] = await Promise.all([load(from), load(to)]);

let checks = 0;
const off = [];
const same = (label, mine, theirs, slack) => {
  checks += 1;
  if (mine == null || theirs == null ? mine !== theirs : Math.abs(mine - theirs) > slack) off.push(`${label}: ${mine ?? 'missing'}, reference ${theirs ?? 'none'}`);
};
// Pairs headings by how far down the page they are, keeping their order. One heading that only one
// site has must not shift all the pairs after it. Size is left out, so it cannot flatter the score.
const pair = (a, b) => {
  const [m, n, gap] = [a.headings.length, b.headings.length, 6];
  const far = (i, j) => Math.abs((100 * a.headings[i].y) / a.height - (100 * b.headings[j].y) / b.height);
  const cost = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i && j ? 0 : (i + j) * gap)));
  for (let i = 1; i <= m; i += 1) for (let j = 1; j <= n; j += 1) cost[i][j] = Math.min(cost[i - 1][j - 1] + far(i - 1, j - 1), cost[i - 1][j] + gap, cost[i][j - 1] + gap);
  const found = Array(m).fill(null);
  for (let i = m, j = n; i && j;) {
    if (cost[i][j] === cost[i - 1][j - 1] + far(i - 1, j - 1)) { i -= 1; j -= 1; found[i] = b.headings[j]; } else if (cost[i][j] === cost[i - 1][j] + gap) i -= 1; else j -= 1;
  }
  return found;
};
// A heading far taller than its small text is a picture of words, so its text size says nothing.
const drawn = (h) => h.size <= 20 && h.line && h.h >= h.line * 6;
const pictures = new Set();
for (const view of ['1440', '768', '375']) {
  const a = ref.views[view];
  const b = own.views[view];
  if (!a || !b) { off.push(`${view}: not measured on ${a ? 'the remake' : 'the reference'}`); continue; }
  same(`${view} page height`, b.height, a.height, a.height * 0.1);
  same(`${view} sections`, b.sections.length, a.sections.length, 1);
  same(`${view} header height`, b.header?.h, a.header?.h, 6);
  checks += 1;
  if (Boolean(b.header?.staysOnScroll) !== Boolean(a.header?.staysOnScroll)) off.push(`${view} header: ${b.header?.staysOnScroll ? 'stays' : 'does not stay'} after scrolling, unlike the reference`);
  same(`${view} heading edge`, b.contentEdge, a.contentEdge, 6);
  same(`${view} headings`, b.headings.length, a.headings.length, 0);
  const pairs = pair(a, b);
  a.headings.forEach((h, i) => {
    const mine = pairs[i];
    const label = `${view} heading ${i + 1}`;
    if (!mine) { checks += 1; off.push(`${label}: nothing at this place on the remake`); return; }
    if (drawn(h) || drawn(mine)) pictures.add(label); else same(`${label} size`, mine.size, h.size, Math.max(1, h.size * 0.05));
    if (h.line && mine.line && !pictures.has(label)) same(`${label} line height`, mine.line, h.line, Math.max(1, h.line * 0.05));
    same(`${label} position down the page (%)`, Math.round((100 * mine.y) / b.height), Math.round((100 * h.y) / a.height), 4);
  });
}
const a = ref.views['1440'];
const b = own.views['1440'];
const button = (view) => view?.buttons.filter((item) => !item.inHeader && item.y >= 0 && item.h >= 32)[0]?.h;
if (button(a)) same('First button after the header, height', button(b), button(a), 4);
for (const view of ['1440', '375']) same(`${view} menus`, own.menus.filter((m) => m.view === view).length, ref.menus.filter((m) => m.view === view).length, 0);
const kinds = (site, trigger) => site.motion.filter((m) => m.trigger === trigger).length;
checks += 1;
if (kinds(ref, 'scroll') && !kinds(own, 'scroll')) off.push(`Scroll motion: none, reference has ${kinds(ref, 'scroll')} kinds`);

for (const line of off) console.log(`Different  ${line}`);
if (pictures.size) console.log(`Not compared  text size of ${[...pictures].join(', ')}: drawn as a picture. Compare by eye.`);
console.log(`\n${checks - off.length} of ${checks} measurements match.`);
console.log('This compares size, place and presence only. It cannot see a broken card, a bad picture or a weak design.');

// Side by side, matched by how far down the page each screenshot is.
let chromium;
try { ({ chromium } = createRequire(path.join(process.cwd(), 'x.js'))('playwright-core')); } catch { console.log('No side-by-side pictures: playwright-core is missing.'); process.exit(0); }
let browser;
for (const channel of ['chrome', 'msedge']) { try { browser = await chromium.launch({ channel }); break; } catch { /* try the next one */ } }
if (!browser) { console.log('No side-by-side pictures: Chrome or Edge was not found.'); process.exit(0); }
await mkdir(out, { recursive: true });
const picture = async (folder, file) => `data:image/png;base64,${(await readFile(path.join(folder, path.basename(file)))).toString('base64')}`;
await Promise.all(['1440', '768', '375'].filter((view) => ref.views[view] && own.views[view]).map(async (view) => {
  const [r, o] = [ref.views[view], own.views[view]];
  if (!r.shots.length || !o.shots.length) return;
  const width = view === '1440' ? 800 : view === '768' ? 480 : 300;
  const pairs = await Promise.all(r.shots.map(async (shot) => {
    const depth = shot.y / r.height;
    const match = o.shots.reduce((best, item) => (Math.abs(item.y / o.height - depth) < Math.abs(best.y / o.height - depth) ? item : best));
    return `<img src="${await picture(from, shot.file)}"><img src="${await picture(to, match.file)}">`;
  }));
  for (let start = 0; start < pairs.length; start += 4) {
    const page = await browser.newPage({ viewport: { width: width * 2 + 12, height: 400 } });
    await page.setContent(`<style>body{margin:0;display:grid;grid-template-columns:${width}px ${width}px;gap:12px;background:#f0f;font:16px sans-serif}b{background:#fff;padding:6px}img{width:100%;display:block}</style><b>Reference</b><b>Remake</b>${pairs.slice(start, start + 4).join('')}`, { waitUntil: 'load' });
    await page.screenshot({ path: path.join(out, `${view}-${start / 4 + 1}.png`), fullPage: true });
    await page.close();
  }
}));
await browser.close();
console.log(`Side-by-side pictures: ${path.resolve(out)}. Look at every one.`);
