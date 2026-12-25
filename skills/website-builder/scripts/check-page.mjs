#!/usr/bin/env node
// Opens a page in Chrome or Edge, saves screenshots and reports common faults.
// Usage: node check-page.mjs <url> [output folder]
// Needs: npm install --no-save playwright-core
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const [url, out = 'page-check'] = process.argv.slice(2);
if (!url || !/^(https?|file):/.test(url)) {
  console.error('Usage: node check-page.mjs <url> [output folder]\nExample: node check-page.mjs http://localhost:3000');
  process.exit(2);
}

let chromium;
try {
  ({ chromium } = createRequire(path.join(process.cwd(), 'x.js'))('playwright-core')); // from the project, not this folder
} catch {
  console.error('playwright-core is missing. Run: npm install --no-save playwright-core');
  process.exit(2);
}

const launch = async () => {
  for (const channel of ['chrome', 'msedge']) {
    try { return await chromium.launch({ channel }); } catch { /* try the next one */ }
  }
  console.error('Chrome or Edge was not found.');
  process.exit(2);
};

const views = [
  { name: '320', width: 320, height: 640, touch: true },
  { name: '375', width: 375, height: 740, touch: true },
  { name: '768', width: 768, height: 1024 },
  { name: '1440', width: 1440, height: 900 },
  { name: '1440-reduced-motion', width: 1440, height: 900, reduced: true },
  { name: '375-no-javascript', width: 375, height: 740, touch: true, noScript: true },
];

// Runs inside the page.
const inspect = () => {
  const found = [];
  const add = (type, el, note = '') => {
    const text = (el?.textContent || el?.getAttribute?.('src') || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    found.push({ type, where: el ? `<${el.tagName.toLowerCase()}> ${text}` : '', note });
  };
  const shown = (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && el.getBoundingClientRect().width > 1;
  const all = [...document.body.querySelectorAll('*')].filter((el) => !el.closest('svg, script, style, noscript, template'));

  const extra = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  if (extra > 0) {
    const limit = document.documentElement.clientWidth;
    const wide = all.filter((el) => shown(el) && el.getBoundingClientRect().right > limit + 1).at(-1);
    add('Sideways scroll', wide, `${extra}px too wide`);
  }
  for (const link of document.querySelectorAll('a[href^="#"]')) {
    const id = decodeURIComponent(link.hash.slice(1));
    const target = document.getElementById(id);
    if (id && id !== 'top' && !target) add('Link to a missing section', link, link.hash);
    if (id === 'top' && target && /sticky|fixed/.test(getComputedStyle(target).position)) add('Back to top does nothing', link, 'id="top" is on a sticky element');
    if (!id) add('Empty link', link, 'href="#"');
  }
  for (const img of document.images) {
    if (!img.hasAttribute('alt')) add('Image without alt', img);
    if (img.complete && !img.naturalWidth && img.loading !== 'lazy') add('Broken image', img);
  }

  const parse = (color) => (color.startsWith('rgb') ? color.match(/[\d.]+/g).map(Number) : null);
  const light = (c) => {
    const [r, g, b] = c.slice(0, 3).map((v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const background = (el) => { // null when it cannot be known, such as over a picture
    for (let node = el; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.backgroundImage !== 'none' || Number(style.opacity) < 1) return null;
      const color = parse(style.backgroundColor);
      if (!color) return null;
      if ((color[3] ?? 1) === 1) return color;
      if (color[3] > 0) return null;
      if (/absolute|fixed/.test(style.position)) return null;
    }
    return [255, 255, 255];
  };
  for (const el of all) {
    if (!shown(el)) continue;
    if (![...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim())) continue;
    if (el.closest('[aria-hidden="true"], [disabled], [aria-disabled="true"]')) continue;
    const style = getComputedStyle(el);
    const size = parseFloat(style.fontSize);
    if (el.getBoundingClientRect().height <= 1) continue; // text kept for screen readers only
    if (size < 12) add('Text under 12px', el, `${size}px`);
    const color = parse(style.color);
    const behind = background(el);
    if (!color || !behind || (color[3] ?? 1) < 1) continue;
    const [a, b] = [light(color), light(behind)].sort((x, y) => y - x);
    const ratio = (a + 0.05) / (b + 0.05);
    const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
    if (ratio < (large ? 3 : 4.5)) add('Low contrast', el, `${ratio.toFixed(1)}:1`);
  }
  for (const el of document.querySelectorAll('a, button, input, select, textarea, summary')) {
    if (!shown(el) || getComputedStyle(el).display === 'inline') continue;
    const box = (el.closest('label') ?? el).getBoundingClientRect();
    if (box.bottom < 0 && scrollY === 0) continue; // a hidden skip link
    if (box.height < 24 || box.width < 24) add('Tap target under 24px', el, `${Math.round(box.width)}x${Math.round(box.height)}`);
  }
  for (const el of document.querySelectorAll('h1, h2, h3, p, li, img')) {
    if (el.closest('[aria-hidden="true"], dialog, [hidden], nav, details')) continue;
    if (el.checkVisibility() && !el.checkVisibility({ opacityProperty: true })) add('Still invisible after scrolling', el);
  }
  const mains = document.querySelectorAll('h1').length;
  if (mains !== 1) add(`${mains} h1 headings`, null, 'one is usual');
  if (!document.documentElement.lang) add('No lang on <html>', null);
  if (!document.title) add('No page title', null);
  return found;
};

await mkdir(out, { recursive: true });
const browser = await launch();
const faults = new Map();
const note = (view, type, detail) => {
  const key = `${type}: ${detail}`;
  if (!faults.has(key)) faults.set(key, new Set());
  faults.get(key).add(view);
};

await Promise.all(views.map(async (view) => {
  const context = await browser.newContext({
    viewport: { width: view.width, height: view.height },
    hasTouch: Boolean(view.touch),
    reducedMotion: view.reduced ? 'reduce' : 'no-preference',
    javaScriptEnabled: !view.noScript,
  });
  const page = await context.newPage();
  page.on('pageerror', (error) => note(view.name, 'Script error', error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) note(view.name, 'Console error', message.text().slice(0, 160));
  });
  page.on('response', (response) => {
    if (response.status() >= 400 && !response.url().endsWith('/favicon.ico')) note(view.name, 'Missing file', `${response.status()} ${response.url()}`);
  });
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 30000 });
    await page.waitForTimeout(1500); // let entrance motion finish
    const file = (part) => path.join(out, `${view.name}-${part}.png`);
    if (view.noScript) {
      await page.screenshot({ path: file('full'), fullPage: true });
      return;
    }
    for (let part = 1; part <= 15; part++) { // one screenshot per screen, as a visitor sees it
      await page.screenshot({ path: file(String(part).padStart(2, '0')) });
      const more = await page.evaluate(() => {
        const before = scrollY;
        scrollBy({ top: innerHeight * 0.85, behavior: 'instant' });
        return scrollY > before + 1;
      });
      if (!more) break;
      await page.waitForTimeout(900);
    }
    for (const item of await page.evaluate(inspect)) note(view.name, item.type, `${item.where} ${item.note}`.trim());
  } catch (error) {
    note(view.name, 'Could not check', error.message.split('\n')[0]);
  } finally {
    await context.close();
  }
}));
await browser.close();

for (const [fault, seen] of [...faults].sort()) console.log(`${fault}  [${[...seen].join(', ')}]`);
console.log(faults.size ? `\n${faults.size} things to look at.` : 'No faults found by the script.');
console.log(`Screenshots: ${path.resolve(out)}. Look at every one.`);
process.exitCode = faults.size ? 1 : 0;
