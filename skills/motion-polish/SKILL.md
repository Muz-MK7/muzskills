---
name: motion-polish
description: Adds or fixes animation and transitions in an existing website or app using 30 rules covering easing, duration, stagger, press and hover feedback, popovers, tooltips, exits, shared elements, rolling numbers and gestures. Use when the user says their UI feels stiff, slow, janky, shaky, bouncy or lifeless, or asks for animations, micro-interactions, transitions or motion design. For static visual design, use ui-polish instead. For showpiece effects such as parallax, glitch, text scramble or scene transitions, use motion-effects instead.
---

# Motion Polish

Use motion to show cause and effect, keep the user oriented and confirm actions. If an animation does none of these, remove it. Implement the fixes; do not stop at recommendations unless the user asked only for a review.

## Workflow

1. **Inspect.** Find the animation library, existing transitions and motion tokens. Search for `transition`, `animation`, `@keyframes`, `animate`, `motion` and `transition: all`.
2. **Audit.** List the interactive components and compare each one with the rules below.
3. **Set shared tokens**, then update shared components, then single screens.
4. **Verify** with the checklist at the end.
5. **Report** using the format at the end.

## Guardrails

- Use the animation tools the project already has. Do not add a library for something CSS can do.
- Animate `transform` and `opacity` where possible. Avoid animating `width`, `height`, `top` or `left`, and never use `transition: all`.
- Never make users wait for an animation before they can act.
- Respect reduced motion in CSS **and** in JavaScript animations. Replace movement with a short fade or an instant change, and keep the feedback itself.
- The numbers below are starting points. Tune them to the size of the element and the distance it moves.

## Starter tokens

```css
:root {
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --dur-press: 120ms;
  --dur-enter: 200ms;
  --dur-exit: 160ms; /* about 20% shorter than enter */
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0s !important; /* not 0.01ms: that starts a tiny transition on every element */
    scroll-behavior: auto !important;
  }
}
```

Merge these with existing tokens instead of creating a second set. With a duration of `0s`, the `transitionend` event never fires, so code that waits for it needs another way to finish when reduced motion is on.

## The 30 rules

### Timing and easing

**1. Ease out to enter and to exit.** Elements that appear or disappear should start fast and settle gently, so the interface reacts at once. Avoid `ease-in`, because its slow start feels late.

**2. Ease in-out for moves.** Use it when something already on screen travels from one position to another.

**3. Keep animations fast.** Keep everyday UI under 300ms, and dropdowns at 150–250ms. Larger surfaces such as drawers can take slightly longer. Menus used many times a day should sit at the fast end or have no animation.

**4. Make exits about 20% shorter.** If the entrance takes 200ms, exit in about 160ms. The user has already moved on.

**5. Avoid bounce in everyday UI.** Keep springs critically damped for menus, forms and navigation. Save overshoot for rare moments or for gestures that carry real momentum.

### Sequencing

**6. Stagger list rows by about 30ms.** Cap the total at about 300ms by staggering only the first 8–10 rows. Do not replay it on every filter, sort or re-render.

**7. Let details settle last.** Show the main structure first, then supporting text and controls 40–80ms later. Never delay the primary action.

**8. Overlap old and new states.** Start the incoming content before the outgoing content has fully gone, so there is no blank frame. Make the outgoing layer non-interactive and hide it from assistive technology. Swap both in the same place by stacking them in one grid cell, so nothing around them moves:

```css
.swap { display: grid; }
.swap > * { grid-area: 1 / 1; }
```

### Origin and space

**9. Start popovers at 0.95 scale.** Fade and scale from 0.95 to 1. Never scale anything in from 0, because nothing real appears out of nowhere.

**10. Enter from the trigger.** Set `transform-origin` to the side or corner nearest the control that opened it. Many popover libraries expose this value; use theirs. Centred modals should keep a centre origin.

**11. Exit to the trigger.** Use the same origin when closing.

```css
.popover {
  transform-origin: var(--popover-origin, top left);
  transition: opacity var(--dur-exit) var(--ease-out),
              transform var(--dur-exit) var(--ease-out);
}
.popover[data-state="open"] { transition-duration: var(--dur-enter); }
@starting-style {
  .popover[data-state="open"] { opacity: 0; transform: scale(0.95); }
}
.popover[data-state="closed"] { opacity: 0; transform: scale(0.95); pointer-events: none; }
```

Adapt the state attributes to the project's library. Make sure the element stays mounted until its exit finishes, and is not focusable once closed.

**12. Move objects along arcs.** When an item visibly travels, such as into a cart, a slight curve looks more natural. Use `offset-path`, or different easings on x and y. Keep straight lines for panels and lists.

**13. Share elements between views.** When the same item appears in both views, animate it as one element. In Motion (formerly Framer Motion), reuse the same `layoutId`; otherwise consider the View Transitions API. IDs must be unique among elements on screen, so include the item's own ID.

### Touch and feedback

**14. Scale to 0.97 on press.** This makes a button feel physical.

```css
.button { transition: transform var(--dur-press) var(--ease-out); }
.button:active:not(:disabled) { transform: scale(0.97); }
```

Use a value closer to 1 for wide buttons and cards. Skip it for text links.

**15. Stretch moving knobs by about 12%.** A toggle or slider knob can stretch slightly in the direction of travel, then return to its normal shape. Keep it inside its track.

**16. Do not tween while held.** During a drag, the element must follow the pointer exactly. Turn off its transition on pointer down and turn it back on at release.

**17. Rubber-band past the limits.** When a drag passes its boundary, let it move with increasing resistance and spring back on release. Use this only for drag surfaces such as sheets and carousels. Do not override native page scrolling.

```js
// distance: pixels past the limit, size: container size in the same direction
const rubberBand = (distance, size, c = 0.55) =>
  (distance * size * c) / (size + c * distance);
```

Pass a positive distance and apply the direction afterwards.

**18. Pulse once on success.** Scale to about 1.04 and back in 250–350ms after a success the user was waiting for. Never loop it, and pair it with text or an icon.

### Finishing touches

**19. Crossfade icons with slight blur.** When an icon changes, such as copy to check, overlap both in the same spot and fade with 2–4px of blur over about 150–200ms. The final icon must be sharp, and the change must also be announced or labelled.

```css
.icon-swap { display: inline-grid; }
.icon-swap > * {
  grid-area: 1 / 1;
  transition: opacity 180ms var(--ease-out), transform 180ms var(--ease-out), filter 180ms var(--ease-out);
}
.icon-swap[data-state="off"] > :last-child,
.icon-swap[data-state="on"] > :first-child { opacity: 0; transform: scale(0.8); filter: blur(3px); }
```

Put both icons inside, mark them `aria-hidden="true"`, and change `data-state` from the button.

**20. Use masks for reveals and colour changes.** Animate `clip-path: inset()` to reveal content or slide an active-tab colour across text. If you duplicate a layer for this, mark the copy `aria-hidden="true"` and keep it non-interactive. Avoid it on large areas.

### When not to animate

**21. Do not animate key presses.** Actions started from the keyboard, such as shortcuts, arrow keys in a list or a command menu, should happen instantly. They are repeated often, and any delay feels like lag.

**22. Do not animate frequent UI.** The more often something is used, the less it should move. Used dozens of times a day: no animation. Used occasionally: short and standard. Seen rarely, such as a welcome screen: more is fine.

**23. Do not animate the next tooltip.** Delay and animate the first one. While the user moves along a toolbar, show the following tooltips at once. Many libraries have a setting for this, often called a skip delay.

```css
.tooltip[data-instant] { transition-duration: 0ms; }
```

Set the attribute when another tooltip closed less than about 300ms ago.

### Hover and depth

**24. Hover the parent, move the child.** If an element moves away from the pointer on hover, it loses the hover and flickers. Detect hover on a wrapper that stays still, and move what is inside.

**25. Keep hover effects off touch screens.** A tap can leave a hover style stuck on. Do not hide information or actions behind hover.

```css
.card-inner { transition: transform var(--dur-enter) var(--ease-out); }
@media (hover: hover) and (pointer: fine) {
  .card:hover .card-inner { transform: translateY(-4px); }
}
```

**26. Scale and add shadow in mid-air.** When an item is picked up or travels, scale it to about 1.03 and give it a larger, softer shadow, then reverse both as it lands. For smooth motion, put the large shadow on a pseudo-element and fade its opacity.

### Craft

**27. Use custom easing.** The built-in `ease` and `ease-in-out` curves are often too weak. Start with the tokens above, compare two or three stronger curves on the real component, and keep one small set for the whole product.

**28. Roll numbers instead of swapping them.** When a value changes, roll each digit to its new position. Use it for totals, prices and counters that change now and then, not for fast live data.

```css
.roll { display: inline-block; position: relative; }
.roll-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.roll-digits { display: inline-flex; height: 1.2em; line-height: 1.2; overflow: clip; font-variant-numeric: tabular-nums; }
.roll-strip { display: block; transition: transform 450ms var(--ease-out); }
.roll-strip > span { display: block; height: 1.2em; }
```
```js
function rollNumber(el, value, locale = 'en') {
  const text = new Intl.NumberFormat(locale, { numberingSystem: 'latn' }).format(value);
  if (!el.querySelector('.roll-digits')) {
    el.innerHTML = '<span class="roll-text"></span><span class="roll-digits" aria-hidden="true"></span>';
  }
  const digits = el.querySelector('.roll-digits');
  el.querySelector('.roll-text').textContent = text; // screen readers get the plain number
  while (digits.children.length > text.length) digits.firstChild.remove();
  while (digits.children.length < text.length) digits.prepend(document.createElement('span'));
  [...text].forEach((char, i) => {
    const cell = digits.children[i];
    if (!/[0-9]/.test(char)) { cell.textContent = char; return; }
    if (!cell.querySelector('.roll-strip')) {
      cell.innerHTML = `<span class="roll-strip">${[...'0123456789'].map((n) => `<span>${n}</span>`).join('')}</span>`;
      cell.firstChild.getBoundingClientRect(); // start from 0
    }
    cell.firstChild.style.transform = `translateY(${-char * 10}%)`;
  });
}
```

Call it again with each new value.

**29. Fix shaky animations.** Work through these causes in order:

- `top`, `left`, `width`, `margin` or `font-size` is being animated. Use `transform` instead.
- Text or an image jitters while it scales or moves slowly. Add `will-change: transform` for the length of the animation, then remove it.
- The element jumps by a pixel at the start or end. Finish on whole pixels, and check that its size is not fractional.
- Neighbours move because a border or font weight changes. Use an outline or shadow, or reserve the space.
- Two things control the same property, such as a CSS transition and a JavaScript animation. Remove one.

**30. Keep the frame rate up.** Aim for 60 frames per second for interface motion. Treat 24 as the lowest acceptable rate for video, canvas and showpiece scenes. If you cannot reach it on a mid-range phone, simplify the effect. Deliberate stop-motion is the exception.

## Final check

- [ ] Rapid clicking, or opening and closing mid-animation, never breaks or queues up motion.
- [ ] No layout shift, flicker or dropped frames, including on a throttled CPU.
- [ ] With reduced motion on, everything still works and still gives feedback.
- [ ] Focus moves correctly for menus and dialogs during entrances and exits.
- [ ] Hover effects do not stick on touch devices.
- [ ] The project's lint, type-check, tests and build were run.

## Report format

- **Changed:** components updated, with files.
- **Rules:** applied, partly applied or skipped, with a short reason for each skip.
- **Verification:** commands run and their results, plus which checks were done in a real browser. Say plainly what was not checked.
- **Remaining:** open issues, with failures that existed before this work listed separately.
