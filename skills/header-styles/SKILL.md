---
name: header-styles
description: Designs, builds and fixes website headers and navigation bars in 8 styles with working HTML, CSS and JavaScript recipes, covering classic bar, floating pill, clear to solid, smart hide, mega menu, centred logo, full-screen menu and bottom tab bar. Use when the user wants a new or better header, navbar, nav bar, navigation, hamburger or mobile menu, sticky header or dropdown menu, says their navigation looks generic or does not work on phones, or names one of these styles.
---

# Header Styles

A header has three jobs: say whose site this is, show where people can go, and offer the main action. It appears on every page, so it should be quick to understand and stay out of the way.

## Workflow

1. **Collect the real links.** List the site's existing pages and the one main action. Do not invent pages. Note which page is current and whether users sign in.
2. **Cut and group.** Aim for 3–6 top-level links with short, plain names. Move the rest into a menu, or into the footer with `footer-styles`.
3. **Choose one style** from the table. If the user has not chosen, recommend one and say why in one sentence.
4. **Build the base** below in the project's framework, with its tokens and router links. If the project already has an accessible menu or dialog component, use that instead of the sample JavaScript.
5. **Add the style** from [references/styles.md](references/styles.md).
6. **Verify** with the checklist, then report.

## Choose a style

| Style | Look | Suits | Avoid for |
| --- | --- | --- | --- |
| **Classic bar** | Logo, links and one button in a row | Almost any site | Sites that need a strong personality |
| **Floating pill** | A rounded bar that hovers above the page | Start-ups, portfolios, product pages | More than about 5 links |
| **Clear to solid** | See-through over the hero, solid after scrolling | Photo or video heroes | Pages with no hero, or pale, busy images |
| **Smart hide** | Hides when scrolling down, returns when scrolling up | Articles, documentation, mobile reading | Short pages, and apps with constant navigation |
| **Mega menu** | A wide panel with grouped links | Shops, large product ranges | Sites with fewer than about 12 pages |
| **Centred logo** | Links on both sides of the logo | Restaurants, fashion, hotels | Long link names, or many links |
| **Full-screen menu** | One button opens large links | Portfolios, agencies, campaigns | Shops and tools, because the links are hidden |
| **Bottom tab bar** | Icons and labels within thumb reach | Web apps used on phones | Marketing sites |

Classic bar is the safest choice. Smart hide can be combined with classic bar, centred logo or mega menu. Do not combine other styles.

## Base

```html base
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="header-bar">
    <a class="header-logo" href="/">Example</a>
    <button class="header-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="header-nav" id="site-nav" aria-label="Main">
      <ul>
        <li><a href="/work" aria-current="page">Work</a></li>
        <li><a href="/services">Services</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/journal">Journal</a></li>
      </ul>
      <a class="header-action" href="/start">Start a project</a>
    </nav>
  </div>
</header>
```
```css base
.skip-link { position: fixed; left: 12px; top: 12px; z-index: 100; padding: 12px 18px; border-radius: 8px; background: #18181b; color: #fff; transform: translateY(-200%); }
.skip-link:focus { transform: none; }

.site-header {
  --bar: 64px; --paper: #fff; --ink: #18181b; --line: rgb(24 24 27 / .14); --action: #4338ca; --on-action: #fff;
  position: sticky; top: 0; z-index: 50; background: var(--paper); color: var(--ink);
}
.header-bar { position: relative; display: flex; align-items: center; gap: 12px 28px; min-height: var(--bar); padding-inline: clamp(16px, 4vw, 48px); }
.header-logo { font-size: 1.125rem; font-weight: 700; }
.header-nav { flex: 1; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 28px; }
.header-nav ul { display: flex; flex-wrap: wrap; gap: 4px 24px; margin: 0; padding: 0; list-style: none; }
.site-header a { display: inline-block; padding-block: 10px; color: inherit; text-decoration: none; }
.site-header .header-nav a:hover { text-decoration: underline; text-underline-offset: 0.3em; }
.site-header [aria-current="page"] { font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.45em; }
.site-header .header-action { padding: 10px 20px; border-radius: 10px; background: var(--action); color: var(--on-action); font-weight: 600; white-space: nowrap; }
.site-header :focus-visible { outline: 2px solid currentColor; outline-offset: 3px; border-radius: 4px; }
.site-header .header-action:focus-visible { outline-color: var(--ink); border-radius: 10px; }
.header-toggle { display: none; }

@media (max-width: 760px) {
  .site-header.has-js .header-toggle {
    display: block; min-height: 44px; margin-inline-start: auto; padding: 8px 16px;
    border: 1px solid var(--line); border-radius: 10px; background: none; color: inherit; font: inherit;
  }
  .site-header.has-js .header-nav {
    display: none; position: absolute; inset: 100% 0 auto; padding: 12px clamp(16px, 4vw, 48px) 24px;
    max-height: calc(100vh - var(--bar)); max-height: calc(100dvh - var(--bar)); overflow-y: auto;
    background: var(--paper); border-bottom: 1px solid var(--line);
  }
  .site-header.has-js.is-open .header-nav { display: grid; justify-content: stretch; gap: 16px; }
  .site-header.has-js .header-nav ul { display: grid; gap: 0; }
  .site-header.has-js .header-nav li a { display: block; padding-block: 13px; }
  .site-header .header-action { text-align: center; }
}
```
```js base
// Opens and closes the small-screen menu. Without JavaScript the links simply stay visible.
function headerMenu(header) {
  const toggle = header.querySelector('.header-toggle');
  const nav = header.querySelector('.header-nav');
  const wide = matchMedia('(min-width: 761px)');
  const set = (open) => {
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  const isOpen = () => header.classList.contains('is-open');
  header.classList.add('has-js');
  toggle.addEventListener('click', () => set(!isOpen()));
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) set(false); });
  header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) { set(false); toggle.focus(); }
  });
  header.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) set(false);
  });
  document.addEventListener('pointerdown', (event) => { if (isOpen() && !header.contains(event.target)) set(false); });
  wide.addEventListener('change', () => set(false));
}
document.querySelectorAll('.site-header').forEach((header) => { if (header.querySelector('.header-toggle')) headerMenu(header); });
```

The page's main content needs `id="main"` and `tabindex="-1"`. Run the script straight after the header, or add the `has-js` class when the server renders the page, so the phone menu does not flash open while loading. In a framework, remove the document listener when the component is removed.

## Rules

- **Use words.** Label the menu button "Menu". An icon alone is easy to miss, and if you use one it still needs an accessible name.
- **Show the current page** with `aria-current="page"` and something other than colour alone.
- **Open on click, not hover.** Hover menus fail on touch screens and close by accident.
- **Links go places, buttons do things.** Use `<a>` for pages and `<button>` for opening menus.
- **Do not use `role="menu"`.** It is meant for app-style menus and makes ordinary site links harder to use.
- **Keep it slim.** Aim for 56–72px tall, and less than about 15% of the height of a phone held sideways.
- **One main action.** Extra buttons compete with it.
- **Do not cover content.** Set the header height for in-page links with `scroll-margin-top`; see `frontend-details`.
- **Keep the logo a link** to the home page, with the brand name as its text or `alt`.

## Final check

- [ ] Every link goes to a real page, and the current page is marked.
- [ ] Tab reaches everything in a sensible order, the skip link works, and Escape closes the menu and returns focus to its button.
- [ ] It works at 320px, 375px, 768px and 1440px, and at 200% zoom, with no sideways scrolling.
- [ ] The longest real link names and any translations fit.
- [ ] An open menu can scroll on a phone held sideways.
- [ ] Text is readable over every part of the page the header passes.
- [ ] Links are still reachable with JavaScript turned off.
- [ ] Movement stops when reduced motion is on.

## Report format

- **Style:** the one used and why, with files changed.
- **Links:** what is in the header, what moved elsewhere, and anything the user must supply.
- **Verification:** sizes, keyboard and contrast checked. Say plainly what was not checked.
