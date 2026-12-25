# Transition effects

Helpers such as `tween` and `reduceMotion` come from [setup.md](setup.md). Most recipes here also use this shared stage:

```html stage
<div class="stage">
  <section class="view" id="view-a"><h2>First</h2></section>
  <section class="view" id="view-b" hidden><h2>Second</h2></section>
</div>
```
```css stage
.stage { position: relative; overflow: clip; min-height: 320px; }
.view { position: absolute; inset: 0; background: Canvas; }
.view[hidden] { display: none; }
```
```js stage
// Animates from one view to another. Returns false if a transition is already running.
async function swap(from, to, out, into, options = {}) {
  const stage = from.parentElement;
  if (stage.dataset.busy) return false;
  stage.dataset.busy = 'true';
  to.hidden = false;
  to.inert = false;
  from.inert = true;
  from.style.zIndex = 0;
  to.style.zIndex = 1;
  const settings = { duration: 600, easing: 'cubic-bezier(.65, 0, .35, 1)', fill: 'both', ...options };
  const running = reduceMotion() ? [] : [out && from.animate(out, settings), into && to.animate(into, settings)].filter(Boolean);
  await Promise.allSettled(running.map((a) => a.finished));
  from.hidden = true;
  running.forEach((a) => a.cancel());
  delete stage.dataset.busy;
  return true;
}
const viewA = document.querySelector('#view-a');
const viewB = document.querySelector('#view-b');
```

Give the stage a height that suits its content, since the views are absolutely positioned. After a user-triggered change, move focus to the new view's heading if focus was inside the old view. For real page navigations, consider the View Transitions API with the same keyframes.

## Zoom through

**Use for** entering a detail, a product screen or a story scene. **Avoid for** frequent navigation.

```js
swap(viewA, viewB,
  [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(5)', opacity: 0 }],
  [{ transform: 'scale(.7)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }],
  { duration: 700 });
```

Set `transform-origin` on the outgoing view to the point the camera enters. Turn this off completely for reduced motion, because zoom can cause nausea.

## Liquid transition

**Use for** a bold section or campaign change. **Avoid for** content-heavy apps.

```js
async function liquid(from, to, colour = '#4338ca') {
  const stage = from.parentElement;
  if (stage.dataset.busy) return;
  if (reduceMotion()) return swap(from, to);
  stage.dataset.busy = 'true';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none';
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('fill', colour);
  svg.append(path);
  stage.append(svg);
  const draw = (edge) => (t) => {
    const y = 100 * (1 - t);
    const bend = Math.sin(t * Math.PI) * 28;
    path.setAttribute('d', `M0 ${edge} L0 ${y} C 30 ${y - bend}, 65 ${y + bend}, 100 ${y} L100 ${edge} Z`);
  };
  const ease = (t) => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
  from.inert = true;
  await tween(420, draw(100), ease); // rise from the bottom and cover
  from.hidden = true;
  to.hidden = false;
  to.inert = false;
  await tween(420, draw(0), ease);   // continue upwards and reveal
  svg.remove();
  delete stage.dataset.busy;
}
liquid(viewA, viewB);
```

## Mask transition

**Use for** soft, cinematic changes between images or scenes. **Avoid on** very large, detailed pages.

```css
.wipe {
  -webkit-mask: linear-gradient(90deg, #000 40%, transparent 60%) 0 0 / 250% 100% no-repeat;
  mask: linear-gradient(90deg, #000 40%, transparent 60%) 0 0 / 250% 100% no-repeat;
}
```
```js
viewB.classList.add('wipe');
swap(viewA, viewB, null, [{ maskPosition: '100% 0' }, { maskPosition: '0% 0' }], { duration: 800 })
  .then(() => viewB.classList.remove('wipe'));
```

Replace the gradient with an image for brush, smoke or ink edges.

## Shape transition

**Use for** opening a view from the button or card that was clicked. **Avoid when** there is no clear origin.

```js
function openFrom(event, from, to) {
  const box = from.parentElement.getBoundingClientRect();
  const x = event ? event.clientX - box.left : box.width / 2;
  const y = event ? event.clientY - box.top : box.height / 2;
  const r = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));
  return swap(from, to, null, [
    { clipPath: `circle(0px at ${x}px ${y}px)` },
    { clipPath: `circle(${r}px at ${x}px ${y}px)` },
  ]);
}
openFrom(null, viewA, viewB);
```

Keyboard clicks report position 0,0, so use the centre of the trigger element for them. Use `polygon()` for other shapes.

## Push transition

**Use for** steps, slides and before/after order. **Avoid for** unrelated content.

```js
const direction = 1; // -1 when going back
swap(viewA, viewB,
  [{ transform: 'translateX(0)' }, { transform: `translateX(${-100 * direction}%)` }],
  [{ transform: `translateX(${100 * direction}%)` }, { transform: 'translateX(0)' }],
  { duration: 450 });
```

Reverse the direction when the user goes back, and in right-to-left layouts.

## Cube transition

**Use for** a small set of equal items, such as product sides or stories. **Avoid for** long text.

```css
.stage { perspective: 1200px; }
.view { backface-visibility: hidden; }
```
```js
const half = viewA.offsetWidth / 2;
const face = (deg) => ({ transform: `translateZ(${-half}px) rotateY(${deg}deg) translateZ(${half}px)` });
swap(viewA, viewB, [face(0), face(-90)], [face(90), face(0)], { duration: 800 });
```

## Page curl

**Use for** books, magazines, catalogues and portfolios. **Avoid for** app navigation.

```js
async function pageCurl(from, to) {
  const stage = from.parentElement;
  if (stage.dataset.busy) return;
  if (reduceMotion()) return swap(from, to);
  stage.dataset.busy = 'true';
  const W = stage.clientWidth;
  const H = stage.clientHeight;
  const flap = document.createElement('div');
  flap.setAttribute('aria-hidden', 'true');
  flap.style.cssText = 'position:absolute;inset:0;z-index:2;pointer-events:none';
  stage.append(flap);
  to.hidden = false;
  to.inert = false;
  to.style.zIndex = 0;
  from.inert = true;
  from.style.zIndex = 1;

  // Part of the page on one side of the fold line x + y = c.
  const side = (c, sign) => {
    const box = [[0, 0], [W, 0], [W, H], [0, H]];
    return box.flatMap((a, i) => {
      const b = box[(i + 1) % 4];
      const da = (a[0] + a[1] - c) * sign;
      const db = (b[0] + b[1] - c) * sign;
      const points = da >= 0 ? [a] : [];
      if (da * db < 0) {
        const k = da / (da - db);
        points.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
      }
      return points;
    });
  };
  const polygon = (points) => (points.length > 2
    ? `polygon(${points.map(([x, y]) => `${x}px ${y}px`).join(',')})` : 'inset(50%)');

  await tween(900, (t) => {
    const c = (W + H) * (1 - t);
    from.style.clipPath = polygon(side(c, -1));
    flap.style.clipPath = polygon(side(c, 1).map(([x, y]) => [c - y, c - x])); // mirrored across the fold
    const fold = c / Math.SQRT2;
    flap.style.background = `linear-gradient(135deg, #f8fafc ${fold - 120}px, #cbd5e1 ${fold - 40}px, #f1f5f9 ${fold - 12}px, #94a3b8 ${fold}px)`;
  }, (t) => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2));

  from.hidden = true;
  from.style.clipPath = '';
  flap.remove();
  delete stage.dataset.busy;
}
pageCurl(viewA, viewB);
```

## Blinds transition

**Use for** image galleries and graphic, architectural brands. **Avoid for** text-heavy views.

```css
@property --blind { syntax: '<percentage>'; inherits: false; initial-value: 100%; }
.blinds {
  -webkit-mask: linear-gradient(90deg, #000 var(--blind), transparent 0) 0 0 / 12.5% 100%;
  mask: linear-gradient(90deg, #000 var(--blind), transparent 0) 0 0 / 12.5% 100%;
}
```
```js
viewB.classList.add('blinds');
swap(viewA, viewB, null, [{ '--blind': '0%' }, { '--blind': '100%' }], { duration: 700 })
  .then(() => viewB.classList.remove('blinds'));
```

## Pixelate

**Use for** changing between two images with a retro or technical look. **Avoid for** text.

```html
<canvas class="pixelate" width="640" height="360" role="img" aria-label="Product before and after"></canvas>
```
```css
.pixelate { width: 100%; height: auto; }
```
```js
const load = (src) => { const i = new Image(); i.src = src; return i.decode().then(() => i); };
async function pixelate(canvas, fromSrc, toSrc) {
  const [a, b] = await Promise.all([load(fromSrc), load(toSrc)]);
  const ctx = canvas.getContext('2d');
  const small = document.createElement('canvas');
  const { width: W, height: H } = canvas;
  await tween(900, (t) => {
    const size = Math.max(1, Math.round(Math.sin(t * Math.PI) * 40));
    small.width = Math.ceil(W / size);
    small.height = Math.ceil(H / size);
    small.getContext('2d').drawImage(t < .5 ? a : b, 0, 0, small.width, small.height);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(small, 0, 0, W, H);
  }, (t) => t);
}
pixelate(document.querySelector('.pixelate'), 'before.jpg', 'after.jpg');
```

Use images with the same proportions as the canvas. Update the label to match the final image.

## Shatter

**Use for** one dramatic image reveal. **Avoid for** interactive content or anything repeated.

```html
<div class="shatter"><img src="before.jpg" alt="" width="640" height="360"></div>
```
```css
.shatter { position: relative; display: inline-block; }
.shatter img { display: block; max-width: 100%; height: auto; }
.shatter .shard { position: absolute; inset: 0; }
```
```js
async function shatter(box) {
  const img = box.querySelector('img');
  if (reduceMotion()) { img.style.visibility = 'hidden'; return; }
  await img.decode();
  const cols = 6;
  const rows = 4;
  // One shared grid of jittered points, so the shards fit together exactly.
  const points = Array.from({ length: rows + 1 }, (_, y) => Array.from({ length: cols + 1 }, (_, x) => {
    const jx = x === 0 || x === cols ? 0 : (Math.random() - .5) * .6;
    const jy = y === 0 || y === rows ? 0 : (Math.random() - .5) * .6;
    return [((x + jx) / cols) * 100, ((y + jy) / rows) * 100];
  }));
  const shards = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const [a, b, c, d] = [points[y][x], points[y][x + 1], points[y + 1][x + 1], points[y + 1][x]];
    for (const tri of [[a, b, c], [a, c, d]]) {
      const s = img.cloneNode();
      s.alt = '';
      s.className = 'shard';
      s.style.clipPath = `polygon(${tri.map((p) => `${p[0]}% ${p[1]}%`).join(',')})`;
      const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
      const cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
      s.style.transformOrigin = `${cx}% ${cy}%`;
      box.append(s);
      shards.push([s, cx - 50, cy - 50]);
    }
  }
  img.style.visibility = 'hidden';
  await Promise.all(shards.map(([s, dx, dy]) => s.animate([
    { transform: 'none', opacity: 1 },
    { transform: `translate(${dx * 3}px, ${dy * 3 + 160}px) rotate(${(Math.random() - .5) * 220}deg)`, opacity: 0 },
  ], { duration: 800, easing: 'cubic-bezier(.3, 0, .8, .6)', fill: 'forwards' }).finished));
  shards.forEach(([s]) => s.remove());
}
shatter(document.querySelector('.shatter'));
```

Place the next image behind this one so the break reveals it. Clip the parent if shards could cause a scrollbar.

## Split screen

**Use for** before/after, two audiences or two products. **Avoid when** the sides are not equal in importance.

```html
<div class="split">
  <section><h2>Before</h2></section>
  <section><h2>After</h2></section>
</div>
```
```css
.split { display: grid; grid-template-columns: 1fr 1fr; overflow: clip; min-height: 320px; }
.split > :first-child { animation: split-up 700ms cubic-bezier(.22, 1, .36, 1) both; }
.split > :last-child { animation: split-down 700ms cubic-bezier(.22, 1, .36, 1) both; }
@keyframes split-up { from { transform: translateY(100%); } }
@keyframes split-down { from { transform: translateY(-100%); } }
@media (max-width: 640px) { .split { grid-template-columns: 1fr; } }
```

## Curved wipe transition

**Use for** page or section changes on expressive brand sites. **Avoid for** frequent navigation.

```js
swap(viewA, viewB, null, [
  { clipPath: 'ellipse(90% 0% at 50% 100%)' },
  { clipPath: 'ellipse(90% 125% at 50% 100%)' },
], { duration: 800, easing: 'cubic-bezier(.76, 0, .24, 1)' });
```

The next view rises from the bottom with a rounded edge. A smaller first number gives a rounder curve, but it needs a larger second number to reach the corners.
