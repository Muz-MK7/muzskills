# Hero styles

Add the base, then one style. The colours show the idea: replace them with the project's tokens, and check the contrast again.

```css base
.hero {
  --ground: #fff; --ink: #1c1917; --accent: #b91c1c; --on-accent: #fff;
  --pad: clamp(20px, 5vw, 72px);
  position: relative; isolation: isolate; overflow: clip; box-sizing: border-box;
  padding: clamp(48px, 9vw, 120px) var(--pad); background: var(--ground); color: var(--ink);
}
.hero *, .hero *::before, .hero *::after { box-sizing: border-box; min-width: 0; }
.hero h1 { margin: 0; font-size: clamp(2.25rem, 1.3rem + 4vw, 4.5rem); line-height: 1.05; text-wrap: balance; }
.hero p { margin: 20px 0 0; max-width: 46ch; font-size: 1.1875rem; line-height: 1.5; text-wrap: pretty; }
.hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 28px; margin-top: 32px; }
.hero-button {
  display: inline-block; padding: 15px 30px; border: 0; border-radius: 12px; background: var(--accent); color: var(--on-accent);
  font-family: inherit; font-size: 1.125rem; font-weight: 700; line-height: 26px; text-decoration: none; cursor: pointer;
}
.hero-link { padding-block: 10px; color: inherit; font-weight: 600; text-underline-offset: .3em; }
.hero :focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }
.hero img { display: block; max-width: 100%; height: auto; }
```

## Big type

The headline is the picture. It needs a display face with character and very few words.

```html
<section class="hero hero--type">
  <h1>We fix <br>old chairs</h1>
  <div class="hero-foot">
    <p>Caning, joints and upholstery, done by hand in Leeds.</p>
    <a class="hero-button" href="#quote">Send a photo for a price</a>
  </div>
</section>
```
```css
.hero--type { --ground: #f97316; --ink: #2a1005; --accent: #2a1005; display: flex; flex-direction: column; justify-content: space-between; gap: 40px; min-height: min(88vh, 860px); min-height: min(88svh, 860px); }
.hero--type h1 { font-size: clamp(3.25rem, 1rem + 12.5vw, 14rem); line-height: .88; letter-spacing: -.045em; text-wrap: initial; }
.hero--type .hero-foot { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 24px; }
.hero--type p { margin: 0; max-width: 30ch; }
```

Set the size by looking at the longest word at 320px. If it touches the edge, lower the first number in `clamp()`.

## Split

Words on the left, the real product on the right. The picture runs to the edge, so the two halves do not look like two boxes.

```html
<section class="hero hero--split">
  <div>
    <h1>Every booking on one calendar</h1>
    <p>For salons with two to ten chairs. Clients book online, and you see the whole day.</p>
    <div class="hero-actions"><a class="hero-button" href="#try">Try it with your own week</a><a class="hero-link" href="#price">See prices</a></div>
  </div>
  <img src="before.jpg" width="640" height="360" alt="Calendar with four stylists and their bookings">
</section>
```
```css
.hero--split { --ground: #dbeafe; --ink: #0c2340; --accent: #1d4ed8; display: grid; grid-template-columns: 5fr 7fr; gap: clamp(32px, 5vw, 80px); align-items: center; }
.hero--split img { width: calc(100% + var(--pad)); max-width: none; border-radius: 20px 0 0 20px; box-shadow: 0 2px 6px rgb(12 35 64 / .14), 0 24px 60px rgb(12 35 64 / .22); }
@media (max-width: 860px) { .hero--split { grid-template-columns: minmax(0, 1fr); } }
```

This image is usually the largest thing on the first screen: load it at once, with `fetchpriority="high"`, and never lazily.

## Poster scene

A flat colour, short text at the top and one drawing standing on the bottom edge.

```html
<section class="hero hero--poster">
  <h1>Fresh fish, off the boat at six</h1>
  <p>Caught last night, sold on the quay until it runs out.</p>
  <div class="hero-actions"><a class="hero-button" href="#today">See today’s catch</a></div>
  <svg class="hero-scene" viewBox="0 0 1200 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <circle cx="860" cy="170" r="120" fill="#fde68a" />
    <path d="M0 270q50-26 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0v90H0z" fill="#0e7490" />
    <g stroke="#082f49" stroke-width="8" stroke-linejoin="round" stroke-linecap="round">
      <path d="M560 96v130M566 104l120 96H566z" fill="#fff" /><path d="M430 226h330l-52 82H486z" fill="#dc2626" /><path d="M500 226v-46h52v46" fill="#fff" />
    </g>
    <path d="M0 312q50-26 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0v60H0z" fill="#155e75" />
  </svg>
</section>
```
```css
.hero--poster { --ground: #7dd3fc; --ink: #082f49; --accent: #b91c1c; --scene: clamp(190px, 30vw, 360px); padding-bottom: calc(var(--scene) + 32px); }
.hero--poster h1 { max-width: 14ch; }
.hero-scene { position: absolute; inset: auto 0 0; z-index: -1; width: 100%; height: var(--scene); }
```

Draw the real subject with bold shapes, one outline width and the palette's own colours. Keep the text clear of the drawing.

## Full photo

A real photo with short text on a calm part of it.

```html
<section class="hero hero--photo">
  <img src="before.jpg" width="640" height="360" alt="">
  <div>
    <h1>Six rooms by the water</h1>
    <p>Breakfast on the jetty from eight. No televisions.</p>
    <div class="hero-actions"><a class="hero-button" href="#dates">Check dates</a></div>
  </div>
</section>
```
```css
.hero--photo { --ground: #111; --ink: #fff; --accent: #fff; --on-accent: #1c1917; display: grid; align-items: end; min-height: min(86vh, 820px); min-height: min(86svh, 820px); }
.hero--photo > img { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; }
.hero--photo::after { /* keeps the text readable over any photo */
  content: ""; position: absolute; inset: 20% 0 0; z-index: -1;
  background: linear-gradient(to top, rgb(0 0 0 / .8), rgb(0 0 0 / .68) 30%, rgb(0 0 0 / .4) 60%, rgb(0 0 0 / .12) 84%, transparent);
}
```

Set `object-position` so the subject stays in view on phones. Give the photo an `alt` text if it shows something the words do not say.

## Working demo

The visitor uses the product before reading about it. It must answer at once, without an account.

```html
<section class="hero hero--demo">
  <div>
    <h1>What does your meeting cost?</h1>
    <p>Move the two sliders. The number is the whole pitch.</p>
  </div>
  <form class="demo">
    <label>People <output id="d-people-out">8</output><input id="d-people" type="range" min="2" max="30" value="8"></label>
    <label>Minutes <output id="d-mins-out">60</output><input id="d-mins" type="range" min="15" max="180" step="15" value="60"></label>
    <p class="demo-result"><strong id="d-cost">£240</strong> at £30 an hour each</p>
    <a class="hero-button" href="#plan">Plan a shorter one</a>
  </form>
</section>
```
```css
.hero--demo { --ground: #14532d; --ink: #f0fdf4; --accent: #14532d; --on-accent: #fff; display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 6vw, 96px); align-items: center; }
.demo { display: grid; gap: 24px; padding: clamp(20px, 3vw, 40px); border-radius: 24px; background: #fff; color: #14261b; }
.demo label { display: grid; grid-template-columns: 1fr auto; gap: 4px; font-weight: 600; }
.demo output, .demo strong { font-variant-numeric: tabular-nums; }
.demo input { grid-column: 1 / -1; width: 100%; height: 44px; margin: 0; accent-color: #15803d; }
.demo .demo-result { margin: 0; }
.demo-result strong { display: block; font-size: clamp(3rem, 8vw, 5.5rem); line-height: 1; }
.demo .hero-button { justify-self: start; }
.demo :focus-visible { outline-color: #14532d; }
@media (max-width: 860px) { .hero--demo { grid-template-columns: minmax(0, 1fr); } }
```
```js
{
  const get = (id) => document.getElementById(id);
  const update = () => {
    get('d-people-out').textContent = get('d-people').value;
    get('d-mins-out').textContent = get('d-mins').value;
    const cost = get('d-people').value * (get('d-mins').value / 60) * 30;
    get('d-cost').textContent = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(cost);
  };
  document.querySelector('.demo').addEventListener('input', update);
  document.querySelector('.demo').addEventListener('submit', (event) => event.preventDefault());
  update();
}
```

Start it with a useful example already filled in. State the assumption behind any number, as here with the hourly rate.

## Before and after

A slider between two real pictures of the same thing from the same spot.

```html
<section class="hero hero--compare">
  <h1>Your patio is under there somewhere</h1>
  <p>Pressure washing in one visit. We bring the water.</p>
  <div class="compare">
    <img src="before.jpg" width="640" height="360" alt="Patio before cleaning, dark with moss">
    <img class="compare-after" src="after.jpg" width="640" height="360" alt="The same patio after cleaning, pale stone">
    <input type="range" min="0" max="100" value="50" aria-label="Show more of the before or after picture">
  </div>
  <div class="hero-actions"><a class="hero-button" href="#visit">Book a visit</a></div>
</section>
```
```css
.hero--compare { --ground: #ecfccb; --ink: #1a2e05; --accent: #3f6212; }
.compare { --at: 50%; position: relative; margin-top: 32px; border-radius: 16px; overflow: clip; }
.compare img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
.compare-after { position: absolute; inset: 0; clip-path: inset(0 0 0 var(--at)); }
.compare::after { content: ""; position: absolute; inset-block: 0; left: var(--at); width: 4px; margin-left: -2px; background: #fff; box-shadow: 0 0 0 1px rgb(0 0 0 / .3); pointer-events: none; }
.compare input { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; margin: 0; appearance: none; -webkit-appearance: none; background: none; cursor: ew-resize; touch-action: pan-y; }
.compare input::-webkit-slider-thumb { -webkit-appearance: none; width: 48px; height: 48px; border: 4px solid #1a2e05; border-radius: 50%; background: #fff; }
.compare input::-moz-range-thumb { width: 40px; height: 40px; border: 4px solid #1a2e05; border-radius: 50%; background: #fff; }
.compare input:focus-visible { outline-offset: -6px; }
```
```js
document.querySelectorAll('.compare').forEach((box) => {
  const input = box.querySelector('input');
  const move = () => { // the handle stops half its width from each edge
    box.style.setProperty('--at', `calc(24px + (100% - 48px) * ${input.value / 100})`);
  };
  input.addEventListener('input', move);
  move();
});
```

It is a normal slider, so arrow keys work. Use a typical result, not the best one ever.

## Editorial

Set like the front page of a newspaper: one lead story, a picture and short columns.

```html
<section class="hero hero--editorial">
  <h1>The river is cleaner than it was in 1950. Here is who did it.</h1>
  <div class="hero-columns">
    <figure><img src="before.jpg" width="640" height="360" alt="Volunteers sorting nets on the bank"><figcaption>Volunteers at the March clean-up.</figcaption></figure>
    <div>
      <p>Every month, people from both banks spend a Saturday pulling out what should not be there.</p>
      <p>Boots, gloves and tea are provided. You need old clothes and three hours.</p>
      <a class="hero-button" href="#join">Join the next Saturday</a>
    </div>
  </div>
</section>
```
```css
.hero--editorial { --ground: #fff; --ink: #111; --accent: #be123c; border-top: 12px solid var(--ink); padding-top: clamp(28px, 4vw, 56px); }
.hero--editorial h1 { max-width: 20ch; font-size: clamp(2.25rem, 1rem + 5.4vw, 5.5rem); line-height: 1; letter-spacing: -.02em; }
.hero-columns { display: grid; grid-template-columns: 7fr 4fr; gap: clamp(24px, 4vw, 56px); margin-top: clamp(28px, 4vw, 56px); padding-top: 20px; border-top: 2px solid var(--ink); }
.hero-columns figure { margin: 0; }
.hero-columns img { width: 100%; }
.hero-columns figcaption { margin-top: 10px; font-size: .9375rem; }
.hero-columns p { margin: 0 0 16px; }
@media (max-width: 760px) { .hero-columns { grid-template-columns: minmax(0, 1fr); } }
```

The columns must say something. If there is only one sentence, use Split.

## Centre stage

One object in the middle of the screen, with true facts around it.

```html
<section class="hero hero--stage">
  <h1>A lamp that folds flat</h1>
  <div class="stage">
    <ul><li><b>1.2 kg</b> lighter than a laptop</li><li><b>9 hours</b> on one charge</li></ul>
    <svg viewBox="0 0 320 360" role="img" aria-label="A folding desk lamp" fill="none" stroke="#f5f3ff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round">
      <path d="M150 104l-70 60 66 150" /><path d="M86 326h130" stroke-width="22" /><path d="M132 60l92 40-22 54-92-40z" fill="#facc15" /><circle cx="80" cy="164" r="9" fill="#2e1065" />
    </svg>
    <ul><li><b>3 joints</b> that stay where you put them</li><li><b>£64</b> with free returns</li></ul>
  </div>
  <a class="hero-button" href="#buy">Order the lamp</a>
</section>
```
```css
.hero--stage { --ground: #2e1065; --ink: #f5f3ff; --accent: #facc15; --on-accent: #2e1065; text-align: center; }
.stage { display: grid; grid-template-columns: 1fr minmax(200px, 340px) 1fr; gap: clamp(20px, 4vw, 64px); align-items: center; max-width: 1080px; margin: 24px auto 32px; }
.stage svg { width: 100%; height: auto; }
.stage ul { display: grid; gap: clamp(24px, 5vw, 64px); margin: 0; padding: 0; list-style: none; text-align: start; }
.stage ul:first-child { text-align: end; }
.stage b { display: block; font-size: clamp(1.5rem, 1rem + 2vw, 2.5rem); line-height: 1.1; }
@media (max-width: 700px) {
  .stage { grid-template-columns: 1fr 1fr; }
  .stage svg { grid-column: 1 / -1; grid-row: 1; max-width: 220px; margin-inline: auto; }
  .stage ul, .stage ul:first-child { text-align: start; }
}
```

Use a cut-out photo of the real product if there is one. Every fact must be true and measurable.
