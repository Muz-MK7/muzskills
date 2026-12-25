# The 8 header styles

Each recipe adds to the base in [SKILL.md](../SKILL.md). Unless a recipe has its own HTML, keep the base HTML and put the class on `<header>`. Change the colours, names and links to suit the site.

## Classic bar

Logo, links and one button. A thin line separates it from the page.

```css
.header--classic { border-bottom: 1px solid var(--line); }
```

## Floating pill

A rounded bar with space around it. The background is mostly solid, so links stay readable over any content.

```css
.header--pill { top: 12px; margin: 12px 16px 0; background: none; pointer-events: none; }
.header--pill .header-bar {
  max-width: 860px; min-height: 56px; margin-inline: auto; padding: 6px 8px 6px 24px; pointer-events: auto;
  border: 1px solid var(--line); border-radius: 28px;
  background: rgb(255 255 255 / .92); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  box-shadow: 0 2px 4px rgb(24 24 27 / .05), 0 10px 28px rgb(24 24 27 / .1);
}
.header--pill .header-action, .header--pill .header-action:focus-visible, .header--pill.has-js .header-toggle { border-radius: 999px; }
@media (max-width: 760px) {
  .header--pill.has-js .header-nav { inset: calc(100% + 8px) 0 auto; padding: 12px 24px 20px; border: 1px solid var(--line); border-radius: 24px; }
}
```

## Clear to solid

The header sits over the hero with no background, then turns solid once the page scrolls.

```html hero
<section class="hero-under"><h1>Rooms by the water</h1></section>
```
```css
.header--clear { margin-bottom: calc(var(--bar) * -1); background: none; color: #fff; transition: background-color 200ms, color 200ms; }
.header--clear::before { /* keeps white text readable over a bright image */
  content: ""; position: absolute; inset: 0 0 -40px; z-index: -1; pointer-events: none;
  background: linear-gradient(rgb(0 0 0 / .72), rgb(0 0 0 / .5) 55%, rgb(0 0 0 / .15) 85%, transparent);
  transition: opacity 200ms;
}
.header--clear.is-solid, .header--clear.is-open { background: var(--paper); color: var(--ink); box-shadow: 0 1px 0 var(--line); }
.header--clear.is-solid::before, .header--clear.is-open::before { opacity: 0; }
.header--clear.is-open, .header--clear.is-open::before { transition: none; }
.header--clear:not(.is-solid, .is-open) { --action: #fff; --on-action: #18181b; --line: rgb(255 255 255 / .6); --ink: #fff; }
.hero-under { display: grid; place-items: center; min-height: 480px; padding-top: 64px; color: #fff; background: linear-gradient(#64748b, #0f766e); }
@media (prefers-reduced-motion: reduce) { .header--clear, .header--clear::before { transition: none; } }
```
```js
const clearHeader = document.querySelector('.header--clear');
const marker = document.createElement('div'); // the header turns solid when this leaves the screen
marker.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:24px;pointer-events:none';
marker.setAttribute('aria-hidden', 'true');
document.body.prepend(marker);
new IntersectionObserver(([entry]) => clearHeader.classList.toggle('is-solid', !entry.isIntersecting)).observe(marker);
```

On pages without a hero, add `is-solid` in the HTML and leave out the script. If the body is a grid or flex container, the marker's absolute position keeps it out of the layout.

## Smart hide

Slides away while reading down and comes back as soon as the user scrolls up.

```css
.header--smart { border-bottom: 1px solid var(--line); transition: transform 220ms cubic-bezier(.22, 1, .36, 1); }
.header--smart.is-hidden { transform: translateY(-100%); }
.header--smart:focus-within { transform: none; } /* never hide something that has focus */
@media (prefers-reduced-motion: reduce) { .header--smart, .header--smart.is-hidden { transform: none; transition: none; } }
```
```js
const smart = document.querySelector('.header--smart');
let lastY = scrollY;
addEventListener('scroll', () => {
  const y = Math.max(0, scrollY); // iPhones report negative values when the page bounces
  if (Math.abs(y - lastY) < 8) return; // ignore tiny movements
  const goingDown = y > lastY;
  smart.classList.toggle('is-hidden', goingDown && y > 160 && !smart.classList.contains('is-open'));
  lastY = y;
}, { passive: true });
```

Do not hide a header that contains a basket total, warning or progress the user needs to see.

## Mega menu

One button opens a wide panel of grouped links. On phones the same panel opens inside the menu.

```html replace
<header class="site-header header--mega">
  <div class="header-bar">
    <a class="header-logo" href="/">Example</a>
    <button class="header-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="header-nav" id="site-nav" aria-label="Main">
      <ul>
        <li>
          <button class="mega-button" type="button" aria-expanded="false" aria-controls="shop-panel">Shop</button>
          <div class="mega-panel" id="shop-panel">
            <div><h2>Kitchen</h2><ul><li><a href="/pans">Pans</a></li><li><a href="/knives">Knives</a></li><li><a href="/boards">Boards</a></li></ul></div>
            <div><h2>Table</h2><ul><li><a href="/plates">Plates</a></li><li><a href="/glasses">Glasses</a></li><li><a href="/linen">Linen</a></li></ul></div>
            <div><h2>Gifts</h2><ul><li><a href="/sets">Sets</a></li><li><a href="/cards">Gift cards</a></li></ul></div>
            <p><a href="/shop">See everything in the shop</a></p>
          </div>
        </li>
        <li><a href="/recipes">Recipes</a></li>
        <li><a href="/stores">Stores</a></li>
      </ul>
      <a class="header-action" href="/basket">Basket</a>
    </nav>
  </div>
</header>
```
```css
.header--mega { border-bottom: 1px solid var(--line); }
.mega-button { padding: 10px 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
.mega-button::after { content: ""; display: inline-block; width: 6px; height: 6px; margin: 0 2px 3px 8px; border: solid; border-width: 0 2px 2px 0; transform: rotate(45deg); }
.mega-button[aria-expanded="true"]::after { margin-bottom: -1px; transform: rotate(225deg); }
.mega-panel {
  display: none; position: absolute; inset: 100% 0 auto; padding: 28px clamp(16px, 4vw, 48px);
  max-height: calc(100vh - var(--bar)); overflow-y: auto;
  background: var(--paper); border-block: 1px solid var(--line); box-shadow: 0 18px 30px rgb(24 24 27 / .08);
}
.mega-button[aria-expanded="true"] + .mega-panel { display: grid; grid-template-columns: repeat(3, minmax(0, 200px)); gap: 16px 32px; }
.mega-panel h2 { margin: 0 0 6px; font-size: 0.875rem; font-weight: 600; }
.site-header .mega-panel ul { display: grid; gap: 0; }
.site-header .mega-panel a { padding-block: 7px; }
.mega-panel p { grid-column: 1 / -1; margin: 0; font-weight: 600; }
@media (max-width: 760px) {
  .mega-button { width: 100%; padding-block: 13px; text-align: start; }
  .mega-panel { position: static; max-height: none; padding: 4px 0 16px 16px; border: 0; box-shadow: none; }
  .mega-button[aria-expanded="true"] + .mega-panel { grid-template-columns: 1fr 1fr; }
}
@media (scripting: none) { /* without JavaScript, show the links in the page */
  .site-header.header--mega { position: static; }
  .mega-button { display: none; }
  .mega-panel { display: grid; position: static; max-height: none; padding: 8px 0; border: 0; box-shadow: none; }
}
```
```js
document.querySelectorAll('.header--mega').forEach((header) => {
  const buttons = [...header.querySelectorAll('.mega-button')];
  const close = () => buttons.forEach((b) => b.setAttribute('aria-expanded', 'false'));
  buttons.forEach((button) => button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    close(); // one panel at a time
    button.setAttribute('aria-expanded', String(open));
  }));
  header.addEventListener('keydown', (event) => {
    const open = buttons.find((b) => b.getAttribute('aria-expanded') === 'true');
    if (event.key !== 'Escape' || !open) return;
    event.stopImmediatePropagation(); // on phones, the first Escape closes only the panel
    close();
    open.focus();
  }, true);
  header.addEventListener('click', (event) => { if (event.target.closest('.mega-panel a')) close(); });
  header.addEventListener('focusout', (event) => {
    const item = event.target.closest('li:has(> .mega-button)');
    if (item && event.relatedTarget && !item.contains(event.relatedTarget)) close();
  });
  document.addEventListener('pointerdown', (event) => { if (!header.contains(event.target)) close(); });
});
```

Always include a link to the full section, for people who do not want to choose a group.

## Centred logo

The logo sits between two short groups of links. It needs no menu button: on phones the links move below the logo.

```html replace
<header class="site-header header--centred">
  <nav class="centred-bar" aria-label="Main">
    <ul><li><a href="/menu" aria-current="page">Menu</a></li><li><a href="/wine">Wine</a></li></ul>
    <a class="header-logo" href="/">Example</a>
    <ul><li><a href="/visit">Visit</a></li><li><a href="/book">Book a table</a></li></ul>
  </nav>
</header>
```
```css
.header--centred { border-bottom: 1px solid var(--line); }
.centred-bar { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 0 40px; min-height: 76px; padding-inline: clamp(16px, 4vw, 48px); }
.centred-bar ul { display: flex; gap: 28px; margin: 0; padding: 0; list-style: none; }
.centred-bar ul:first-child { justify-content: flex-end; }
.centred-bar .header-logo { font-size: 1.5rem; letter-spacing: 0.02em; }
@media (max-width: 760px) {
  .header--centred { position: static; }
  .centred-bar { display: flex; flex-wrap: wrap; justify-content: center; gap: 0 22px; padding-block: 8px; }
  .centred-bar ul { gap: 22px; }
  .centred-bar .header-logo { order: -1; flex: 0 0 100%; text-align: center; }
}
```

Keep the two sides similar in length. The logo comes first on phones but second in the code, so check that the Tab order still feels natural.

## Full-screen menu

One button opens a page of large links. The native `<dialog>` element handles focus and the Escape key.

```html replace
<header class="site-header header--full">
  <div class="header-bar">
    <a class="header-logo" href="/">Example</a>
    <button class="full-open" type="button" aria-haspopup="dialog">Menu</button>
  </div>
  <dialog class="full-menu" aria-label="Menu">
    <div class="header-bar">
      <span class="header-logo" aria-hidden="true">Example</span>
      <button class="full-close" type="button">Close</button>
    </div>
    <nav aria-label="Main">
      <ul>
        <li><a href="/work" aria-current="page">Work</a></li>
        <li><a href="/studio">Studio</a></li>
        <li><a href="/journal">Journal</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  </dialog>
</header>
```
```css
.header--full .header-bar { justify-content: space-between; }
.full-open, .full-close { min-height: 44px; padding: 8px 18px; border: 1px solid currentColor; border-radius: 999px; background: none; color: inherit; font: inherit; cursor: pointer; }
.full-menu { width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow-y: auto; background: #1e1b4b; color: #f5f3ff; }
.full-menu ul { margin: 0; padding: 4vh clamp(16px, 4vw, 48px) 48px; list-style: none; }
.site-header .full-menu li a { padding-block: 0.1em; font-size: clamp(2.5rem, 11vmin, 6.5rem); font-weight: 700; line-height: 1.15; letter-spacing: -0.02em; }
.site-header .full-menu [aria-current="page"] { text-decoration-thickness: 0.06em; text-underline-offset: 0.12em; }
html:has(.full-menu[open]) { overflow: hidden; }
@media (prefers-reduced-motion: no-preference) {
  .full-menu[open] { animation: full-in 260ms cubic-bezier(.22, 1, .36, 1); }
  .full-menu[open] li { animation: full-link 420ms cubic-bezier(.22, 1, .36, 1) both; }
  .full-menu li:nth-child(2) { animation-delay: 40ms; }
  .full-menu li:nth-child(3) { animation-delay: 80ms; }
  .full-menu li:nth-child(4) { animation-delay: 120ms; }
}
@keyframes full-in { from { opacity: 0; } }
@keyframes full-link { from { opacity: 0; transform: translateY(24px); } }
```
```js
const fullMenu = document.querySelector('.full-menu');
document.querySelector('.full-open').addEventListener('click', () => fullMenu.showModal());
fullMenu.querySelector('.full-close').addEventListener('click', () => fullMenu.close());
fullMenu.addEventListener('click', (event) => { if (event.target.closest('a')) fullMenu.close(); });
```

Hidden links get fewer clicks, so on wide screens consider showing the two most important ones next to the button. Repeat the links in the footer for people without JavaScript.

## Bottom tab bar

Three to five main places, within reach of a thumb. On wide screens it becomes a normal bar at the top.

```html replace
<header class="site-header header--tabs">
  <nav class="tabs" aria-label="Main">
    <a href="/home" aria-current="page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" /></svg><span>Home</span></a>
    <a href="/search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg><span>Search</span></a>
    <a href="/orders"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6zM9 8a3 3 0 016 0" /></svg><span>Orders</span></a>
    <a href="/account"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6" /></svg><span>Account</span></a>
  </nav>
</header>
```
```css
.header--tabs { border-bottom: 1px solid var(--line); }
.tabs { display: flex; justify-content: center; gap: 8px; min-height: 60px; }
.header--tabs .tabs a { display: flex; align-items: center; gap: 8px; padding: 8px 16px; font-size: 0.9375rem; color: #52525b; }
.header--tabs .tabs svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; }
.header--tabs .tabs a[aria-current="page"] { color: var(--action); text-decoration: none; font-weight: 600; }
.header--tabs .tabs a[aria-current="page"] svg { fill: rgb(67 56 202 / .16); stroke-width: 2.2; }
.header--tabs .tabs a:focus-visible { outline-offset: -4px; border-radius: 12px; }
@media (max-width: 760px) {
  .header--tabs { position: fixed; inset: auto 0 0; border-top: 1px solid var(--line); border-bottom: 0; padding-bottom: env(safe-area-inset-bottom); }
  .tabs { gap: 0; }
  .header--tabs .tabs a { flex: 1; flex-direction: column; justify-content: center; gap: 2px; padding: 6px 2px; font-size: 0.75rem; }
  body:has(.header--tabs) { padding-bottom: calc(61px + env(safe-area-inset-bottom)); } /* nothing hides behind the bar */
}
```

Always show labels under the icons. Do not put actions such as "Delete" in the bar. `env()` needs `viewport-fit=cover` in the viewport meta tag. Hide the bar while the on-screen keyboard is open if it covers a form.
