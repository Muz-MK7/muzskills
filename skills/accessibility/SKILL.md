---
name: accessibility
description: Tests and fixes a website or app so people can use it with a keyboard, screen reader, zoom, voice or touch, following WCAG 2.2 AA with 14 checks and working code for tabs, dialogs, status messages, reordering and more. Use when the user mentions accessibility, a11y, WCAG, ADA, the European Accessibility Act, screen readers, keyboard navigation, alt text, focus or ARIA, or wants a site that works for everyone. For legal risk use security-audit.
---

# Accessibility

Make sure people can use the product, then make sure it passes the standard. Aim for WCAG 2.2 level AA.

## Workflow

1. **Pick the tasks that matter,** such as finding a price, booking or signing up.
2. **Do them without a mouse,** then with a screen reader, then at 400% zoom. Write down where you get stuck.
3. **Run an automatic check** on each type of page. It finds missing names and poor contrast, but only part of all problems.
4. **Go through the 14 checks** below.
5. **Fix shared components first.** Prefer real HTML elements to ARIA.
6. **Do the tasks again,** then report.

```bash
npx @axe-core/cli http://localhost:3000
```

If its browser does not start, use the axe browser extension, or the accessibility part of Lighthouse.

## Rules

- **Use the real element.** `<button>`, `<a href>`, `<label>`, `<dialog>`, `<details>` and `<select>` bring the keyboard, focus and names with them. Rebuilt ones usually forget something.
- **No ARIA is better than wrong ARIA.** A role is a promise that the keyboard works as expected.
- **Do not add an accessibility overlay widget.** It does not repair the page, and it can get in the way of people's own tools.
- **Never claim that a site is fully accessible or legally compliant** because of this check.

## The 14 checks

### Structure

**1. Page language, title and landmarks.** Set `lang`. Give every page its own `<title>`. Use one `<main>`, plus `<header>`, `<nav>` and `<footer>`. If there are two navs, name them with `aria-label`.

**2. Headings.** One `<h1>`, then levels in order. Choose the level for the structure and style it with CSS. Reading only the headings should give the outline.

**3. A way past the menu.** The first thing Tab reaches is a skip link.

```html
<a class="skip" href="#main">Skip to content</a>
<main id="main" tabindex="-1">…</main>
```
```css
.skip { position: absolute; left: 16px; top: 8px; z-index: 100; padding: 12px 20px; background: #111; color: #fff; transform: translateY(-200%); }
.skip:focus { transform: none; }
main:focus { outline: none; }
```

**4. Order.** Tab and screen readers follow the HTML, not the CSS. Do not change the order with `order`, `row-reverse` or a `tabindex` above 0.

### Names and pictures

**5. Every control has a name.** The name says what it does, and includes any words shown on it. Icon buttons need `aria-label`, and the icon needs `aria-hidden="true"`. Ten links called "Read more" need different names.

**6. Alt text.** Ask what the picture tells people here.

| Picture | `alt` |
| --- | --- |
| Shows something the text does not say | Say that, in one sentence |
| Is the only content of a link or button | Say where it goes or what it does |
| Contains text | The same text |
| Decoration, or already described beside it | `alt=""` |
| Chart | The main finding, with the numbers in a table or text nearby |

### Keyboard and focus

**7. Everything works from the keyboard.** Tab reaches it, Enter or Space uses it, Escape closes it, and focus never gets stuck.

**8. Focus can be seen.** Give it a clear outline with 3:1 contrast on every background. Sticky headers, cookie banners and chat buttons must not cover the focused item: set `scroll-padding` on `html` to their height.

```css
:focus-visible { outline: 3px solid var(--focus, #1d4ed8); outline-offset: 3px; }
html { scroll-padding-block: 88px 24px; }
```

**9. Focus goes to the right place.** Into a dialog when it opens, and back to its button when it closes. To the new heading after a page change without a reload. To the first error after a failed form. After deleting an item, to the next one.

```html
<button type="button" data-open="sizes">Size guide</button>
<dialog id="sizes" aria-labelledby="sizes-title">
  <h2 id="sizes-title">Size guide</h2>
  <p>Measure your foot in the evening, standing up.</p>
  <form method="dialog"><button>Close</button></form>
</dialog>
```
```js
document.querySelectorAll('[data-open]').forEach((button) => {
  button.addEventListener('click', () => document.getElementById(button.dataset.open).showModal());
});
```

`showModal()` moves focus in, makes the page behind unavailable, closes on Escape and returns focus. A `<div>` does none of that.

### Seeing and reading

**10. Contrast and colour.** Text needs 4.5:1. Large text, icons, input borders and focus outlines need 3:1. Never use colour alone for errors, links inside text, required fields or chart lines.

**11. Zoom and spacing.** At 400% zoom on a 1280px wide window, which is like a 320px phone, everything fits without sideways scrolling and nothing is cut off. Do not block zoom with `maximum-scale` or `user-scalable=no`. Avoid fixed heights on boxes with text.

**12. Movement and media.** Respect reduced motion. Give anything that moves by itself for more than five seconds a pause button. Nothing flashes more than three times a second. Videos need captions, and important pictures in them need a description. Never play sound by itself.

### Doing things

**13. Touch and pointer.** Targets are at least 24×24px, or have that much space around them, and 44×44px is better. Anything done by dragging also needs a tap or click way:

```html
<ul class="order">
  <li><span>Starter</span> <button type="button" data-move="-1" aria-label="Move Starter up">↑</button> <button type="button" data-move="1" aria-label="Move Starter down">↓</button></li>
  <li><span>Main</span> <button type="button" data-move="-1" aria-label="Move Main up">↑</button> <button type="button" data-move="1" aria-label="Move Main down">↓</button></li>
  <li><span>Dessert</span> <button type="button" data-move="-1" aria-label="Move Dessert up">↑</button> <button type="button" data-move="1" aria-label="Move Dessert down">↓</button></li>
</ul>
<p class="order-status" role="status"></p>
```
```css
.order { padding: 0; list-style: none; }
.order li { display: flex; align-items: center; gap: 8px; padding-block: 6px; }
.order li span { flex: 1; }
.order button { width: 44px; height: 44px; }
```
```js
document.querySelector('.order').addEventListener('click', (event) => {
  const button = event.target.closest('[data-move]');
  if (!button) return;
  const item = button.closest('li');
  const list = item.parentElement;
  const other = button.dataset.move === '1' ? item.nextElementSibling : item.previousElementSibling;
  const name = item.querySelector('span').textContent;
  if (other) {
    if (button.dataset.move === '1') other.after(item); else other.before(item);
    button.focus(); // moving an element can drop its focus
  }
  const place = [...list.children].indexOf(item) + 1;
  document.querySelector('.order-status').textContent = `${name} is now ${place} of ${list.children.length}`;
});
```

**14. Forms and messages.** Labels are visible and connected with `for`. Use `autocomplete` for personal details. Errors say how to fix the problem, sit beside the field and are linked with `aria-describedby`. Do not ask twice for the same information. Let people paste passwords and use a password manager, and do not make a puzzle the only way to sign in. Announce changes elsewhere on the page with a `role="status"` element that is there from the start.

## Tabs

Most custom tabs miss the arrow keys. This version works without JavaScript too, as a page of sections.

```html
<div class="tabs">
  <h2 id="care-title">Looking after it</h2>
  <div class="tab-list" aria-labelledby="care-title"><a href="#tab-wash">Washing</a><a href="#tab-dry">Drying</a><a href="#tab-mend">Mending</a></div>
  <section id="tab-wash"><h3>Washing</h3><p>Cold water, by hand.</p></section>
  <section id="tab-dry"><h3>Drying</h3><p>Flat, away from the sun.</p></section>
  <section id="tab-mend"><h3>Mending</h3><p>Send it back. Repairs are free for two years.</p></section>
</div>
```
```css
.tab-list { display: flex; flex-wrap: wrap; gap: 4px; }
.tab-list a { padding: 11px 18px; color: inherit; }
.tab-list [role="tab"] { border-bottom: 3px solid transparent; text-decoration: none; }
.tab-list [aria-selected="true"] { border-color: currentColor; font-weight: 700; }
```
```js
document.querySelectorAll('.tabs').forEach((root) => {
  const list = root.querySelector('.tab-list');
  const tabs = [...list.querySelectorAll('a')];
  const panels = tabs.map((tab) => root.querySelector(tab.hash));
  const select = (chosen, focus) => tabs.forEach((tab, i) => {
    const on = tab === chosen;
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
    panels[i].hidden = !on;
    if (on && focus) tab.focus();
  });
  list.setAttribute('role', 'tablist');
  tabs.forEach((tab, i) => {
    tab.id ||= `${panels[i].id}-tab`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', tab.id);
    panels[i].tabIndex = 0;
    tab.addEventListener('click', (event) => { event.preventDefault(); select(tab, true); });
    tab.addEventListener('keydown', (event) => {
      const next = { ArrowRight: tabs[(i + 1) % tabs.length], ArrowLeft: tabs.at(i - 1), Home: tabs[0], End: tabs.at(-1), ' ': tab }[event.key];
      if (!next) return;
      event.preventDefault();
      select(next, true);
    });
  });
  select(tabs.find((tab) => tab.hash === location.hash) ?? tabs[0]);
});
```

## Testing by hand

| Test | How | Look for |
| --- | --- | --- |
| Keyboard | Put the mouse away and do the main task | Lost focus, traps, things you cannot reach |
| Screen reader | NVDA on Windows (free), VoiceOver on Apple devices, TalkBack on Android | Unnamed buttons, silent changes, strange order |
| Zoom | 200% text and 400% page zoom | Cut-off text, overlaps, sideways scrolling |
| High contrast | Windows contrast themes | Vanished buttons, icons and focus outlines |
| Small checks | Reduced motion on, sound off, screen in greyscale | Missing information |

If you cannot run a screen reader, say so and ask the user to try the main task with one. The best test is people with disabilities using the product.

## Report format

| Problem | Who it stops, and where | WCAG | Fix | Status |
| --- | --- | --- | --- | --- |

Put anything that stops a task first. Then list the pages and tasks tested, the tools, browsers and screen readers used, and what was not tested.
