---
name: site-speed
description: Measures and improves how fast a website loads and responds, covering Core Web Vitals (LCP, INP and CLS), images, fonts, JavaScript, third-party scripts, video, caching and performance budgets, with working code. Use when the user says their site is slow, laggy or heavy, mentions PageSpeed, Lighthouse, Core Web Vitals, loading time or a poor performance score, or asks for a speed check before launch. For animations that stutter use motion-polish.
---

# Site Speed

Find what makes this page slow, fix the biggest cause first, and measure again. Do not apply every trick in the list.

## Targets

Google's Core Web Vitals, for at least 75% of visits:

| Measure | Means | Good | Poor |
| --- | --- | --- | --- |
| **LCP** | The largest picture or text block has appeared | 2.5s or less | Over 4s |
| **INP** | The page reacts to a click, tap or key | 200ms or less | Over 500ms |
| **CLS** | How much the page jumps around | 0.1 or less | Over 0.25 |

## Workflow

1. **Measure first.** Use the production build, never the development server. Save the numbers.
2. **Find the cause.** Work out which of the areas below holds up the slowest measure.
3. **Fix the biggest one,** then measure again. Keep the change only if it helped.
4. **Repeat** until the targets are met or the rest is not worth the cost. Say which.
5. **Set a budget** so it stays fast, then report.

### Measuring

```bash
npx lighthouse https://example.com --view
```

Run it three times and use the middle result, because scores vary. It imitates a mid-range phone. It cannot measure INP, so use the page yourself with the CPU slowed down in the browser's performance tools. For a live site with enough visitors, PageSpeed Insights and Search Console show what real people get, which counts more than any test.

Paste this in the console of a page, then click around. It names the elements to fix:

```js
new PerformanceObserver((list) => {
  const last = list.getEntries().at(-1);
  console.log('LCP', Math.round(last.startTime), 'ms', last.element ?? last.url);
}).observe({ type: 'largest-contentful-paint', buffered: true });

new PerformanceObserver((list) => list.getEntries().forEach((entry) => {
  if (!entry.hadRecentInput) console.log('Shift', entry.value.toFixed(3), entry.sources.map((source) => source.node));
})).observe({ type: 'layout-shift', buffered: true });

new PerformanceObserver((list) => list.getEntries().forEach((entry) => {
  if (entry.interactionId) console.log('Slow input', entry.name, entry.duration, 'ms', entry.target);
})).observe({ type: 'event', durationThreshold: 104, buffered: true });
```

## Where the time goes

### 1. The main image

Usually the largest cause of a slow LCP.

```html
<picture>
  <source type="image/avif" srcset="hero-640.avif 640w, hero-1280.avif 1280w, hero-1920.avif 1920w" sizes="(max-width: 860px) 100vw, 58vw">
  <img src="hero-1280.jpg" srcset="hero-640.jpg 640w, hero-1280.jpg 1280w, hero-1920.jpg 1920w" sizes="(max-width: 860px) 100vw, 58vw"
    width="1280" height="720" alt="Calendar with four stylists" fetchpriority="high">
</picture>
```

- Put it in the HTML the server sends. Not in a CSS background, and not added by a script.
- Never use `loading="lazy"` or a fade-in on it.
- `sizes` must match the real layout. When it is wrong, phones download the desktop picture.
- Give only one image high priority.

### 2. All other images

- `loading="lazy"` and `decoding="async"` for pictures below the first screen.
- Always set `width` and `height`, or an `aspect-ratio`, so nothing jumps.
- AVIF or WebP for photos. SVG for logos and drawings, cleaned with SVGO. Use the framework's image component if it has one.
- Aim for under 200KB for the main image and under 100KB for most others.

### 3. Fonts

- Serve WOFF2 from your own site, with only the weights in use. One variable font often replaces several files.
- Cut fonts to the alphabets the site needs. Keep the accents and currency signs that appear in the content.
- Preload only the one used at the top of the page.
- Match the fallback font's size, so text does not move when the real font arrives.

```html
<link rel="preload" href="/fonts/display.woff2" as="font" type="font/woff2" crossorigin>
```
```css
@font-face { font-family: "Display"; src: url("/fonts/display.woff2") format("woff2"); font-display: swap; }
@font-face { font-family: "Display fallback"; src: local("Arial"); size-adjust: 112%; ascent-override: 90%; } /* adjust until a heading takes the same space in both */
h1, h2 { font-family: "Display", "Display fallback", sans-serif; }
```

### 4. JavaScript

- Remove what is not used. Check the bundle with the build tool's analyser, and look for whole libraries used for one function.
- Load scripts with `defer` or `type="module"`. Load heavy parts only when they are needed:

```js
button.addEventListener('click', async () => {
  const { openEditor } = await import('./editor.js');
  openEditor();
});
```

- Send mostly still pages as HTML. Do not make the browser build a page that never changes.
- Break up long work, so clicks get through:

```js
const pause = () => globalThis.scheduler?.yield?.() ?? new Promise((resolve) => setTimeout(resolve));

async function processAll(items, work) {
  let started = performance.now();
  for (const item of items) {
    work(item);
    if (performance.now() - started > 40) { await pause(); started = performance.now(); }
  }
}
```

- After a click, show the visible change first and do slow work afterwards.

### 5. Other companies' scripts

Chat, analytics, maps, videos and tag managers are often the heaviest part of the page. List each one with its size and who needs it. Ask before removing any.

Show a picture until someone wants the real thing:

```html
<button class="video" type="button" data-video="VIDEO_ID"><img src="before.jpg" width="640" height="360" loading="lazy" alt=""><span>Play the two-minute tour</span></button>
```
```css
.video { position: relative; display: block; width: 100%; padding: 0; border: 0; background: #000; cursor: pointer; }
.video img { display: block; width: 100%; height: auto; }
.video span { position: absolute; left: 16px; bottom: 16px; padding: 12px 18px; border-radius: 8px; background: #111; color: #fff; font: 600 1rem/1.3 system-ui; }
.video-frame { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; border: 0; }
```
```js
document.querySelectorAll('[data-video]').forEach((button) => button.addEventListener('click', () => {
  const frame = document.createElement('iframe');
  frame.className = 'video-frame';
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(button.dataset.video)}?autoplay=1`;
  frame.title = button.textContent.trim();
  frame.allow = 'autoplay; fullscreen; picture-in-picture';
  button.replaceWith(frame);
  frame.focus();
}));
```

This also means the video company gets no data until the visitor presses play.

### 6. Server and caching

- The HTML should start to arrive within about 800ms. If not, look at the host, the database and caching before anything in the browser.
- Turn on Brotli or gzip, and HTTP/2 or HTTP/3. Use a CDN if visitors are far away.
- Avoid redirects before the first page.

| File | Header |
| --- | --- |
| Files with a hash in the name, such as `app.3f9a.js` | `Cache-Control: public, max-age=31536000, immutable` |
| HTML | `Cache-Control: no-cache` |
| Pages with personal data | `Cache-Control: private, no-store` |

### 7. Long pages

Let the browser skip sections that are far away:

```css
.far-section { content-visibility: auto; contain-intrinsic-size: auto 800px; }
```

Set the second number near the section's real height. Do not use it near the top, on sticky parts, or on sections with scroll-linked animation.

### 8. Background video

Use a short, silent MP4 or WebM under about 2MB with a `poster` picture and a pause button. Do not load it on phones, with reduced motion, or when the browser reports data saving. A still picture is often better.

## Budget

Starting limits for a landing page, compressed. Adjust them with the user, then check them in the build if the project has automated tests.

| Part | Limit |
| --- | --- |
| HTML and CSS | 60KB |
| JavaScript | 150KB |
| Fonts | 100KB, at most 3 files |
| Images on the first screen | 250KB |
| Everything before scrolling | 600KB |

## Do not

- Chase a score of 100 by removing things visitors need.
- Hide content or delay the hero to fool a test.
- Preload many files. If everything is first, nothing is.
- Remove analytics, consent or accessibility code without asking.
- Promise a higher search position. Speed is one signal among many.

## Report format

| Measure | Before | After | Main cause fixed |
| --- | --- | --- | --- |

Then list the tool, device setting and network used, the files changed, what still slows the page and why it was left, and whether the numbers come from a test or from real visitors.
