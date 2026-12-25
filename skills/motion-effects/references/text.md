# Text effects

Helpers such as `tween`, `splitText` and `onceVisible` come from [setup.md](setup.md).

## Count-up

**Use for** one to four real metrics. **Avoid for** live balances, prices or anything the user must read immediately.

```html
<p class="stat"><span data-count-up="12480">12,480</span> orders delivered</p>
```
```css
[data-count-up] { font-variant-numeric: tabular-nums; display: inline-block; text-align: right; }
```
```js
document.querySelectorAll('[data-count-up]').forEach((el) => {
  const end = Number(el.dataset.countUp);
  const format = new Intl.NumberFormat(document.documentElement.lang || undefined);
  onceVisible(el, () => {
    el.style.minWidth = `${el.offsetWidth}px`; // no layout shift
    tween(1200, (t) => { el.textContent = format.format(Math.round(end * t)); });
  });
});
```

Keep the final value in the HTML. Do not put it inside an `aria-live` region.

## Kinetic typography

**Use for** a short hero line or launch statement. **Avoid for** paragraphs.

```html
<h1 class="kinetic">
  <span><span>Plan.</span></span> <span><span>Build.</span></span> <span><span>Launch.</span></span>
</h1>
```
```css
.kinetic > span { display: inline-block; overflow: clip; padding-block: 0.12em; vertical-align: bottom; }
.kinetic > span > span { display: inline-block; animation: word-rise 600ms cubic-bezier(.22, 1, .36, 1) both; }
.kinetic > span:nth-child(2) > span { animation-delay: 120ms; }
.kinetic > span:nth-child(3) > span { animation-delay: 240ms; }
@keyframes word-rise { from { transform: translateY(115%) rotate(4deg); } }
```

Time the words to how the line would be spoken. Emphasise one word, not all of them.

## Typewriter

**Use for** one short line, a prompt or a terminal. **Avoid for** long text and essential instructions.

```html
<p class="typewriter">Ask anything about your data</p>
```
```css
.typewriter .is-next { box-shadow: -2px 0 0 var(--caret, #4338ca); }
```
```js
const line = document.querySelector('.typewriter');
if (!reduceMotion()) {
  const chars = splitText(line);
  chars.forEach((c) => { c.style.color = 'transparent'; }); // space is reserved
  onceVisible(line, () => tween(chars.length * 45, (t) => {
    const shown = Math.floor(t * chars.length);
    chars.forEach((c, i) => {
      c.style.color = i < shown ? '' : 'transparent';
      c.classList.toggle('is-next', i === shown);
    });
  }, (t) => t));
}
```

Set `--caret` to a brand colour. Do not use `currentColor`, because the next letter is still transparent.

## Text scramble

**Use for** technical, security or data brands, on short labels. **Avoid for** body text.

```html
<h2 class="scramble">Encrypted by default</h2>
```
```js
const target = document.querySelector('.scramble');
// Match each letter's width so the random characters do not overlap.
const glyphs = { narrow: 'iljtfr1!:', lower: 'aceosvxzknu', upper: 'ABEFHKPRSXYZ' };
onceVisible(target, () => {
  if (reduceMotion()) return;
  const chars = splitText(target);
  const final = chars.map((c) => c.textContent);
  const widths = chars.map((c) => c.getBoundingClientRect().width);
  chars.forEach((c, i) => { c.style.width = `${widths[i]}px`; c.style.textAlign = 'center'; });
  const em = parseFloat(getComputedStyle(target).fontSize);
  const pools = final.map((c, i) => (widths[i] < em * .42 ? glyphs.narrow
    : c !== c.toLowerCase() ? glyphs.upper : glyphs.lower));
  let last = 0;
  tween(900, (t) => {
    const now = performance.now();
    if (t < 1 && now - last < 45) return;
    last = now;
    chars.forEach((c, i) => {
      const done = t >= 1 || t * chars.length > i + 1;
      c.textContent = done ? final[i] : pools[i][Math.floor(Math.random() * pools[i].length)];
    });
  }, (t) => t).then(() => chars.forEach((c) => { c.style.width = ''; }));
});
```

## Wave text

**Use for** a playful greeting or loading word. **Avoid for** serious or repeated content.

```html
<h2 class="wave">Hello there</h2>
```
```js
const wave = document.querySelector('.wave');
onceVisible(wave, () => {
  if (reduceMotion()) return;
  splitText(wave).forEach((c, i) => c.animate(
    [{ transform: 'none' }, { transform: 'translateY(-0.35em)' }, { transform: 'none' }],
    { duration: 600, delay: i * 45, easing: 'ease-in-out' },
  ));
});
```

## Text mask

**Use for** one very large, bold word or line. **Avoid for** small or thin text.

```html
<h1 class="text-mask">Aurora</h1>
```
```css
.text-mask { color: #4338ca; } /* fallback */
@supports (background-clip: text) or (-webkit-background-clip: text) {
  .text-mask {
    background: linear-gradient(100deg, #4338ca, #be185d, #b45309, #4338ca) 0 0 / 300% 100%;
    -webkit-background-clip: text; background-clip: text;
    color: transparent;
    animation: mask-pan 4s ease-in-out both;
  }
}
@keyframes mask-pan { to { background-position: 100% 0; } }
@media (forced-colors: active) { .text-mask { background: none; color: CanvasText; } }
```

Swap the gradient for `url(...)` to use an image. Every part of the fill needs enough contrast with the page background.

## Variable font animation

**Use for** hover states or one expressive headline. **Avoid when** the loaded font is not a variable font, because the weight will jump.

```html
<a class="vf" href="#work" data-text="Our work">Our work</a>
```
```css
.vf {
  display: inline-grid;
  font-family: "Inter Variable", "Segoe UI Variable", system-ui, sans-serif;
  font-weight: 400;
  transition: font-weight 250ms cubic-bezier(.22, 1, .36, 1);
}
.vf::after { /* reserves the bold width so neighbours do not move */
  content: attr(data-text) / ""; font-weight: 750;
  height: 0; overflow: hidden; visibility: hidden;
}
.vf:hover, .vf:focus-visible { font-weight: 750; }
```

Check which axes and range the font supports. Weight changes redraw text every frame, so keep them to a few words.

## Text on a path

**Use for** a badge, seal or decorative line. **Avoid for** information the user must read.

```html
<svg class="path-text" viewBox="0 0 600 160" role="img" aria-label="Made slowly, made well">
  <path id="curve" d="M20 120 Q 300 -20 580 120" fill="none" />
  <text aria-hidden="true"><textPath href="#curve" startOffset="50%" text-anchor="middle">Made slowly, made well</textPath></text>
</svg>
```
```css
.path-text { width: 100%; overflow: visible; }
.path-text text { font-size: 34px; fill: currentColor; }
```
```js
const pathText = document.querySelector('.path-text textPath');
onceVisible(pathText.closest('svg'), () =>
  tween(1200, (t) => pathText.setAttribute('startOffset', `${t * 50}%`)));
```

Path IDs must be unique on the page.

## Glitch

**Use for** a single hit on a game, music or technology headline. **Avoid for** health, finance or error messages.

```html
<h2 class="glitch" data-text="Signal lost">Signal lost</h2>
```
```css
.glitch { position: relative; display: inline-block; }
.glitch::before, .glitch::after {
  content: attr(data-text) / ""; position: absolute; inset: 0;
  opacity: 0; pointer-events: none;
}
.glitch::before { color: #0891b2; }
.glitch::after { color: #e11d48; }
.glitch.is-on::before { animation: glitch-a 420ms steps(1) 1; }
.glitch.is-on::after { animation: glitch-b 420ms steps(1) 1; }
@keyframes glitch-a {
  0% { opacity: .8; clip-path: inset(10% 0 62% 0); transform: translateX(-5px); }
  35% { opacity: .8; clip-path: inset(55% 0 20% 0); transform: translateX(4px); }
  70% { opacity: .8; clip-path: inset(30% 0 48% 0); transform: translateX(-3px); }
}
@keyframes glitch-b {
  0% { opacity: .8; clip-path: inset(60% 0 12% 0); transform: translateX(5px); }
  35% { opacity: .8; clip-path: inset(18% 0 58% 0); transform: translateX(-4px); }
  70% { opacity: .8; clip-path: inset(72% 0 6% 0); transform: translateX(3px); }
}
@media (prefers-reduced-motion: reduce) { .glitch::before, .glitch::after { display: none; } }
```
```js
const glitch = document.querySelector('.glitch');
onceVisible(glitch, () => glitch.classList.add('is-on'));
glitch.addEventListener('animationend', () => glitch.classList.remove('is-on'));
```

Do not loop it, and do not turn it into full-screen flashes.

## Split-flap display

**Use for** departures, dates, scores and short status words. **Avoid for** sentences and fast-changing data.

```html
<p class="flaps" data-text="OSLO 09:45">OSLO 09:45</p>
```
```css
.flaps { font: 700 2.5rem/1 ui-monospace, Consolas, monospace; }
.flap { position: relative; display: inline-block; width: 1.05em; height: 1.5em; margin-inline-end: 3px; border-radius: 5px; background: #18181b; color: #fafafa; perspective: 240px; }
.flap i { position: absolute; inset: 0; display: grid; place-items: center; font-style: normal; background: inherit; border-radius: inherit; backface-visibility: hidden; }
.flap .top { clip-path: inset(0 0 calc(50% + 0.5px) 0); }
.flap .low { clip-path: inset(calc(50% + 0.5px) 0 0 0); }
```
```js
const FLAP_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
function flapBoard(el) {
  const spoken = document.createElement('span');
  spoken.className = 'sr-only';
  const board = document.createElement('span');
  board.setAttribute('aria-hidden', 'true');
  el.replaceChildren(spoken, board);
  let run = 0;
  const turn = async (cell, char) => {
    const [topNext, lowNow, topNow, lowNext] = cell.children;
    const now = cell.dataset.char;
    topNext.textContent = char;
    lowNext.textContent = char;
    topNow.textContent = now;
    lowNow.textContent = now;
    cell.dataset.char = char;
    if (!reduceMotion()) {
      lowNext.style.visibility = 'hidden';
      await topNow.animate([{ transform: 'rotateX(0)' }, { transform: 'rotateX(-90deg)' }], { duration: 55, easing: 'ease-in', fill: 'forwards' }).finished;
      lowNext.style.visibility = '';
      await lowNext.animate([{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(0)' }], { duration: 55, easing: 'ease-out' }).finished;
    }
    topNow.textContent = char;
    lowNow.textContent = char;
    topNow.getAnimations().forEach((a) => a.cancel());
  };
  return function show(text) {
    const id = ++run;
    spoken.textContent = text;
    while (board.children.length > text.length) board.lastChild.remove();
    while (board.children.length < text.length) {
      const cell = document.createElement('span');
      cell.className = 'flap';
      cell.dataset.char = ' ';
      cell.innerHTML = '<i class="top"></i><i class="low"></i><i class="top"></i><i class="low"></i>';
      board.append(cell);
    }
    return Promise.all([...text].map(async (char, i) => {
      const cell = board.children[i];
      if (cell.dataset.char === char) return;
      const extra = reduceMotion() ? 0 : 3 + (i % 4);
      for (let n = 0; n < extra && id === run; n++) await turn(cell, FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)]);
      if (id === run) await turn(cell, char);
    }));
  };
}
const flaps = document.querySelector('.flaps');
const showFlaps = flapBoard(flaps);
showFlaps(flaps.dataset.text);
```

Call `showFlaps('NEW TEXT')` to change it, and wait for the returned promise before the next change.
