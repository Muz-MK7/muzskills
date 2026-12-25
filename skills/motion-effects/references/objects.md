# Object effects

Helpers such as `tween` and `reduceMotion` come from [setup.md](setup.md).

## Pop-in

**Use for** stickers, badges, avatars and rewards. **Avoid for** menus and dialogs, which should not bounce.

```html
<div class="pop">New level</div>
```
```css
.pop { display: inline-block; animation: pop-in 380ms ease-out both; }
@keyframes pop-in {
  0% { opacity: 0; transform: scale(.6); }
  65% { opacity: 1; transform: scale(1.06); }
  100% { opacity: 1; transform: scale(1); }
}
```

## Overshoot

**Use for** playful arrivals and objects with weight. **Avoid for** everyday controls.

```html
<div class="overshoot">Arrived</div>
```
```css
.overshoot { display: inline-block; animation: arrive 550ms cubic-bezier(.34, 1.56, .64, 1) both; }
@keyframes arrive { from { transform: translateX(-120px); } }
```

Raise the second value of the curve for more overshoot. Between 1.2 and 1.6 suits most brands.

## Impact shake

**Use for** a heavy object landing, or a game hit. **Avoid for** form errors, unless a clear message is also shown.

```html
<div class="impact">Boom</div>
```
```js
function impactShake(el, strength = 10) {
  if (reduceMotion()) return;
  const frames = Array.from({ length: 9 }, (_, i) => {
    const force = strength * (1 - i / 8) ** 2;
    const sign = i % 2 ? -1 : 1;
    return { transform: `translate(${sign * force}px, ${-sign * force * .5}px) rotate(${sign * force * .08}deg)` };
  });
  return el.animate(frames, { duration: 360, easing: 'linear' });
}
impactShake(document.querySelector('.impact'));
```

Start it on the exact frame of contact. Shake one container, not the whole page.

## Burst

**Use for** likes, completed goals and other small wins. **Avoid for** routine saves.

```html
<button class="burst-button" type="button">Like</button>
```
```css
.burst-button { position: relative; }
.burst-button .ray {
  position: absolute; left: 50%; top: 50%; width: 4px; height: 12px; margin: -6px -2px;
  border-radius: 2px; background: #e11d48; pointer-events: none;
}
```
```js
function burst(button, count = 10) {
  if (reduceMotion()) return;
  const reach = Math.max(button.offsetWidth, button.offsetHeight) / 2;
  for (let i = 0; i < count; i++) {
    const ray = document.createElement('span');
    ray.className = 'ray';
    ray.setAttribute('aria-hidden', 'true');
    button.append(ray);
    const at = (r, s) => `rotate(${(i * 360) / count}deg) translateY(${-r}px) scaleY(${s})`;
    ray.animate([
      { transform: at(reach * .4, .4), opacity: 1 },
      { transform: at(reach + 14, 1), opacity: 1, offset: .6 },
      { transform: at(reach + 24, 0), opacity: 0 },
    ], { duration: 520, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' }).finished.then(() => ray.remove());
  }
}
const burstButton = document.querySelector('.burst-button');
burstButton.addEventListener('click', () => burst(burstButton));
```

## Motion trail

**Use for** a fast object, logo or cursor accent. **Avoid for** slow movement and large elements.

```html
<div class="track"><div class="mover"></div></div>
```
```css
.track { position: relative; height: 64px; }
.mover { position: absolute; left: 0; top: 0; width: 64px; height: 64px; border-radius: 50%; background: #4338ca; }
```
```js
function moveWithTrail(el, distance, ghosts = 5) {
  if (reduceMotion()) { el.style.transform = `translateX(${distance}px)`; return; }
  const frames = [{ transform: 'translateX(0)' }, { transform: `translateX(${distance}px)` }];
  const timing = { duration: 600, easing: 'cubic-bezier(.65, 0, .35, 1)', fill: 'both' };
  for (let i = ghosts; i >= 1; i--) {
    const ghost = el.cloneNode(true);
    ghost.removeAttribute('id');
    ghost.setAttribute('aria-hidden', 'true');
    ghost.inert = true;
    ghost.style.opacity = .35 * (1 - i / (ghosts + 1));
    el.before(ghost);
    ghost.animate(frames, { ...timing, delay: i * 28 }).finished.then(() => ghost.remove());
  }
  return el.animate(frames, timing);
}
moveWithTrail(document.querySelector('.mover'), 240);
```

## Flip

**Use for** cards with a genuine second side, such as question and answer. **Avoid for** hiding essential information.

```html
<div class="flip">
  <div class="flip-inner">
    <div class="flip-front">Question <button type="button" data-flip>Show answer</button></div>
    <div class="flip-back" inert>Answer <button type="button" data-flip>Show question</button></div>
  </div>
</div>
```
```css
.flip { perspective: 1000px; }
.flip-inner { display: grid; transform-style: preserve-3d; transition: transform 550ms cubic-bezier(.65, 0, .35, 1); }
.flip-inner > * { grid-area: 1 / 1; backface-visibility: hidden; }
.flip-back, .flip.is-flipped .flip-inner { transform: rotateY(180deg); }
```
```js
const card = document.querySelector('.flip');
const front = card.querySelector('.flip-front');
const back = card.querySelector('.flip-back');
card.addEventListener('click', (event) => {
  if (!event.target.closest('[data-flip]')) return;
  const flipped = card.classList.toggle('is-flipped');
  front.inert = flipped;
  back.inert = !flipped;
  (flipped ? back : front).querySelector('[data-flip]').focus({ preventScroll: true });
});
```

Flip on click or tap, not only on hover.

## Light sweep

**Use for** one premium card, badge or main button. **Avoid** repeating it constantly.

```html
<button class="sweep" type="button"><span>Upgrade</span></button>
```
```css
.sweep { position: relative; overflow: clip; }
.sweep::after {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(105deg, transparent 35%, rgb(255 255 255 / .55) 50%, transparent 65%);
  transform: translateX(-100%);
}
.sweep:hover::after, .sweep:focus-visible::after { transform: translateX(100%); transition: transform 700ms ease-out; }
@media (prefers-reduced-motion: reduce) { .sweep::after { display: none; } }
```

## Line draw

**Use for** logos, signatures, icons, routes and diagrams. **Avoid for** filled artwork.

```html
<svg class="draw" viewBox="0 0 200 80" width="200" height="80" aria-hidden="true">
  <path pathLength="1" d="M10 60 C 40 10, 70 10, 90 45 S 150 80, 190 20" />
</svg>
```
```css
.draw path {
  fill: none; stroke: currentColor; stroke-width: 4;
  stroke-dasharray: 1; animation: draw 1s cubic-bezier(.65, 0, .35, 1) both;
}
@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
```

`pathLength="1"` avoids measuring the path. If a rounded line end shows as a dot before the drawing starts, use butt line caps or start with zero opacity.

## Shape morph

**Use for** state changes and brand shapes. **Avoid when** the shapes have no relationship.

```html
<button class="morph" type="button" aria-pressed="false" aria-label="Favourite"></button>
```
```css
.morph {
  width: 80px; height: 80px; border: 0; background: #4338ca;
  clip-path: polygon(50% 0, 75% 12%, 95% 30%, 98% 55%, 85% 82%, 62% 98%, 38% 98%, 15% 82%, 2% 55%, 5% 30%);
  transition: clip-path 450ms cubic-bezier(.65, 0, .35, 1), background-color 450ms;
}
.morph[aria-pressed="true"] {
  background: #b45309;
  clip-path: polygon(50% 0, 62% 35%, 98% 35%, 69% 57%, 80% 92%, 50% 71%, 20% 92%, 31% 57%, 2% 35%, 38% 35%);
}
.morph:focus-visible { background: #be185d; } /* an outline would be clipped */
```
```js
const morph = document.querySelector('.morph');
morph.addEventListener('click', () =>
  morph.setAttribute('aria-pressed', String(morph.getAttribute('aria-pressed') !== 'true')));
```

Both polygons need the same number of points, in the same order. For complex SVG shapes, use the project's animation library if it supports path morphing.

## Liquid motion

**Use for** a small brand moment or playful loader. **Avoid on** large areas, because the filter is expensive.

```html
<svg width="0" height="0" aria-hidden="true" style="position:absolute">
  <filter id="goo">
    <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="blur" />
    <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
  </filter>
</svg>
<div class="goo" aria-hidden="true"><i></i><i></i></div>
```
```css
.goo { position: relative; width: 200px; height: 90px; filter: url(#goo); }
.goo i { position: absolute; left: 70px; top: 18px; width: 54px; height: 54px; border-radius: 50%; background: #4338ca; }
.goo i:last-child { animation: goo-split 1.4s ease-in-out 2 alternate both; }
@keyframes goo-split { to { transform: translateX(72px) scale(.8); } }
```

Keep text outside the filtered element or it will blur.

## Motion path

**Use for** delivery routes, flying items and guided storytelling. **Avoid for** panels and lists.

```html
<div class="route"><div class="traveller"></div></div>
```
```css
.route { position: relative; width: 320px; height: 140px; }
.traveller {
  width: 28px; height: 28px; border-radius: 6px; background: #4338ca;
  offset-path: path("M20 110 C 90 -10, 210 -10, 300 100");
  offset-rotate: auto;
  animation: travel 1.1s cubic-bezier(.65, 0, .35, 1) both;
}
@keyframes travel { from { offset-distance: 0%; } to { offset-distance: 100%; } }
```

`path()` uses fixed pixels. For a responsive route, animate inside an SVG with a `viewBox`, or scale the container.

## Exploded view

**Use for** showing hardware, layers of a product or a technology stack. **Avoid when** the layers have no real meaning.

```html
<div class="explode">
  <ol>
    <li>Interface</li>
    <li>Logic</li>
    <li>Data</li>
  </ol>
  <button type="button" aria-pressed="false">Separate layers</button>
</div>
```
```css
.explode ol {
  display: grid; width: 200px; height: 130px; margin: 170px auto 70px; padding: 0; list-style: none;
  transform: rotateX(55deg) rotateZ(-40deg); transform-style: preserve-3d;
}
.explode li {
  --lift: 12px;
  grid-area: 1 / 1; padding: 12px; border-radius: 10px; color: #fff; background: #4338ca;
  transform: translateZ(calc(var(--level) * var(--lift)));
  transition: transform 700ms cubic-bezier(.65, 0, .35, 1);
}
.explode li:nth-child(1) { --level: 2; background: #4338ca; }
.explode li:nth-child(2) { --level: 1; background: #be185d; }
.explode li:nth-child(3) { --level: 0; background: #b45309; }
.explode.is-open li { --lift: 75px; }
```
```js
const explode = document.querySelector('.explode');
explode.querySelector('button').addEventListener('click', (event) => {
  const open = explode.classList.toggle('is-open');
  event.currentTarget.setAttribute('aria-pressed', String(open));
});
```

## Cover Flow

**Use for** albums, books, posters and product covers. **Avoid for** items with a lot of text.

```html
<ul class="coverflow" tabindex="0" aria-label="Albums">
  <li><img src="work-1.jpg" alt="Night drive"></li><li><img src="work-2.jpg" alt="Low tide"></li>
  <li><img src="work-3.jpg" alt="Paper moon"></li><li><img src="work-4.jpg" alt="First light"></li>
  <li><img src="work-5.jpg" alt="Slow train"></li>
</ul>
```
```css
.coverflow {
  display: flex; margin: 0; padding: 32px calc(50% - 100px); list-style: none;
  overflow-x: auto; scroll-snap-type: x mandatory;
}
.coverflow li { flex: 0 0 200px; scroll-snap-align: center; position: relative; }
.coverflow img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 6px; }
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view(inline)) {
    .coverflow li { margin-inline: -24px; animation: cover-turn linear both; animation-timeline: view(inline); }
  }
}
@keyframes cover-turn {
  0% { transform: perspective(700px) rotateY(58deg) scale(.8); z-index: 0; }
  38% { transform: perspective(700px) rotateY(48deg) scale(.86); z-index: 1; }
  50% { transform: perspective(700px) rotateY(0) scale(1.1); z-index: 3; }
  62% { transform: perspective(700px) rotateY(-48deg) scale(.86); z-index: 1; }
  100% { transform: perspective(700px) rotateY(-58deg) scale(.8); z-index: 0; }
}
```

It is a normal scrolling row, so swiping and arrow keys work. Browsers without scroll-driven animations show flat covers.

## FLIP animation

FLIP stands for First, Last, Invert, Play. It makes layout changes such as sorting, filtering and expanding move smoothly. It is not the card flip above.

**Use for** grids and lists that change order. **Avoid for** hundreds of items at once.

```html
<button type="button" class="shuffle">Reverse order</button>
<ul class="flip-list"><li>One</li><li>Two</li><li>Three</li><li>Four</li></ul>
```
```css
.flip-list { display: grid; grid-template-columns: repeat(2, 140px); gap: 12px; padding: 0; list-style: none; }
.flip-list li { padding: 20px; border-radius: 10px; background: #c7d2fe; }
```
```js
function flipLayout(items, change) {
  const first = new Map(items.map((el) => [el, el.getBoundingClientRect()]));
  items.forEach((el) => el.getAnimations().filter((a) => a.id === 'flip').forEach((a) => a.cancel()));
  change();
  if (reduceMotion()) return;
  items.forEach((el) => {
    const a = first.get(el);
    const b = el.getBoundingClientRect();
    if (!a.width || !b.width) return; // hidden before or after
    const dx = a.left - b.left;
    const dy = a.top - b.top;
    if (!dx && !dy && a.width === b.width && a.height === b.height) return;
    el.animate([
      { transformOrigin: '0 0', transform: `translate(${dx}px, ${dy}px) scale(${a.width / b.width}, ${a.height / b.height})` },
      { transformOrigin: '0 0', transform: 'none' },
    ], { id: 'flip', duration: 400, easing: 'cubic-bezier(.22, 1, .36, 1)' });
  });
}
const flipList = document.querySelector('.flip-list');
document.querySelector('.shuffle').addEventListener('click', () =>
  flipLayout([...flipList.children], () => flipList.append(...[...flipList.children].reverse())));
```

Scaling stretches text when the size changes a lot. Prefer the project's layout animation feature or the View Transitions API if it already uses one.
