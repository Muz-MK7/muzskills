---
name: smooth-scroll
description: Adds smooth scrolling with Lenis, scrollbars that match the site's theme, and 12 scroll animations with working code, covering section reveal, heading reveal, image reveal, hero exit, expanding media, scroll marquee, speed skew, colour change, scroll path, progress bar, back-to-top ring and active section links. Use when the user mentions Lenis, smooth or buttery scrolling, a custom, styled or themed scrollbar, animate on scroll, reveal on scroll or a scroll progress bar, or says scrolling feels plain, stiff or jumpy. For pinning, stacking cards, scrollytelling, horizontal scroll and parallax use motion-effects instead.
---

# Smooth Scroll

Make scrolling feel like part of the design, without taking control away from the person scrolling.

## Workflow

1. **Inspect.** Search for `lenis`, `locomotive`, `ScrollTrigger`, `ScrollSmoother`, `scroll-behavior`, `scroll-snap`, `overflow` and `::-webkit-scrollbar`. Never run two smooth scrolling libraries together.
2. **Decide if the page should have Lenis,** using the table below. The scrollbar and the animations work with or without it.
3. **Theme the scrollbar** with the site's own colours.
4. **Choose animations** by goal. Two or three kinds on a page is plenty. Read [references/animations.md](references/animations.md) for the ones you need.
5. **Verify** in a real browser with the checklist, then report.

## Should this page have Lenis?

| Page | Choice |
| --- | --- |
| Landing page, portfolio, launch, campaign, brand story | Lenis suits it |
| Shop, blog, long article | Usually native. Add it only if the user asks |
| Dashboard, app, documentation, forms, admin, checkout | Native. People need speed there |
| Page built on CSS `scroll-snap` | Native. Lenis does not support it |
| Page made mostly of iframes or maps | Native. Lenis cannot smooth the wheel over an iframe |

If the user asks for Lenis on a page where native is better, say why in one sentence, then do what they decide.

## Lenis

Lenis smooths the mouse wheel and trackpad. The page still really scrolls, so `position: sticky`, `IntersectionObserver`, CSS scroll animations and find in page keep working. Touch screens keep their own scrolling, which already feels good.

```bash
npm install lenis
```
```js
import 'lenis/dist/lenis.css';

let lenis = null; // stays null on touch screens and with reduced motion

export async function startSmoothScroll() {
  const wanted = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)');
  if (lenis || !wanted.matches) return lenis;
  const { default: Lenis } = await import('lenis'); // loaded only where it is used
  lenis = new Lenis({
    autoRaf: true,           // runs its own frame loop
    anchors: true,           // #links glide too
    allowNestedScroll: true, // menus, dialogs and code blocks scroll by themselves
    stopInertiaOnNavigate: true,
    lerp: 0.1,               // 0.08 is softer, 0.14 is tighter
  });
  return lenis;
}

export function stopSmoothScroll() { lenis?.destroy(); lenis = null; }
```
```css
html { scrollbar-gutter: stable; } /* the page does not jump when a dialog hides the scrollbar */
@media (prefers-reduced-motion: no-preference) {
  html:not(.lenis) { scroll-behavior: smooth; } /* touch screens still glide to #links */
}
```

**No build step?** Copy `lenis.min.js` and `lenis.css` from the package's `dist` folder into the project and load them with ordinary tags. The script adds a global `Lenis`, so replace the `import` line with `new Lenis({ … })`. Hosting your own copy also works with a strict Content-Security-Policy.

### Rules for Lenis

- **Never set `scroll-behavior: smooth` on the same page.** The browser and Lenis would fight over every step. The `:not(.lenis)` rule above prevents that.
- **Clear the sticky header.** Set `scroll-padding-top` on `html` or `scroll-margin-top` on the sections. Lenis follows both.
- **Stop it behind dialogs.** Call `lenis?.stop()` when a dialog opens and `lenis?.start()` on its `close` event, which also covers Escape.
- **Avoid the `autoToggle` option.** It notices a dialog through a tiny transition on `html`, so any global rule that sets transitions to `none` or `0s` breaks it without an error.
- **Scroll from code with `lenis`.** Use `lenis ? lenis.scrollTo(el) : el.scrollIntoView()`. A plain `scrollTo()` during a glide can be overridden.
- **Leave speed alone.** Keep `wheelMultiplier` at 1. Do not use `infinite`, `syncTouch` or `lock` unless the user asked for exactly that.
- **One instance for the page.** In React, Vue or similar, start it once in the root layout and call `stopSmoothScroll()` on unmount. After a route change, call `lenis?.scrollTo(0, { immediate: true })` unless the user pressed Back.

```js
const dialog = document.querySelector('dialog');
function openDialog() { dialog.showModal(); lenis?.stop(); }
dialog.addEventListener('close', () => lenis?.start());
```

**With GSAP ScrollTrigger,** leave out `autoRaf` and let GSAP drive both, so they never drift apart:

```js
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

## Themed scrollbar

Start with the simple version. It is one line, works on every scrolling area inside the page, and keeps the size and behaviour people know.

```css simple
:root { --thumb: #b45309; --track: #fef3c7; }
html { scrollbar-color: var(--thumb) var(--track); }
```

Use the shaped version when the user wants a rounded or thicker bar. Browsers ignore the shape if `scrollbar-color` is set too, so each browser gets only one of them.

```css shaped
:root { --thumb: #b45309; --thumb-hover: #92400e; --track: #fef3c7; }
@supports not selector(::-webkit-scrollbar) {
  html { scrollbar-color: var(--thumb) var(--track); }
}
@media (hover: hover) and (pointer: fine) and (forced-colors: none) {
  ::-webkit-scrollbar { width: 14px; height: 14px; }
  ::-webkit-scrollbar-track, ::-webkit-scrollbar-corner { background: var(--track); }
  ::-webkit-scrollbar-thumb { min-height: 48px; border: 3px solid var(--track); border-radius: 99px; background: var(--thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--thumb-hover); }
}
```

- **Take both colours from the theme.** Use the accent or a dark brand shade for the thumb, and the page background or a tint of it for the track. If the page changes colour from section to section, pick a track that suits all of them.
- **Keep the thumb visible.** Aim for 3:1 contrast between thumb and track, and measure it.
- **Set dark mode too.** Change the two variables with the theme, and set `color-scheme: dark` so inputs and menus match.
- **Never hide the page's scrollbar,** and never make it thinner than about 10px. People drag it, and it shows how long the page is.
- **Warn about Macs.** There the shaped version replaces the scrollbar that hides itself with one that always shows. The simple version leaves that setting alone.

## The 12 scroll animations

All are in [references/animations.md](references/animations.md). Those marked CSS need no JavaScript.

| Animation | What it does | Good for | Built with |
| --- | --- | --- | --- |
| Section reveal | Items rise and fade in once, one after another | Cards, features, lists | JS |
| Heading reveal | Lines rise from behind an edge | One large heading per section | JS |
| Image reveal | A picture is uncovered while it settles | Portfolio and product photos | JS |
| Hero exit | The hero drifts back and fades as you leave it | The first screen | CSS |
| Expanding media | A framed picture or video grows to fill the screen | One key visual | CSS |
| Scroll marquee | Large words slide sideways with the scroll | Brand statements, dividers | CSS |
| Speed skew | Pictures lean slightly with scrolling speed | Creative portfolios | JS |
| Colour change | The page colour shifts between sections | Stories with chapters | JS |
| Scroll path | A line draws itself down the page | Steps, routes, timelines | CSS |
| Progress bar | A bar shows how much is left to read | Articles, case studies | CSS |
| Back-to-top ring | A round link fills up as you go down | Long pages | CSS |
| Active section links | The menu marks the section on screen | One-page sites | JS |

For stacking cards, scrollytelling, image sequences, text that lights up, pinning, horizontal scroll, reveal footer and parallax, use the `motion-effects` skill. They also work with Lenis.

## Rules for scroll animations

- **Content first.** Everything is readable if the script fails, the browser is old or motion is reduced.
- **Leave the first screen alone.** Never hide the main heading or hero image to reveal it on load.
- **Play reveals once,** in under 800ms, and never make someone wait to read.
- **Do not reveal everything.** If every block fades in, none of them stands out.
- **Move only `transform`, `opacity` and `clip-path`.** Colour changes are fine now and then.
- **Follow the scroll or play on arrival, not both** on the same element.

## Final check

- [ ] Wheel, trackpad, keyboard, scrollbar dragging, touch and find in page all work.
- [ ] `#links` stop below the sticky header, the address updates, and Tab continues from the target.
- [ ] "Back to top" and the logo link really reach the top.
- [ ] Dialogs, menus and other inner scrolling areas scroll on their own. The page behind a dialog stays still and does not jump sideways.
- [ ] With reduced motion, scrolling is native and all content is visible.
- [ ] With JavaScript off, all content is visible.
- [ ] The scrollbar has 3:1 contrast in light and dark mode.
- [ ] Browser Back returns to the same place.
- [ ] There is no sideways scroll or console error, and scrolling stays smooth on a slowed-down CPU.

## Report format

- **Scrolling:** Lenis or native, and why. List the settings changed.
- **Scrollbar:** colours used and their measured contrast.
- **Animations:** which, where and why, with files.
- **Verification:** browsers, screen sizes and input types tested. Say plainly what was not tested, especially Safari, Firefox and real phones.
