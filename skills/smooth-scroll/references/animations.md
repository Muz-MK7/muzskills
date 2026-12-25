# Scroll animations

Every recipe works with native scrolling and with Lenis. Change the colours, sizes and text to suit the project.

The CSS recipes use scroll-driven animations inside `@supports`, so browsers without them show the finished, still version. The JavaScript recipes use these helpers:

```js
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hides elements that are still below the screen, then shows each one once, when it arrives.
// Elements already on screen are never hidden. Returns a cleanup function.
function onArrive(elements) {
  if (calm()) return () => {};
  const show = (el, order = 0) => {
    el.style.setProperty('--order', order);
    el.classList.replace('is-waiting', 'has-arrived');
    observer.unobserve(el);
  };
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => show(entry.target, Math.min(i, 8)));
  }, { threshold: 0.15 });
  const waiting = [...elements].filter((el) => el.getBoundingClientRect().top > innerHeight);
  waiting.forEach((el) => { el.classList.add('is-waiting'); observer.observe(el); });
  const onFocus = (event) => { // never leave the focused item hidden
    const el = event.target.closest('.is-waiting');
    if (el) show(el);
  };
  document.addEventListener('focusin', onFocus);
  return () => {
    observer.disconnect();
    document.removeEventListener('focusin', onFocus);
    waiting.forEach((el) => el.classList.remove('is-waiting', 'has-arrived'));
  };
}
```

## Section reveal

**Use for** a group of cards or features. **Avoid for** paragraphs, forms and anything on the first screen.

```html
<ul class="rise">
  <li>Free delivery</li>
  <li>Made to order</li>
  <li>Open every day</li>
</ul>
```
```css
.rise { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; margin: 0; padding: 0; list-style: none; }
.rise li { padding: 32px 24px; border-radius: 16px; background: #fde68a; }
.rise .is-waiting { opacity: 0; transform: translateY(28px); }
.rise .has-arrived {
  transition: opacity 500ms cubic-bezier(.22, 1, .36, 1), transform 600ms cubic-bezier(.22, 1, .36, 1);
  transition-delay: calc(var(--order) * 60ms);
}
```
```js
onArrive(document.querySelectorAll('.rise li'));
```

If the items also have a hover effect, put it on an inner element so the two do not share a transition.

## Heading reveal

**Use for** one large heading in a section. **Avoid for** the page's main heading, body text, and headings that contain links or bold words.

```html
<h2 class="lift">Good food takes time, so we start early</h2>
```
```css
.lift { max-width: 14ch; font-size: clamp(2rem, 6vw, 4rem); line-height: 1.1; }
.lift-word { display: inline-block; overflow: clip; vertical-align: top; padding-block: .1em .2em; margin-block: -.1em -.2em; }
.lift-word > span { display: inline-block; }
.lift.is-waiting .lift-word > span { transform: translateY(125%); }
.lift.has-arrived .lift-word > span {
  transition: transform 700ms cubic-bezier(.22, 1, .36, 1);
  transition-delay: calc(var(--line) * 90ms);
}
```
```js
document.querySelectorAll('.lift').forEach((heading) => {
  if (calm()) return;
  const words = heading.textContent.trim().split(/\s+/).map((word) => {
    const mask = document.createElement('span');
    const inner = document.createElement('span');
    mask.className = 'lift-word';
    inner.textContent = word;
    mask.append(inner);
    return mask;
  });
  heading.replaceChildren(...words.flatMap((word, i) => (i ? [' ', word] : [word])));
  const tops = [...new Set(words.map((word) => word.offsetTop))]; // one entry per line
  words.forEach((word) => word.style.setProperty('--line', tops.indexOf(word.offsetTop)));
});
onArrive(document.querySelectorAll('.lift'));
```

Wait for `document.fonts.ready` first if the heading uses a web font, because the font can move the line breaks.

## Image reveal

**Use for** portfolio pieces and product photos. **Avoid for** small images, and images people need straight away.

```html
<figure class="unveil"><div><img src="before.jpg" width="640" height="360" alt="The finished kitchen"></div></figure>
```
```css
.unveil { margin: 0; }
.unveil > div { overflow: clip; border-radius: 16px; }
.unveil img { display: block; width: 100%; height: auto; }
.unveil.is-waiting > div { clip-path: inset(100% 0 0 round 16px); }
.unveil.is-waiting img { transform: scale(1.15); }
.unveil.has-arrived > div { clip-path: inset(0 round 16px); transition: clip-path 750ms cubic-bezier(.65, 0, .35, 1); }
.unveil.has-arrived img { transition: transform 800ms cubic-bezier(.22, 1, .36, 1); }
```
```js
onArrive(document.querySelectorAll('.unveil'));
```

Keep the `width` and `height`, so the page does not jump when the image loads.

## Hero exit

**Use for** the first screen of a landing page. **Avoid for** heroes with a form or video controls.

```html
<section class="leave"><div class="leave-inner"><h1>Bread worth waking up for</h1><p>Baked at five, sold by noon.</p></div></section>
```
```css
.leave { display: grid; place-items: center; min-height: 80vh; min-height: 80svh; overflow: clip; background: #fef3c7; }
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .leave { view-timeline: --leave block; }
    .leave-inner { animation: leave linear both; animation-timeline: --leave; animation-range: exit 10% exit 90%; }
  }
}
@keyframes leave { to { opacity: 0; transform: translateY(35%) scale(.94); } }
```

## Expanding media

**Use for** one key photo or video. **Avoid** using it twice on a page.

```html
<section class="expand"><div class="expand-view"><img src="before.jpg" width="640" height="360" alt="The workshop at sunrise"></div></section>
```
```css
.expand-view img { display: block; width: 100%; height: 100%; object-fit: cover; }
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .expand { height: 200vh; view-timeline: --expand block; }
    .expand-view { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: clip; }
    .expand-view img { animation: expand linear both; animation-timeline: --expand; animation-range: contain 0% contain 75%; }
  }
}
@keyframes expand { from { clip-path: inset(18% 22% round 28px); } to { clip-path: inset(0 round 0); } }
```

`position: sticky` fails if a parent has `overflow: hidden`. Use `overflow: clip` there. Keep faces and text away from the edges of the picture, because they start hidden.

## Scroll marquee

**Use for** a short brand line between sections. **Avoid for** information people must read.

It moves only while the person scrolls, so it needs no pause button.

```html
<div class="slide-words"><p>Fresh every morning <span aria-hidden="true">Fresh every morning Fresh every morning</span></p></div>
```
```css
.slide-words { overflow: clip; padding-block: 24px; background: #7c2d12; color: #fff7ed; }
.slide-words p { width: max-content; margin: 0; font-size: clamp(3rem, 10vw, 8rem); font-weight: 800; line-height: 1.1; white-space: nowrap; }
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .slide-words { view-timeline: --words block; }
    .slide-words p { animation: slide-words linear both; animation-timeline: --words; }
  }
}
@keyframes slide-words { to { transform: translateX(-33%); } }
```

Add `animation-direction: reverse` to a second row to make it move the other way.

## Speed skew

**Use for** image grids in creative portfolios. **Avoid for** text, shops and pages with many large images.

```html
<div class="lean"><img src="before.jpg" width="640" height="360" alt="Poster in red"><img src="after.jpg" width="640" height="360" alt="Poster in green"></div>
```
```css
.lean { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.lean img { display: block; width: 100%; height: auto; border-radius: 12px; transform: skewY(var(--lean, 0deg)); }
```
```js
// Calls back with the scrolling speed in pixels per frame, and settles at 0. Sleeps when nothing moves.
function scrollSpeed(callback) {
  let last = scrollY;
  let speed = 0;
  let frame = 0;
  const tick = () => {
    speed += (scrollY - last - speed) * .15;
    last = scrollY;
    if (Math.abs(speed) < .05) { speed = 0; frame = 0; callback(0); return; }
    callback(speed);
    frame = requestAnimationFrame(tick);
  };
  const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
  addEventListener('scroll', wake, { passive: true });
  return () => { removeEventListener('scroll', wake); cancelAnimationFrame(frame); };
}

const lean = document.querySelector('.lean');
if (!calm()) {
  scrollSpeed((speed) => {
    const degrees = Math.max(-4, Math.min(4, speed * .08)); // more than 4 degrees looks broken
    lean.style.setProperty('--lean', `${degrees.toFixed(2)}deg`);
  });
}
```

## Colour change

**Use for** a story told in chapters. **Avoid for** pages with many small sections.

```html
<div class="tones">
  <section data-tone="day"><h2>Morning</h2></section>
  <section data-tone="dusk"><h2>Evening</h2></section>
  <section data-tone="night"><h2>Night</h2></section>
</div>
```
```css
.tones { --tone: #fef3c7; --on-tone: #431407; background: var(--tone); color: var(--on-tone); transition: background-color 500ms, color 250ms; }
.tones[data-now="dusk"] { --tone: #fdba74; }
.tones[data-now="night"] { --tone: #1e1b4b; --on-tone: #eef2ff; }
.tones section { display: grid; align-items: center; min-height: 80vh; padding: 24px; }
@media (prefers-reduced-motion: reduce) { .tones { transition: none; } }
```
```js
const tones = document.querySelector('.tones');
const toneObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) tones.dataset.now = entry.target.dataset.tone;
}), { rootMargin: '-50% 0px -50% 0px' }); // whichever section crosses the middle
tones.querySelectorAll('section').forEach((section) => toneObserver.observe(section));
```

Check the text contrast on every colour. The first colour is also what people see without JavaScript, so all the text must be readable on it.

## Scroll path

**Use for** a process, route or timeline. **Avoid for** pages without a clear order.

```html
<section class="route">
  <svg viewBox="0 0 100 600" fill="none" aria-hidden="true">
    <path class="route-base" d="M50 10C100 110 0 190 50 300S0 490 50 590" />
    <path class="route-line" pathLength="1" d="M50 10C100 110 0 190 50 300S0 490 50 590" />
  </svg>
  <ol><li>Order online</li><li>We pack it</li><li>It arrives</li></ol>
</section>
```
```css
.route { display: grid; grid-template-columns: 100px 1fr; gap: 24px; }
.route svg { width: 100%; height: 600px; }
.route path { stroke-width: 6; stroke-linecap: round; }
.route-base { stroke: #fde68a; }
.route-line { stroke: #b45309; stroke-dasharray: 1; }
.route ol { display: grid; align-content: space-between; margin: 0; padding: 0; list-style: none; font-size: 1.5rem; }
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .route { view-timeline: --route block; }
    .route-line { animation: route linear both; animation-timeline: --route; animation-range: cover 30% cover 75%; }
  }
}
@keyframes route { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
```

## Progress bar

**Use for** articles and case studies. **Avoid for** short pages and landing pages.

```html
<div class="read-bar" aria-hidden="true"></div>
```
```css
.read-bar { display: none; }
@supports (animation-timeline: scroll()) {
  .read-bar {
    display: block; position: fixed; inset: 0 0 auto; z-index: 60; height: 4px; background: #b45309;
    transform-origin: 0 50%; animation: read linear both; animation-timeline: scroll(root block);
  }
}
@keyframes read { from { transform: scaleX(0); } }
```

It follows the reader's own scrolling, so it can stay on with reduced motion. If the project has a global `animation: none` reset, exclude this element. In a right-to-left page, set the origin to `100% 50%`.

## Back-to-top ring

**Use for** pages longer than about five screens. **Avoid for** short pages, and places where it covers a chat button.

```html
<a class="to-top" href="#top" aria-label="Back to top">
  <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <circle class="ring-base" cx="24" cy="24" r="21" /><circle class="ring" pathLength="1" cx="24" cy="24" r="21" />
    <path d="M24 32V17M17 23l7-7 7 7" />
  </svg>
</a>
```
```css
.to-top {
  position: fixed; right: max(16px, env(safe-area-inset-right)); bottom: max(16px, env(safe-area-inset-bottom)); z-index: 40;
  width: 52px; height: 52px; border-radius: 50%; background: #fff; color: #7c2d12; box-shadow: 0 2px 10px rgb(67 20 7 / .2);
}
.to-top svg { display: block; width: 100%; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.to-top .ring-base { stroke: #fed7aa; }
.to-top .ring { stroke-dasharray: 1; transform: rotate(-90deg); transform-origin: center; }
.to-top:focus-visible { outline: 3px solid #7c2d12; outline-offset: 3px; }
@supports (animation-timeline: scroll()) {
  .to-top { animation: ring-show linear both; animation-timeline: scroll(root block); animation-range: 60vh 90vh; }
  .to-top .ring { animation: ring linear both; animation-timeline: scroll(root block); }
}
@keyframes ring-show { from { opacity: 0; visibility: hidden; } to { opacity: 1; visibility: visible; } }
@keyframes ring { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
```

It is a real link, so it works without JavaScript, and Lenis glides it when `anchors` is on. Browsers and Lenis both take `#top` to the start of the page without an element of that name. Never put `id="top"` on a sticky header: it always counts as on screen, so the link does nothing.

## Active section links

**Use for** one-page sites and long guides. **Avoid for** menus that link to other pages.

```html
<nav class="spy" aria-label="On this page"><a href="#story">Story</a><a href="#menu">Menu</a><a href="#visit">Visit</a></nav>
<section class="spied" id="story"><h2>Story</h2></section>
<section class="spied" id="menu"><h2>Menu</h2></section>
<section class="spied" id="visit"><h2>Visit</h2></section>
```
```css
.spy { position: sticky; top: 0; z-index: 10; display: flex; gap: 8px; padding: 8px; background: #fff; }
.spy a { padding: 10px 16px; border-radius: 10px; color: #7c2d12; text-decoration: none; transition: background-color 200ms; }
.spy a[aria-current] { background: #fed7aa; font-weight: 700; }
.spied { min-height: 90vh; scroll-margin-top: 72px; }
```
```js
const links = [...document.querySelectorAll('.spy a')];
const spied = links.map((link) => document.getElementById(link.hash.slice(1)));
const mark = (current) => links.forEach((link, i) => {
  if (spied[i] === current) link.setAttribute('aria-current', 'true');
  else link.removeAttribute('aria-current');
});
const spyObserver = new IntersectionObserver((entries) => {
  const now = entries.find((entry) => entry.isIntersecting);
  if (now) mark(now.target);
}, { rootMargin: '-40% 0px -60% 0px' }); // whichever section crosses this line
spied.forEach((section) => spyObserver.observe(section));
```

If the last section is short, give it enough height to reach the line, or it will never be marked.
