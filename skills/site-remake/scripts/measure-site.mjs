#!/usr/bin/env node
// Measures how a web page is built: layout, type, colour, breakpoints, menus and motion.
// Usage: node measure-site.mjs <url> [output folder]
// Needs: npm install --no-save playwright-core
// It records measurements and screenshots to study. It does not save the site's code, images or fonts.
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const [url, out = 'site-measure'] = process.argv.slice(2);
if (!url || !/^(https?|file):/.test(url)) {
  console.error('Usage: node measure-site.mjs <url> [output folder]\nExample: node measure-site.mjs https://example.com reference');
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
  { name: '1440', width: 1440, height: 900 },
  { name: '768', width: 768, height: 1024 },
  { name: '375', width: 375, height: 740, touch: true },
];

// Runs inside the page.
const measure = () => {
  const round = Math.round;
  const vw = document.documentElement.clientWidth;
  const shown = (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && el.getBoundingClientRect().width > 1;
  const place = (el) => { const b = el.getBoundingClientRect(); return { x: round(b.x), y: round(b.y + scrollY), w: round(b.width), h: round(b.height) }; };
  const words = (el, max = 50) => (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, max);
  const clear = (color) => color === 'transparent' || /, 0\)$|\/ 0\)$/.test(color);
  const font = (style) => style.fontFamily.split(',')[0].replace(/["']/g, '');
  const all = [...document.body.querySelectorAll('*')].filter((el) => !el.closest('svg, script, style, noscript, template') && shown(el));

  // Sections: walk down through wrappers until the page splits into stacked blocks.
  const split = (el, depth = 0) => {
    const box = el.getBoundingClientRect();
    const kids = [...el.children].filter((kid) => shown(kid) && kid.getBoundingClientRect().height >= 40 && !/fixed|absolute/.test(getComputedStyle(kid).position));
    const boxes = kids.map((kid) => kid.getBoundingClientRect());
    const stacked = boxes.every((b, i) => !i || b.top >= boxes[i - 1].top + boxes[i - 1].height * 0.5);
    if (depth > 14 || !stacked) return [el];
    if (kids.length === 1 && boxes[0].height >= box.height * 0.6) return split(kids[0], depth + 1);
    if (kids.length >= 2 && box.height > innerHeight * 1.5) return kids.flatMap((kid) => split(kid, depth + 1));
    return [el];
  };
  const columns = (section) => { // the largest row of side-by-side blocks
    let best = [];
    let size = 0;
    for (const el of [section, ...section.querySelectorAll('*')]) {
      if (el.closest('svg') || el.children.length < 2) continue;
      const kids = [...el.children].filter((kid) => shown(kid) && kid.getBoundingClientRect().width > 60).map((kid) => kid.getBoundingClientRect());
      const row = kids.filter((b) => Math.abs(b.top - kids[0].top) < 8 && b.height > 60);
      if (row.length < 2 || row.some((b, i) => i && b.left < row[i - 1].right - 4)) continue;
      const area = row.reduce((sum, b) => sum + b.width * b.height, 0);
      if (area > size) { size = area; best = row.map((b) => round(b.width)); }
    }
    return best;
  };
  const sections = split(document.body).map((el) => {
    const title = [...el.querySelectorAll('h1, h2, h3')].find(shown);
    let ground = el;
    while (ground && clear(getComputedStyle(ground).backgroundColor)) ground = ground.parentElement;
    return {
      ...place(el), tag: el.tagName.toLowerCase(), title: title ? words(title) : '', starts: words(el, 40),
      ground: ground ? getComputedStyle(ground).backgroundColor : 'none', columns: columns(el),
      media: { images: el.querySelectorAll('img, picture').length, video: el.querySelectorAll('video').length, canvas: el.querySelectorAll('canvas').length },
    };
  });

  const texts = all.filter((el) => [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim()));
  const count = (map, key, extra) => { const item = map.get(key) ?? { ...extra, uses: 0 }; item.uses += 1; map.set(key, item); };
  const type = new Map();
  const colours = { text: new Map(), background: new Map(), border: new Map() };
  const corners = new Map();
  const shadows = new Map();
  const edges = new Map();
  for (const el of texts) {
    const s = getComputedStyle(el);
    count(type, [font(s), s.fontSize, s.lineHeight, s.fontWeight, s.letterSpacing].join('|'), { font: font(s), size: s.fontSize, line: s.lineHeight, weight: s.fontWeight, tracking: s.letterSpacing, sample: words(el, 30) });
    count(colours.text, s.color, { value: s.color });
    if (s.textAlign !== 'center') count(edges, round(el.getBoundingClientRect().left), { x: round(el.getBoundingClientRect().left) });
  }
  for (const el of all) {
    const s = getComputedStyle(el);
    const b = el.getBoundingClientRect();
    if (!clear(s.backgroundColor)) { count(colours.background, s.backgroundColor, { value: s.backgroundColor, area: 0 }); colours.background.get(s.backgroundColor).area += round(b.width * b.height); }
    if (parseFloat(s.borderTopWidth) || parseFloat(s.borderBottomWidth)) count(colours.border, s.borderBottomColor, { value: s.borderBottomColor });
    if (s.borderRadius !== '0px') count(corners, s.borderRadius, { value: s.borderRadius });
    if (s.boxShadow !== 'none') count(shadows, s.boxShadow, { value: s.boxShadow });
  }
  const top = (map, n) => [...map.values()].sort((a, b) => b.uses - a.uses).slice(0, n);

  const header = [...document.querySelectorAll('header, [role="banner"], nav')].find(shown);
  const loose = all.filter((el) => { // bars placed over the page, such as an announcement or a cookie notice
    const b = el.getBoundingClientRect();
    return /fixed|absolute/.test(getComputedStyle(el).position) && b.width >= vw * 0.9 && b.height >= 24 && b.height <= 200 && b.top < innerHeight && words(el) && !el.contains(header) && !header?.contains(el);
  }).filter((el, i, list) => !list.some((other) => other !== el && other.contains(el)));
  const levels = {};
  for (const el of document.querySelectorAll('h1, h2')) if (shown(el) && getComputedStyle(el).textAlign !== 'center') { const x = round(el.getBoundingClientRect().left); levels[x] = (levels[x] ?? 0) + 1; }
  const contentEdge = Number(Object.entries(levels).sort((a, b) => b[1] - a[1])[0]?.[0] ?? NaN);

  return {
    width: innerWidth, height: document.documentElement.scrollHeight, contentEdge: Number.isNaN(contentEdge) ? null : contentEdge, bars: loose.map((el) => ({ ...place(el), starts: words(el, 40) })),
    header: header ? { ...place(header), links: [...header.querySelectorAll('a, button')].filter(shown).map((el) => words(el, 24)).filter(Boolean) } : null,
    headings: [...document.querySelectorAll('h1, h2')].filter(shown).map((el) => {
      const s = getComputedStyle(el);
      return { ...place(el), text: words(el), size: parseFloat(s.fontSize), line: parseFloat(s.lineHeight) || null, weight: s.fontWeight, align: s.textAlign };
    }),
    buttons: all.filter((el) => el.matches('a, button') && words(el) && (!clear(getComputedStyle(el).backgroundColor) || parseFloat(getComputedStyle(el).borderTopWidth))).filter((el) => { const b = el.getBoundingClientRect(); return b.height >= 24 && b.height <= 80 && b.width <= 420; }).slice(0, 12).map((el) => {
      const s = getComputedStyle(el);
      return { text: words(el, 24), ...place(el), inHeader: Boolean(header?.contains(el)), size: s.fontSize, weight: s.fontWeight, radius: s.borderRadius, background: s.backgroundColor, colour: s.color, padding: s.padding };
    }),
    sections, type: top(type, 14), leftEdges: top(edges, 4), corners: top(corners, 6), shadows: top(shadows, 4),
    colours: { text: top(colours.text, 8), background: [...colours.background.values()].sort((a, b) => b.area - a.area).slice(0, 10), border: top(colours.border, 5) },
  };
};

// Reads rules and running animations. Stylesheets on other domains may be closed to scripts.
const rules = () => {
  const found = { closedStylesheets: 0, breakpoints: {}, transitions: {}, keyframes: {}, scrollLinked: 0 };
  const add = (map, key) => { map[key] = (map[key] ?? 0) + 1; };
  const walk = (list) => {
    for (const rule of list) {
      if (rule instanceof CSSKeyframesRule) {
        const parts = new Set();
        for (const frame of rule.cssRules) for (const name of frame.style) parts.add(name);
        found.keyframes[rule.name] = [...parts];
        continue;
      }
      if (rule instanceof CSSMediaRule) for (const [, kind, size] of rule.conditionText.matchAll(/(min-width|max-width|width\s*[<>]=?)\s*:?\s*([\d.]+(?:px|r?em))/g)) add(found.breakpoints, `${kind} ${size}`);
      if (rule.style) {
        const move = rule.style.transition;
        if (move && !/^none/.test(move)) add(found.transitions, move);
        if (rule.style.animationTimeline && !/^(auto|none)$/.test(rule.style.animationTimeline)) found.scrollLinked += 1;
      }
      if (rule.cssRules) walk(rule.cssRules);
    }
  };
  for (const sheet of document.styleSheets) { try { walk(sheet.cssRules); } catch { found.closedStylesheets += 1; } }
  const most = (map, n) => Object.fromEntries(Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, n));
  found.breakpoints = most(found.breakpoints, 10);
  found.transitions = most(found.transitions, 8);
  const libraries = { GSAP: window.gsap, ScrollTrigger: window.ScrollTrigger, Lenis: window.lenis ?? window.Lenis ?? document.querySelector('html.lenis'), Lottie: window.lottie ?? document.querySelector('lottie-player, dotlottie-player'), 'Three.js': window.__THREE__, Swiper: window.Swiper ?? document.querySelector('.swiper') };
  found.libraries = Object.keys(libraries).filter((name) => libraries[name]);
  return found;
};
const moving = () => document.getAnimations().map((a) => {
  const timing = a.effect?.getTiming() ?? {};
  const target = a.effect?.target;
  const box = target?.getBoundingClientRect();
  const frames = a.effect?.getKeyframes?.() ?? [];
  const changes = [...new Set(frames.flatMap(Object.keys))].filter((key) => !['offset', 'computedOffset', 'easing', 'composite'].includes(key));
  const scroll = a.timeline && !(a.timeline instanceof DocumentTimeline);
  return {
    name: a.animationName ?? a.transitionProperty ?? 'script', changes, trigger: scroll ? 'scroll' : 'time', duration: scroll ? null : timing.duration, delay: timing.delay, easing: timing.easing,
    repeats: timing.iterations === Infinity ? 'forever' : timing.iterations, from: frames[0] && Object.fromEntries(changes.map((key) => [key, String(frames[0][key]).slice(0, 80)])), to: frames.at(-1) && Object.fromEntries(changes.map((key) => [key, String(frames.at(-1)[key]).slice(0, 80)])),
    on: box ? { tag: target.tagName.toLowerCase(), x: Math.round(box.x), y: Math.round(box.y + scrollY), w: Math.round(box.width), h: Math.round(box.height) } : null,
  };
});

await mkdir(out, { recursive: true });
for (const file of ['measure.json', 'measure.md']) await rm(path.join(out, file), { force: true }); // never leave an old result behind a failed run
const browser = await launch();
const result = { url, measured: new Date().toISOString(), views: {}, rules: null, motion: [], menus: [], hover: [], notes: [] };

// Pages in one group share downloaded files, so a heavy site is fetched twice and not seven times.
const groups = { mouse: await browser.newContext({ serviceWorkers: 'block' }), touch: await browser.newContext({ serviceWorkers: 'block', hasTouch: true }) };
const visit = async (page) => {
  const reply = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForLoadState('load', { timeout: 10000 }).catch(() => {}); // some pages never finish loading
  return reply;
};
const open = async (view, options = {}) => {
  const page = await groups[view.touch ? 'touch' : 'mouse'].newPage();
  page.setDefaultTimeout(8000);
  await page.setViewportSize({ width: view.width, height: view.height });
  if (options.reducedMotion) await page.emulateMedia({ reducedMotion: options.reducedMotion });
  const reply = await visit(page);
  if (reply && reply.status() >= 400) result.notes.push(`${view.name}: the server answered ${reply.status()}. This may be a block page, so do not trust the measurements.`);
  await page.waitForTimeout(1500);
  return page;
};
const jump = (page, y) => page.evaluate((to) => scrollTo({ top: to, behavior: 'instant' }), y);
let free = 4; // pages open at once, so a heavy site does not overload the computer
const queue = [];
const attempt = async (label, job) => {
  if (free > 0) free -= 1; else await new Promise((go) => queue.push(go));
  try { await job(); } catch (error) { result.notes.push(`${label}: ${error.message.split('\n')[0]}`); }
  if (queue.length) queue.shift()(); else free += 1;
};

await Promise.all(Object.values(groups).map(async (group) => { // the first visit fills the shared cache
  const page = await group.newPage();
  await visit(page).catch(() => {});
  await page.close();
}));

const layout = views.map((view) => attempt(`${view.name} layout`, async () => {
  const page = await open(view);
  const seen = new Map();
  const collect = async () => { for (const item of await page.evaluate(moving)) { const key = `${item.name}|${item.changes}|${item.trigger}`; const old = seen.get(key); if (old) old.count += 1; else seen.set(key, { ...item, count: 1 }); } };
  const shots = [];
  let slow = 0;
  for (let part = 1, y = 0; part <= 24; part++) { // one screenshot per screen, as a visitor sees it
    if (view.name === '1440') await collect(); // catches entrance motion while it runs
    await page.waitForTimeout(500);
    const file = `${view.name}-${String(part).padStart(2, '0')}.png`;
    const taken = await page.screenshot({ path: path.join(out, file), timeout: slow ? 5000 : 15000 }).then(() => true, () => false);
    if (!taken) { slow += 1; result.notes.push(`${view.name}: screenshot ${part} took too long. Heavy pages, such as those with WebGL, need a look by hand.`); }
    const now = await page.evaluate(() => ({ y: scrollY, end: document.documentElement.scrollHeight - innerHeight }));
    if (taken) shots.push({ file, y: now.y });
    if (slow > 2) break;
    if (now.y >= now.end - 2) break;
    y = now.y + view.height * 0.85;
    await jump(page, y);
    if ((await page.evaluate(() => scrollY)) <= now.y + 1) { result.notes.push(`${view.name}: the page would not scroll past ${now.y}px. It may scroll inside another element.`); break; }
    await page.waitForTimeout(200);
  }
  await jump(page, Math.min(1600, view.height * 1.6));
  await page.waitForTimeout(500);
  const stays = await page.evaluate(() => [...document.querySelectorAll('header, [role="banner"], nav')].some((el) => { // look, because styles alone do not tell
    const b = el.getBoundingClientRect();
    return el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && b.width > innerWidth * 0.3 && b.height > 24 && b.top > -10 && b.top < 80 && b.height < innerHeight * 0.4;
  }));
  await jump(page, 0);
  await page.waitForTimeout(400);
  const data = await page.evaluate(measure);
  if (data.header) data.header.staysOnScroll = stays;
  result.views[view.name] = { ...data, shots };
  if (view.name === '1440') { result.motion = [...seen.values()]; result.rules = await page.evaluate(rules); }
  await page.close();
}));

// Opens the header's menus. It only presses buttons that say they expand something.
const menus = [views[0], views[2]].map((view) => attempt(`${view.name} menus`, async () => {
  const page = await open(view);
  const pick = 'header button[aria-expanded="false"], nav button[aria-expanded="false"], header button[aria-haspopup]:not([aria-expanded="true"])';
  const total = Math.min(await page.locator(pick).count(), 6);
  for (let index = 0; index < total; index++) {
    const button = page.locator(pick).nth(index);
    if (!(await button.isVisible().catch(() => false))) continue;
    const name = await button.evaluate((el) => (el.innerText || el.getAttribute('aria-label') || 'menu').trim().slice(0, 30));
    const before = await page.evaluate(() => [...document.querySelectorAll('a')].filter((a) => a.checkVisibility({ opacityProperty: true, visibilityProperty: true })).length);
    const handle = await button.elementHandle();
    await handle.evaluate((el) => el.click());
    await page.waitForTimeout(800);
    const links = await page.evaluate(() => [...document.querySelectorAll('a')].filter((a) => a.checkVisibility({ opacityProperty: true, visibilityProperty: true })).length);
    const file = `menu-${view.name}-${index + 1}.png`;
    await page.screenshot({ path: path.join(out, file) });
    result.menus.push({ view: view.name, name, linksAdded: links - before, file });
    await page.keyboard.press('Escape');
    if ((await handle.getAttribute('aria-expanded').catch(() => null)) === 'true') await handle.evaluate((el) => el.click());
    await page.waitForTimeout(300);
  }
  await page.close();
}));

const hover = attempt('hover', async () => {
  const page = await open(views[0]);
  const read = (el) => { const s = getComputedStyle(el); return { background: s.backgroundColor, colour: s.color, transform: s.transform, shadow: s.boxShadow, underline: s.textDecorationLine, opacity: s.opacity, filter: s.filter }; };
  const items = page.locator('header a, header button, main a, main button');
  const done = new Set();
  const total = Math.min(await items.count(), 60);
  for (let index = 0; index < total && done.size < 8; index++) {
    const item = items.nth(index);
    const info = await item.evaluate((el) => { const b = el.getBoundingClientRect(); const s = getComputedStyle(el); return { ok: el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && b.top >= 0 && b.bottom <= innerHeight && b.width > 20, look: `${s.backgroundColor}|${s.fontSize}|${s.color}`, text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 24) }; }).catch(() => null);
    if (!info?.ok || done.has(info.look)) continue;
    done.add(info.look);
    const before = await item.evaluate(read);
    if (!(await item.hover({ timeout: 800 }).then(() => true, () => false))) continue;
    await page.waitForTimeout(350);
    const after = await item.evaluate(read);
    const changes = Object.keys(after).filter((key) => after[key] !== before[key]).map((key) => `${key}: ${before[key]} to ${after[key]}`);
    result.hover.push({ text: info.text, changes });
    await page.mouse.move(2, 890);
  }
  await page.close();
});

const reduced = attempt('reduced motion', async () => {
  const page = await open(views[0], { reducedMotion: 'reduce' });
  result.reducedMotionAnimations = await page.evaluate(() => document.getAnimations().length);
  await page.close();
});

await Promise.all([...layout, ...menus, hover, reduced]);
await browser.close();
if (!Object.keys(result.views).length) {
  console.error(`Could not measure ${url}\n${result.notes.join('\n')}`);
  process.exit(1);
}
await writeFile(path.join(out, 'measure.json'), JSON.stringify(result, null, 1));

// The readable version.
const lines = [`# ${url}`, '', `Measured ${result.measured.slice(0, 10)}. Text is shortened and is here only to tell parts apart. Do not reuse it.`];
const table = (head, rows) => { if (rows.length) lines.push('', `| ${head.join(' | ')} |`, `|${head.map(() => ' --- ').join('|')}|`, ...rows.map((row) => `| ${row.map((cell) => String(cell ?? '').replace(/\|/g, '/')).join(' | ')} |`)); else lines.push('', 'None found.'); };
for (const [name, v] of Object.entries(result.views).sort((a, b) => b[0] - a[0])) {
  lines.push('', `## ${name}px wide`, '', `Page height ${v.height}px. Headings start at x = ${v.contentEdge ?? 'no single edge'}. Other text starts at ${v.leftEdges.map((e) => `${e.x} (${e.uses})`).join(', ')}.`);
  if (v.header) lines.push(`Header ${v.header.h}px tall, ${v.header.staysOnScroll ? 'stays' : 'does not stay'} after scrolling down: ${v.header.links.join(', ')}.`);
  for (const bar of v.bars) lines.push(`Bar over the page at y ${bar.y}, ${bar.h}px tall: ${bar.starts}`);
  lines.push('', '### Sections');
  table(['#', 'y', 'height', 'heading or first words', 'ground', 'columns', 'media'], v.sections.map((s, i) => [i + 1, s.y, s.h, s.title || s.starts, s.ground, s.columns.join(' + '), Object.entries(s.media).filter(([, n]) => n).map(([k, n]) => `${n} ${k}`).join(', ')]));
  lines.push('', '### Headings');
  table(['text', 'size / line', 'weight', 'x', 'y', 'align'], v.headings.map((h) => [h.text, `${h.size} / ${h.line ?? 'normal'}`, h.weight, h.x, h.y, h.align]));
  if (name !== '1440') continue;
  lines.push('', '### Type styles');
  table(['font', 'size', 'line', 'weight', 'tracking', 'uses', 'sample'], v.type.map((t) => [t.font, t.size, t.line, t.weight, t.tracking, t.uses, t.sample]));
  lines.push('', '### Buttons');
  table(['text', 'size', 'text size', 'radius', 'background', 'colour'], v.buttons.map((b) => [b.text, `${b.w} x ${b.h}`, `${b.size} / ${b.weight}`, b.radius, b.background, b.colour]));
  lines.push('', '### Colours, corners and shadows', '', `- Backgrounds by area: ${v.colours.background.map((c) => c.value).join(', ')}`, `- Text: ${v.colours.text.map((c) => `${c.value} (${c.uses})`).join(', ')}`, `- Lines: ${v.colours.border.map((c) => c.value).join(', ') || 'none'}`, `- Corners: ${v.corners.map((c) => `${c.value} (${c.uses})`).join(', ') || 'square'}`, `- Shadows: ${v.shadows.map((c) => c.value).join('; ') || 'none'}`);
}
lines.push('', '## Behaviour', '', '### Menus');
table(['width', 'button', 'links added', 'screenshot'], result.menus.map((m) => [m.view, m.name, m.linksAdded, m.file]));
lines.push('', '### Hover');
table(['item', 'what changes'], result.hover.map((h) => [h.text, h.changes.join('; ') || 'nothing on the item itself']));
lines.push('', '### Motion seen while scrolling');
table(['name', 'driven by', 'changes', 'time', 'easing', 'repeats', 'where', 'seen'], result.motion.map((m) => [m.name, m.trigger, m.changes.join(', ') || 'not readable', m.trigger === 'scroll' ? 'scroll' : `${Math.round(m.duration)}ms + ${Math.round(m.delay ?? 0)}ms`, m.easing, m.repeats, m.on ? `${m.on.tag} ${m.on.w}x${m.on.h} at y ${m.on.y}` : '', m.count]));
if (result.rules) {
  const r = result.rules;
  lines.push('', '### Rules', '', `- Breakpoints: ${Object.entries(r.breakpoints).map(([k, n]) => `${k} (${n})`).join(', ') || 'none readable'}`, `- Transitions: ${Object.keys(r.transitions).join('; ') || 'none readable'}`, `- Keyframe sets: ${Object.keys(r.keyframes).length}. Scroll-linked rules: ${r.scrollLinked}`, `- Libraries spotted: ${r.libraries.join(', ') || 'none. They may be bundled out of sight'}`, `- With reduced motion on, animations running at load: ${result.reducedMotionAnimations ?? 'not checked'}`);
  if (r.closedStylesheets) lines.push(`- ${r.closedStylesheets} stylesheets could not be read, so breakpoints and motion may be missing`);
}
if (result.notes.length) lines.push('', '## Not measured', '', ...result.notes.map((note) => `- ${note}`));
await writeFile(path.join(out, 'measure.md'), `${lines.join('\n')}\n`);
const main = result.views['1440'] ?? Object.values(result.views)[0];
console.log(`${main.sections.length} sections, ${main.headings.length} headings, ${result.menus.length} menus, ${result.motion.length} kinds of motion.`);
for (const note of result.notes) console.log(`Not measured: ${note}`);
console.log(`Read ${path.resolve(out, 'measure.md')}, then look at every screenshot beside it.`);
