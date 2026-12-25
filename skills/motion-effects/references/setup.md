# Shared setup

The recipes use these helpers. Copy only the ones the chosen effect needs, and use the project's own equivalents if they exist.

In React, Vue or similar, run the JavaScript after the element mounts, use refs instead of `document.querySelector`, and clean up on unmount. For effects that split text into spans, let the framework render the spans instead of editing the DOM behind its back.

## CSS

```css
.sr-only {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-delay: 0s !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-delay: 0s !important;
    transition-duration: 0s !important; /* not 0.01ms: that starts a tiny transition on every element */
  }
}
```

The CSS block does not stop JavaScript animations. Those check `reduceMotion()`. With a transition duration of `0s`, the `transitionend` event never fires, so do not wait for it.

## JavaScript

```js
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Run once, when the element is first seen. Returns a cleanup function.
function onceVisible(el, run) {
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    run();
  }, { threshold: 0.3 });
  io.observe(el);
  return () => io.disconnect();
}

// Call step(0..1) every frame. Jumps to the end with reduced motion.
function tween(ms, step, ease = (t) => 1 - (1 - t) ** 3) {
  if (reduceMotion()) { step(1); return Promise.resolve(); }
  return new Promise((done) => {
    const start = performance.now();
    const frame = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / ms));
      step(ease(t));
      if (t < 1) requestAnimationFrame(frame); else done();
    };
    requestAnimationFrame(frame);
  });
}

// True for a mouse or trackpad. Pointer effects should do nothing on touch screens.
const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

// Call step(0..1) while a tall section scrolls past the screen. Returns a cleanup function.
function scrollProgress(section, step) {
  let queued = false;
  const update = () => {
    queued = false;
    const box = section.getBoundingClientRect();
    const range = box.height - innerHeight;
    step(range > 0 ? Math.min(1, Math.max(0, -box.top / range)) : 1);
  };
  const request = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();
  return () => { removeEventListener('scroll', request); removeEventListener('resize', request); };
}

// Split plain text into animated characters. Screen readers get the original text,
// and words do not break across lines. Do not use on text that contains links.
function splitText(el) {
  const text = el.textContent.trim().replace(/\s+/g, ' ');
  const spoken = document.createElement('span');
  spoken.className = 'sr-only';
  spoken.textContent = text;
  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');
  const chars = [];
  text.split(' ').forEach((word, i) => {
    if (i) visual.append(' ');
    const w = document.createElement('span');
    w.style.cssText = 'display:inline-block;white-space:nowrap';
    for (const c of word) {
      const s = document.createElement('span');
      s.style.display = 'inline-block';
      s.textContent = c;
      w.append(s);
      chars.push(s);
    }
    visual.append(w);
  });
  el.replaceChildren(spoken, visual);
  return chars;
}
```

`splitText` breaks joined scripts such as Arabic and Urdu, and separates some emoji. For those, animate whole words or lines.
