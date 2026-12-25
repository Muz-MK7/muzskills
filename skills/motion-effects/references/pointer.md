# Pointer effects

Helpers such as `finePointer` and `reduceMotion` come from [setup.md](setup.md).

These are extras for people using a mouse. Everything must also work by touch and keyboard, so never put information or actions behind hover alone.

## Holographic card

**Use for** membership cards, tickets, collectables and one premium plan. **Avoid for** a grid of ordinary cards.

```html
<article class="holo">
  <div class="holo-inner"><h3>Founders pass</h3><p>Member 0042</p></div>
</article>
```
```css
.holo { --x: 50%; --y: 50%; --rx: 0deg; --ry: 0deg; width: 260px; perspective: 900px; }
.holo-inner {
  position: relative; aspect-ratio: 5 / 7; padding: 24px; border-radius: 18px; overflow: clip;
  color: #fff; background: linear-gradient(160deg, #312e81, #111827);
  transform: rotateX(var(--rx)) rotateY(var(--ry)); transition: transform 400ms ease-out;
}
.holo.is-active .holo-inner { transition-duration: 80ms; }
.holo-inner > * { position: relative; z-index: 1; } /* text stays above the shine */
.holo-inner::after {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  opacity: .3; mix-blend-mode: color-dodge; transition: opacity 300ms;
  background:
    radial-gradient(circle at var(--x) var(--y), rgb(255 255 255 / .55), transparent 50%),
    repeating-linear-gradient(115deg, #ff6b9a 0, #ffd166 45px, #6ee7b7 90px, #60a5fa 135px, #c084fc 180px, #ff6b9a 225px);
  background-size: 100% 100%, 220% 220%;
  background-position: 0 0, var(--x) var(--y);
  -webkit-mask: linear-gradient(rgb(0 0 0 / .3) 25%, #000 60%);
  mask: linear-gradient(rgb(0 0 0 / .3) 25%, #000 60%); /* calmer behind the text */
}
.holo.is-active .holo-inner::after { opacity: .6; }
```
```js
const holo = document.querySelector('.holo');
if (finePointer() && !reduceMotion()) {
  holo.addEventListener('pointermove', (event) => {
    const box = holo.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    holo.classList.add('is-active');
    holo.style.setProperty('--x', `${x * 100}%`);
    holo.style.setProperty('--y', `${y * 100}%`);
    holo.style.setProperty('--ry', `${(x - .5) * 18}deg`);
    holo.style.setProperty('--rx', `${(.5 - y) * 18}deg`);
  });
  holo.addEventListener('pointerleave', () => {
    holo.classList.remove('is-active');
    ['--x', '--y', '--rx', '--ry'].forEach((name) => holo.style.removeProperty(name));
  });
}
```

## Image trail

**Use for** portfolio, fashion and agency heroes. **Avoid for** pages where people need to read or click quickly.

```html
<section class="trail">
  <h2>Selected work</h2>
  <div class="trail-pool" aria-hidden="true">
    <img src="work-1.jpg" alt=""><img src="work-2.jpg" alt=""><img src="work-3.jpg" alt=""><img src="work-4.jpg" alt="">
  </div>
</section>
```
```css
.trail { position: relative; overflow: clip; min-height: 380px; display: grid; place-items: center; }
.trail h2 { position: relative; z-index: 1; }
.trail-pool { position: absolute; inset: 0; z-index: 0; pointer-events: none; } /* z-index keeps images under the heading */
.trail-pool img { position: absolute; left: 0; top: 0; width: 150px; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 8px; opacity: 0; }
```
```js
const trail = document.querySelector('.trail');
const pool = [...trail.querySelectorAll('.trail-pool img')];
let next = 0;
let lastPoint = null;
if (finePointer() && !reduceMotion()) {
  trail.addEventListener('pointermove', (event) => {
    const box = trail.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    if (lastPoint && Math.hypot(x - lastPoint[0], y - lastPoint[1]) < 90) return; // spacing between images
    lastPoint = [x, y];
    const img = pool[next % pool.length];
    img.style.zIndex = next++;
    const at = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    img.getAnimations().forEach((a) => a.cancel());
    img.animate([
      { transform: `${at} scale(.7)`, opacity: 0 },
      { transform: `${at} scale(1)`, opacity: 1, offset: .25 },
      { transform: `${at} scale(1)`, opacity: 1, offset: .65 },
      { transform: `${at} scale(.9)`, opacity: 0 },
    ], { duration: 900, easing: 'ease-out' });
  });
}
```

Use 4–8 small, compressed images. Touch users see the heading, so show the same work elsewhere on the page.

## Text roll on hover

**Use for** navigation links and short buttons. **Avoid for** text that wraps.

```html
<a class="text-roll" href="#work"><span data-text="Our work">Our work</span></a>
```
```css
.text-roll { display: inline-block; overflow: clip; line-height: 1.3; text-decoration: none; }
.text-roll span { display: block; position: relative; white-space: nowrap; transition: transform 300ms cubic-bezier(.65, 0, .35, 1); }
.text-roll span::after { content: attr(data-text) / ""; position: absolute; left: 0; top: 100%; }
@media (hover: hover) and (pointer: fine) { .text-roll:hover span { transform: translateY(-100%); } }
.text-roll:focus-visible span { transform: translateY(-100%); }
```

## Magnetic button

**Use for** one main button in a hero. **Avoid for** forms, toolbars and buttons close together.

```html
<div class="magnet"><button type="button">Start a project</button></div>
```
```css
.magnet { display: inline-block; padding: 28px; } /* the pull area, which stays still */
.magnet button { transition: transform 350ms cubic-bezier(.22, 1, .36, 1); }
```
```js
document.querySelectorAll('.magnet').forEach((area) => {
  if (!finePointer() || reduceMotion()) return;
  const button = area.firstElementChild;
  area.addEventListener('pointermove', (event) => {
    const box = area.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - .5;
    const y = (event.clientY - box.top) / box.height - .5;
    button.style.transform = `translate(${x * 20}px, ${y * 16}px)`; // at most 10px and 8px
  });
  area.addEventListener('pointerleave', () => { button.style.transform = ''; });
});
```

Keep the movement small, so the button never escapes the pointer.

## Dock magnification

**Use for** a small set of app icons or tools. **Avoid for** main navigation with many items.

```html
<nav class="dock" aria-label="Tools">
  <a href="#notes" aria-label="Notes">N</a><a href="#mail" aria-label="Mail">M</a><a href="#photos" aria-label="Photos">P</a>
  <a href="#music" aria-label="Music">M</a><a href="#files" aria-label="Files">F</a>
</nav>
```
```css
.dock { display: inline-flex; align-items: flex-end; gap: 8px; height: 64px; margin-top: 40px; padding: 8px; border-radius: 18px; background: #e4e4e7; }
.dock a {
  --size: 48px; display: grid; place-items: center; width: var(--size); height: var(--size);
  border-radius: 12px; background: #4338ca; color: #fff; text-decoration: none;
  transition: width 120ms ease-out, height 120ms ease-out;
}
.dock a:focus-visible { outline: 3px solid #111; outline-offset: 2px; }
```
```js
const dock = document.querySelector('.dock');
const icons = [...dock.children];
if (finePointer() && !reduceMotion()) {
  let centres = [];
  dock.addEventListener('pointerenter', () => {
    centres = icons.map((icon) => { const b = icon.getBoundingClientRect(); return b.left + b.width / 2; });
  });
  dock.addEventListener('pointermove', (event) => icons.forEach((icon, i) => {
    const near = Math.max(0, 1 - Math.abs(event.clientX - centres[i]) / 130);
    icon.style.setProperty('--size', `${48 + 30 * Math.sin((near * Math.PI) / 2) ** 2}px`);
  }));
  dock.addEventListener('pointerleave', () => icons.forEach((icon) => icon.style.removeProperty('--size')));
}
```

Changing width is acceptable here because only a few small items move. Leave room above the dock for the larger icons.

## Hover image reveal

**Use for** text lists of projects, places or articles. **Avoid when** the image is needed to choose, because touch users will not see it.

```html
<ul class="reveal-list">
  <li><a href="#oslo" data-image="work-1.jpg">Oslo library</a></li>
  <li><a href="#porto" data-image="work-2.jpg">Porto market</a></li>
</ul>
```
```css
.reveal-list { padding: 0; list-style: none; font-size: 2rem; }
.reveal-list a { display: block; padding-block: 10px; }
.reveal-image {
  position: fixed; left: 0; top: 0; z-index: 10; width: 240px; aspect-ratio: 4 / 3; object-fit: cover;
  border-radius: 8px; pointer-events: none; opacity: 0; transition: opacity 200ms;
}
.reveal-image.is-on { opacity: 1; }
```
```js
const list = document.querySelector('.reveal-list');
const preview = Object.assign(new Image(), { alt: '', className: 'reveal-image' });
document.body.append(preview);
const show = (link, x, y) => {
  if (preview.getAttribute('src') !== link.dataset.image) preview.src = link.dataset.image;
  preview.style.transform = `translate(${Math.min(x + 24, innerWidth - 260)}px, ${Math.max(10, Math.min(y - 90, innerHeight - 190))}px)`;
  preview.classList.add('is-on');
};
const hide = () => preview.classList.remove('is-on');
if (finePointer()) {
  list.addEventListener('pointerover', () => list.querySelectorAll('a').forEach((a) => { new Image().src = a.dataset.image; }), { once: true });
  list.addEventListener('pointermove', (event) => {
    const link = event.target.closest('a');
    if (link) show(link, event.clientX, event.clientY); else hide();
  });
  list.addEventListener('pointerleave', hide);
  list.addEventListener('focusin', (event) => {
    if (!event.target.matches(':focus-visible')) return;
    const box = event.target.getBoundingClientRect();
    show(event.target, box.left + box.width / 2, box.top + 60);
  });
  list.addEventListener('focusout', hide);
}
```

On touch screens, show a small image beside each link instead.
