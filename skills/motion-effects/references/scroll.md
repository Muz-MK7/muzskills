# Scroll effects

Helpers such as `scrollProgress` and `reduceMotion` come from [setup.md](setup.md).

- **Keep native scrolling.** These recipes react to the scroll position. They never change its speed or direction. They also work with Lenis from the `smooth-scroll` skill.
- **Sticky needs a clear path.** `position: sticky` fails if a parent has `overflow: hidden`, `auto` or `scroll`. Use `overflow: clip` instead.
- **Keep it short.** Long pinned sections feel stuck. Two or three screens of scrolling is usually enough.

## Stacking cards

**Use for** three to five steps, features or case studies. **Avoid for** cards taller than the screen.

```html
<ol class="stack">
  <li style="--i:0"><h3>Plan</h3><p>Agree what success looks like.</p></li>
  <li style="--i:1"><h3>Build</h3><p>See working software every week.</p></li>
  <li style="--i:2"><h3>Launch</h3><p>Go live with someone on call.</p></li>
</ol>
```
```css
.stack { display: grid; gap: 32px; margin: 0; padding: 0; list-style: none; }
.stack li {
  min-height: 260px; padding: 28px; border-radius: 20px; background: #eef2ff;
  border: 1px solid rgb(30 27 75 / .15);
}
.stack li:nth-child(2) { background: #fef3c7; }
.stack li:nth-child(3) { background: #dcfce7; }
@media (min-height: 400px) {
  .stack li { position: sticky; top: calc(24px + var(--i) * 18px); }
}
```

Every card needs a solid background. Tabbing to a link in a covered card may leave it hidden, so keep links in the last card or outside the stack.

## Scrollytelling

**Use for** explaining a process, data story or product in steps. **Avoid for** content people want to scan.

```html
<section class="story">
  <div class="story-visual" data-step="0"><strong>Step <span>1</span></strong></div>
  <div class="story-steps">
    <article><h3>Orders arrive</h3><p>Each one is checked for stock.</p></article>
    <article><h3>Items are packed</h3><p>The label prints on its own.</p></article>
    <article><h3>Parcels leave</h3><p>The customer gets a tracking link.</p></article>
  </div>
</section>
```
```css
.story { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
.story-visual {
  position: sticky; top: 15vh; height: 70vh; display: grid; place-items: center; border-radius: 20px;
  font-size: 2rem; background: #c7d2fe; transition: background-color 400ms;
}
.story-visual[data-step="1"] { background: #fde68a; }
.story-visual[data-step="2"] { background: #a7f3d0; }
.story-steps article { min-height: 80vh; display: grid; align-content: center; }
@media (max-width: 640px) {
  .story { grid-template-columns: 1fr; }
  .story-visual { top: 0; height: 38vh; z-index: 1; }
}
```
```js
const visual = document.querySelector('.story-visual');
const steps = [...document.querySelectorAll('.story-steps article')];
const line = matchMedia('(max-width: 640px)').matches ? 68 : 50; // on phones the visual covers the top
const storyObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (!entry.isIntersecting) return;
  const step = steps.indexOf(entry.target);
  visual.dataset.step = step;
  visual.querySelector('span').textContent = step + 1;
}), { rootMargin: `-${line}% 0px -${100 - line}% 0px` }); // whichever step crosses this line
steps.forEach((step) => storyObserver.observe(step));
```

The steps must make sense without the visual. If the visual carries information, give it a text alternative.

## Image sequence on scroll

**Use for** one detailed product turn or assembly. **Avoid for** slow connections and ordinary photos.

```html
<section class="sequence" data-frames="24" data-path="frame-">
  <canvas width="960" height="540" role="img" aria-label="The lamp turning to show its hinge"></canvas>
</section>
```
```css
.sequence { height: 300vh; }
.sequence canvas { position: sticky; top: 10vh; display: block; width: 100%; height: auto; max-height: 80vh; object-fit: contain; }
@media (prefers-reduced-motion: reduce) { .sequence { height: auto; } .sequence canvas { position: static; } }
```
```js
function imageSequence(section) {
  const canvas = section.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const total = Number(section.dataset.frames);
  const frames = [];
  let current = 0;
  const draw = () => {
    let i = current; // use the nearest earlier frame if this one has not loaded
    while (i > 0 && !(frames[i]?.complete && frames[i].naturalWidth)) i--;
    if (frames[i]?.complete && frames[i].naturalWidth) ctx.drawImage(frames[i], 0, 0, canvas.width, canvas.height);
  };
  const load = (i) => {
    frames[i] = new Image();
    frames[i].onload = () => { if (i <= current) draw(); };
    frames[i].src = `${section.dataset.path}${String(i + 1).padStart(3, '0')}.jpg`;
  };
  load(0);
  if (reduceMotion()) return () => {}; // one still image
  const stopLoading = onceVisible(canvas, () => { for (let i = 1; i < total; i++) load(i); });
  const stopScroll = scrollProgress(section, (t) => {
    current = Math.round(t * (total - 1));
    draw();
  });
  return () => { stopLoading(); stopScroll(); };
}
imageSequence(document.querySelector('.sequence'));
```

Use 40–90 compressed frames, and keep the total below about 3MB. Load a smaller set on phones, or show one image.

## Scroll text reveal

**Use for** one short statement. **Avoid for** paragraphs people need to read at their own speed.

```html
<section class="text-reveal"><p>We make small tools that save busy people an hour every day.</p></section>
```
```css
.text-reveal { height: 220vh; }
.text-reveal p { position: sticky; top: 30vh; margin: 0; max-width: 18ch; font-size: clamp(2rem, 6vw, 4rem); font-weight: 700; line-height: 1.1; }
.text-reveal p span { transition: opacity 200ms; }
@media (prefers-reduced-motion: reduce) { .text-reveal { height: auto; } .text-reveal p { position: static; } }
```
```js
const revealSection = document.querySelector('.text-reveal');
if (!reduceMotion()) {
  const p = revealSection.querySelector('p');
  const words = p.textContent.trim().split(/\s+/).map((word) => Object.assign(document.createElement('span'), { textContent: word }));
  p.replaceChildren(...words.flatMap((word, i) => (i ? [' ', word] : [word])));
  scrollProgress(revealSection, (t) => words.forEach((word, i) => {
    word.style.opacity = t * 1.15 * words.length > i ? 1 : .25; // finishes before the section ends
  }));
}
```

Works on plain text only. Links and bold text inside the paragraph would be lost.

## Pinning

**Use for** holding one product or message still while it changes. **Avoid** pinning several sections in a row.

```html
<section class="pin">
  <div class="pin-view"><div class="pin-object"></div><p>Folds flat in two seconds.</p></div>
</section>
```
```css
.pin { height: 250vh; }
.pin-view { position: sticky; top: 0; height: 100vh; height: 100svh; display: grid; place-content: center; justify-items: center; gap: 24px; overflow: clip; }
.pin-object { width: 180px; height: 180px; border-radius: 28px; background: #4338ca; }
@media (prefers-reduced-motion: reduce) { .pin { height: auto; } .pin-view { position: static; height: auto; } }
```
```js
const pin = document.querySelector('.pin');
const pinObject = pin.querySelector('.pin-object');
if (!reduceMotion()) {
  scrollProgress(pin, (t) => { pinObject.style.transform = `scale(${.6 + t * .7}, ${.6 + t * .7 - t * .5}) rotate(${(1 - t) * -20}deg)`; });
}
```

## Horizontal scroll

**Use for** a timeline, gallery or process with a clear order. **Avoid for** main content or long lists.

```html
<section class="sideways" aria-label="Our history">
  <div class="sideways-view">
    <ul class="sideways-track">
      <li><a href="#y1">2019: first shop</a></li><li><a href="#y2">2021: online orders</a></li>
      <li><a href="#y3">2023: second shop</a></li><li><a href="#y4">2025: own roastery</a></li>
    </ul>
  </div>
</section>
```
```css
.sideways-view { overflow-x: auto; }
.sideways-track { display: flex; gap: 24px; width: max-content; margin: 0; padding: 24px; list-style: none; }
.sideways-track li { width: min(70vw, 420px); height: 260px; padding: 24px; border-radius: 20px; background: #e0e7ff; }
.sideways.is-pinned .sideways-view { position: sticky; top: 0; height: 100vh; height: 100svh; display: flex; align-items: center; overflow: clip; }
```
```js
function sideways(section) {
  if (reduceMotion() || !finePointer()) return () => {}; // touch users swipe the row normally
  const view = section.querySelector('.sideways-view');
  const track = section.querySelector('.sideways-track');
  section.classList.add('is-pinned');
  const distance = () => Math.max(0, track.scrollWidth - view.clientWidth);
  const size = () => { section.style.height = `${distance() + innerHeight}px`; };
  const observer = new ResizeObserver(size);
  observer.observe(track);
  observer.observe(view);
  size();
  const stop = scrollProgress(section, (t) => { track.style.transform = `translateX(${-t * distance()}px)`; });
  const onFocus = (event) => { // bring a focused card into view
    const item = event.target.closest('li');
    if (!item || !event.target.matches(':focus-visible')) return;
    view.scrollLeft = 0;
    const x = Math.min(distance(), Math.max(0, item.offsetLeft - view.clientWidth / 4));
    scrollTo({ top: section.getBoundingClientRect().top + scrollY + x });
  };
  track.addEventListener('focusin', onFocus);
  return () => { stop(); observer.disconnect(); track.removeEventListener('focusin', onFocus); };
}
sideways(document.querySelector('.sideways'));
```

## Reveal footer

**Use for** a short, striking footer. **Avoid for** footers taller than the screen, because the top part could never be seen.

```html
<main class="page-over"><h2>Page content</h2></main>
<footer class="under"><h2>Say hello</h2><a href="#mail">Email us</a></footer>
```
```css
.page-over { position: relative; z-index: 1; min-height: 130vh; background: #fff; }
.under { padding: 48px 24px; background: #1e1b4b; color: #fff; }
.under a { color: inherit; }
.under.can-reveal { position: sticky; bottom: 0; z-index: 0; }
```
```js
const under = document.querySelector('.under');
const checkFooter = () => under.classList.toggle('can-reveal', !reduceMotion() && under.offsetHeight < innerHeight * .8);
new ResizeObserver(checkFooter).observe(under);
addEventListener('resize', checkFooter);
under.addEventListener('focusin', () => scrollTo({ top: document.documentElement.scrollHeight })); // never focus something covered
```

The page content needs a solid background, and both elements must share the same parent.
