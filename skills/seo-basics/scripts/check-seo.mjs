#!/usr/bin/env node
// Reads up to 50 pages of one site and lists common search problems.
// Usage: node check-seo.mjs https://example.com
// Reads the HTML the server sends, without running scripts, as many crawlers do.
const LIMIT = 50;
let start;
try {
  start = new URL(process.argv[2]);
  if (!/^https?:$/.test(start.protocol)) throw new Error();
} catch {
  console.error('Usage: node check-seo.mjs https://example.com');
  process.exit(2);
}

const problems = [];
const add = (page, text) => problems.push([page, text]);
const get = (url, options = {}) => fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'check-seo' }, ...options });
const decode = (text) => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const plain = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const attribute = (tag, name) => {
  const match = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return match ? decode(match[1] ?? match[2] ?? match[3]) : null;
};
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) ?? [];

const site = await get(start).catch((error) => { console.error(`Could not open ${start.href}: ${error.cause?.code ?? error.message}`); process.exit(2); });
const origin = new URL(site.url).origin; // after any redirect to www or https

const robots = await get(`${origin}/robots.txt`).catch(() => null);
if (!robots?.ok) add('/robots.txt', 'Missing. Optional, but it is the place to name the sitemap');
else {
  const text = await robots.text();
  const everyone = text.split(/(?=^user-agent:)/gim).find((block) => /^user-agent:\s*\*\s*$/im.test(block)) ?? '';
  if (/^disallow:\s*\/\s*$/im.test(everyone)) add('/robots.txt', 'BLOCKING: "Disallow: /" keeps search engines out of the whole site');
  if (!/^sitemap:/im.test(text)) add('/robots.txt', 'Does not name the sitemap');
}
const sitemap = await get(`${origin}/sitemap.xml`).catch(() => null);
if (!sitemap?.ok) add('/sitemap.xml', 'Missing at the usual address');
const missing = await get(`${origin}/check-seo-missing-page-404`).catch(() => null);
if (missing?.ok) add('(missing pages)', `Return ${missing.status} instead of 404`);

const queue = [`${origin}${new URL(site.url).pathname}`];
const seen = new Set(queue);
const from = new Map();
const titles = new Map();
const descriptions = new Map();
let read = 0;

while (queue.length && read < LIMIT) {
  await Promise.all(queue.splice(0, Math.min(4, LIMIT - read)).map(async (url) => {
    read += 1;
    const page = new URL(url).pathname;
    let response;
    try { response = await get(url); } catch { add(page, 'Did not answer within 15 seconds'); return; }
    if (!response.ok) { add(page, `Returns ${response.status}. Linked from ${from.get(url) ?? 'the start'}`); return; }
    if (new URL(response.url).origin !== origin || !/html/.test(response.headers.get('content-type') ?? '')) return;
    const html = (await response.text()).replace(/<!--[\s\S]*?-->/g, '');
    const metas = tags(html, 'meta');
    const meta = (name) => { const tag = metas.find((m) => attribute(m, 'name')?.toLowerCase() === name); return tag ? attribute(tag, 'content') ?? '' : null; };

    const hidden = /noindex/i.test(`${meta('robots') ?? ''} ${meta('googlebot') ?? ''} ${response.headers.get('x-robots-tag') ?? ''}`);
    if (hidden) add(page, 'Has noindex, so it will not appear in search. Check that this is on purpose');

    const title = plain(html.replace(/<svg[\s\S]*?<\/svg>/gi, '').match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '');
    if (!title) add(page, 'No title');
    else {
      if (title.length > 65) add(page, `Title may be cut off (${title.length} characters)`);
      if (!hidden) titles.set(title, [...(titles.get(title) ?? []), page]);
    }
    const description = meta('description');
    if (!description) add(page, 'No description');
    else if (!hidden) descriptions.set(description, [...(descriptions.get(description) ?? []), page]);

    const h1 = html.match(/<h1\b[\s\S]*?<\/h1>/gi) ?? [];
    if (!h1.length) add(page, 'No h1 in the HTML');
    if (!tags(html, 'html').some((tag) => attribute(tag, 'lang'))) add(page, 'No lang on <html>');
    if (!metas.some((tag) => attribute(tag, 'name') === 'viewport')) add(page, 'No viewport tag, so phones show a tiny page');
    const canonical = tags(html, 'link').find((tag) => attribute(tag, 'rel')?.toLowerCase() === 'canonical');
    if (!canonical) add(page, 'No canonical link');
    else {
      const href = attribute(canonical, 'href') ?? '';
      if (!/^https?:\/\//.test(href)) add(page, 'The canonical link is not a full address');
      else if (new URL(href).origin !== origin) add(page, `The canonical link points to another site: ${new URL(href).origin}`);
    }
    const noAlt = tags(html, 'img').filter((tag) => !/\salt(\s|=|>|\/)/i.test(tag)).length;
    if (noAlt) add(page, `${noAlt} image${noAlt > 1 ? 's' : ''} without alt`);
    const body = plain((html.match(/<body[\s\S]*/i)?.[0] ?? html).replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, ' '));
    if (body.length < 200) add(page, 'Almost no text in the HTML. It may depend on JavaScript');
    for (const [, json] of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
      try { JSON.parse(json); } catch { add(page, 'Structured data is not valid JSON'); }
    }
    for (const tag of tags(html, 'a')) {
      const href = attribute(tag, 'href');
      if (!href || /^(#|mailto:|tel:|javascript:)/i.test(href) || /nofollow/i.test(attribute(tag, 'rel') ?? '')) continue;
      let next;
      try { next = new URL(href, response.url); } catch { add(page, `Broken link address: ${href}`); continue; }
      next.hash = '';
      next.search = '';
      if (next.origin !== origin || seen.has(next.href) || /\.(pdf|jpe?g|png|webp|avif|gif|svg|zip|mp4|docx?|xlsx?)$/i.test(next.pathname)) continue;
      seen.add(next.href);
      from.set(next.href, page);
      queue.push(next.href);
    }
  }));
}
for (const [title, pages] of titles) if (pages.length > 1) add(pages.join(', '), `Same title: "${title}"`);
for (const [, pages] of descriptions) if (pages.length > 1) add(pages.join(', '), 'Same description');

for (const [page, text] of problems) console.log(`${page}\n    ${text}`);
console.log(`\nRead ${read} page${read === 1 ? '' : 's'}${queue.length ? `, stopped at the limit with ${queue.length} left` : ''}. ${problems.length || 'No'} problem${problems.length === 1 ? '' : 's'} found.`);
process.exitCode = problems.length ? 1 : 0;
