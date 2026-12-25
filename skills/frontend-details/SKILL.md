---
name: frontend-details
description: Finds and fixes the small front-end behaviours that make a website or app feel unfinished, using 12 checks with working code. Covers double submits, small hit areas, dark mode flash, images that shift the layout, Enter to submit, anchors hidden under sticky headers, form validation timing, error states, toasts that vanish too soon, full-height mobile screens that get cut off, pages that scroll sideways and missing link previews. Use when the user reports one of these problems or asks for a pre-launch front-end check. For visual styling use ui-polish instead.
---

# Front-end Details

Small behaviours that users notice only when they are wrong. Find the ones that are broken, fix them in shared code, and test them by using the page.

## Workflow

1. **Inspect.** Find the framework, form library, toast library, theme code, image component and page metadata.
2. **Check all 12 items** below. Reproduce each problem in a browser where possible.
3. **Fix the shared component first,** so every screen benefits. Turn on a library's built-in option before writing custom code: many already handle toast pausing, validation timing and theme scripts.
4. **Verify** with the test listed under each item, then run the project's lint, type-check, tests and build.
5. **Report** using the format at the end.

The code is plain HTML, CSS and JavaScript. Adapt it to the project instead of adding a library. Do not change what a form sends, its validation rules or its API without asking.

## Forms

### 1. Disable on submit

**Problem:** a second click sends the order, payment or message twice.

**Fix:** ignore further submits while one is running, show progress, and always restore the button if it fails.

```js
function handleSubmit(form, send) {
  const button = form.querySelector('[type="submit"]');
  const label = button.textContent;
  let busy = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;
    busy = true;
    button.setAttribute('aria-disabled', 'true'); // keeps keyboard focus, unlike disabled
    button.textContent = 'Saving…';
    try {
      await send(new FormData(form));
    } catch {
      showFormError(form, 'We could not save this. Your answers are still here. Please try again.');
    } finally {
      busy = false;
      button.removeAttribute('aria-disabled');
      button.textContent = label;
    }
  });
}

function showFormError(form, message) {
  const box = form.querySelector('[data-form-error]'); // <p data-form-error role="alert"></p>
  box.textContent = message;
}
```

Style `[aria-disabled="true"]` to look disabled, and clear the old error when a new attempt starts. For payments and orders the server must also reject duplicates, for example with an idempotency key. Do not disable the button before the first attempt just because the form is incomplete: people cannot tell what is missing.

**Test:** double-click on a slow connection. Only one request is sent.

### 2. Enter to submit

**Problem:** pressing Enter does nothing, or triggers the wrong button.

**Fix:** use a real `<form>` with a submit button. Give every other button inside it `type="button"`, because buttons submit by default.

```html
<form>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required>
  <button type="button">Cancel</button>
  <button type="submit">Join waitlist</button>
</form>
```

In a multi-line field, Enter adds a new line, so use Ctrl or Cmd + Enter to submit. In a chat box, Enter sends and Shift + Enter adds a line:

```js
function enterToSend(textarea) {
  textarea.addEventListener('keydown', (event) => {
    // isComposing: Enter is confirming a word in a Chinese, Japanese or Korean keyboard
    if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
    event.preventDefault();
    textarea.form.requestSubmit(); // runs validation, unlike submit()
  });
}
```

**Test:** complete the form using only the keyboard.

### 3. Validate on blur

**Problem:** errors appear while the user is still typing, or only after they submit.

**Fix:** check a field when the user leaves it. Once it shows an error, check on every keystroke so the error clears as soon as it is fixed. On submit, check everything and move focus to the first problem.

```html
<form novalidate>
  <label for="work-email">Work email</label>
  <input id="work-email" name="email" type="email" required aria-describedby="work-email-error"
    data-error="Enter an email address, such as name@company.com">
  <p id="work-email-error" class="field-error"></p>
  <button type="submit">Continue</button>
</form>
```
```js
function validateOnBlur(form) {
  const fields = [...form.querySelectorAll('input, select, textarea')].filter((f) => f.willValidate);
  const check = (field) => {
    const ok = field.validity.valid;
    const message = document.getElementById(`${field.id}-error`);
    field.setAttribute('aria-invalid', String(!ok));
    if (message) message.textContent = ok ? '' : field.dataset.error || field.validationMessage;
    return ok;
  };
  fields.forEach((field) => {
    field.addEventListener('blur', () => { if (field.value) check(field); }); // no error for just passing through
    field.addEventListener('input', () => { if (field.getAttribute('aria-invalid') === 'true') check(field); });
  });
  form.addEventListener('submit', (event) => {
    const failed = fields.filter((field) => !check(field));
    if (!failed.length) return;
    event.preventDefault();
    event.stopImmediatePropagation(); // register this before the submit handler
    failed[0].focus();
  });
}
```

Validate again on the server, always.

**Test:** tab through empty fields (no errors), leave a wrong value (error), then correct it (error clears while typing).

### 4. Error states

**Problem:** the screen stays blank, spins forever or says "Something went wrong".

**Fix:** design an error for every place that can fail.

| Level | Show |
| --- | --- |
| Field | A message beside the field that says how to fix it |
| Form | A message near the submit button, with all input kept |
| Section | A message in that section with a "Try again" button, while the rest of the page still works |
| Page | A clear 404 or 500 page with a way back |
| Connection | An offline or timeout message, with a retry |

Say what happened, whether the user's work is safe, and what to do next. Do not show raw error codes, blame the user or rely on red alone. Send technical details to the error log, without personal data.

**Test:** block the request, go offline, open a wrong URL, and return a 500.

## Interaction

### 5. Bigger hit areas

**Problem:** small icons, checkboxes and close buttons are hard to tap.

**Fix:** aim for 44×44px on touch screens without changing how the control looks. 24×24px is the WCAG 2.2 AA minimum, with some exceptions.

```css
.icon-button { position: relative; width: 24px; height: 24px; padding: 0; }
.icon-button::before {
  content: ""; position: absolute; top: 50%; left: 50%;
  width: max(100%, 44px); height: max(100%, 44px);
  transform: translate(-50%, -50%);
}
```

Hit areas must not overlap, so leave enough space between neighbours. A parent with `overflow: hidden` will cut the area off. For checkboxes and radios, wrap the input and its text in one padded `<label>`.

**Test:** tap just outside the visible icon on a phone.

### 6. Scroll margin

**Problem:** jumping to a section hides its heading under the sticky header.

**Fix:**

```css
:root { --header-height: 64px; }
:is(h1, h2, h3, section)[id] { scroll-margin-top: calc(var(--header-height) + 16px); }
```

If keyboard focus also gets hidden behind the header, use `scroll-padding-top` on `html` instead. Do not use both, because the distances add up.

**Watch `id="top"`.** Never put it on a sticky or fixed header. The header is always in view, so a "Back to top" or logo link scrolls nowhere. Leave the id out: browsers treat `#top` as the top of the page when no element uses it.

**Test:** open a URL ending in `#section`, and click each in-page link on mobile and desktop. Click "Back to top" from the bottom of the page too.

### 7. Pause toasts on hover

**Problem:** a message disappears while someone is reading it or reaching for "Undo".

**Fix:** stop the timer on hover and on keyboard focus, then continue with the time that was left.

```html
<div id="toasts" role="status"></div>
```
```js
function toast(message, { duration = 6000, action } = {}) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.append(message);
  let timer = 0;
  let left = duration;
  let started = 0;
  const close = () => { clearTimeout(timer); el.remove(); };
  const pause = () => { if (timer) { clearTimeout(timer); timer = 0; left -= performance.now() - started; } };
  const resume = () => {
    if (timer || el.matches(':hover') || el.contains(document.activeElement)) return;
    started = performance.now();
    timer = setTimeout(close, Math.max(left, 1000)); // always at least a second after leaving
  };
  if (action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = action.label;
    button.addEventListener('click', () => { action.run(); close(); });
    el.append(' ', button);
  }
  el.addEventListener('pointerenter', pause);
  el.addEventListener('pointerleave', resume);
  el.addEventListener('focusin', pause);
  el.addEventListener('focusout', () => setTimeout(resume)); // wait for focus to move
  document.querySelector('#toasts').append(el);
  resume();
  return close;
}
```

The container must already be on the page, so screen readers announce new messages. Do not use a disappearing toast for errors or for anything the user must act on.

**Test:** hover for longer than the duration, then leave. Repeat by tabbing to the action.

## Loading

### 8. No theme flash

**Problem:** dark mode users see a white flash before the page loads.

**Fix:** set the theme before the first paint, with a small inline script in `<head>` above the stylesheets.

```html
<script>
  (() => {
    let theme;
    try { theme = localStorage.getItem('theme'); } catch {}
    if (theme !== 'light' && theme !== 'dark') {
      theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.dataset.theme = theme;
  })();
</script>
```
```css
:root { color-scheme: light; }
[data-theme="dark"] { color-scheme: dark; }
```

Match the project's existing storage key and theme attribute. Do not add `defer`, `async` or `type="module"`, because each one delays the script. With server rendering, storing the theme in a cookie also works, and the framework may need to be told that this attribute differs. If the site has a Content Security Policy, allow the script with a nonce or hash.

**Test:** choose dark, set the system to light, throttle the network, and reload.

### 9. Image aspect ratios

**Problem:** the page jumps when images load, or photos look stretched.

**Fix:** always give the image's real width and height, so the browser reserves the space.

```html
<img src="team.jpg" alt="Our team at the Leeds office" width="1200" height="800">
```
```css
img { max-width: 100%; height: auto; }
.thumbnail { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; } /* mixed or user-uploaded sizes */
```

Do not use `object-fit: cover` where cropping hides something important, such as a product, chart or document. Do not lazy-load the main image at the top of the page.

**Test:** reload on a slow connection and watch for movement. Aim for a layout shift score (CLS) of 0.1 or lower.

## Mobile

### 10. Dynamic viewport

**Problem:** on phones, a `100vh` screen is taller than the visible area, so the browser's address bar hides the bottom button.

**Fix:** use the viewport unit that suits the screen.

| Unit | Means | Use for |
| --- | --- | --- |
| `svh` | Height with the browser bars showing | Landing page heroes, because the height stays still |
| `dvh` | Visible height right now | App screens, chat, drawers and full-screen dialogs |
| `lvh` | Height with the browser bars hidden | Decorative backgrounds |

```css
.hero { min-height: 100vh; min-height: 100svh; }
.app-shell { height: 100vh; height: 100dvh; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; }
.app-shell > main { overflow-y: auto; }
.app-shell > footer { padding-bottom: env(safe-area-inset-bottom); } /* home bar on newer phones */
```

The first value is the fallback for older browsers. `env()` needs `viewport-fit=cover` in the viewport meta tag. Avoid `dvh` on a scrolling hero, because the layout moves as the bars slide away. These units do not normally react to the on-screen keyboard, so test forms and chat with it open.

**Test:** use a real iPhone and Android phone. Desktop device emulation does not show the moving browser bars.

### 11. No sideways scrolling

**Problem:** the page moves left and right on a phone because something is wider than the screen.

**Fix:** find the cause instead of hiding it. Run this in the browser console at 320px and 375px wide:

```js
const limit = document.documentElement.clientWidth;
console.log([...document.querySelectorAll('body *')].filter((el) => {
  const box = el.getBoundingClientRect();
  return box.width && (box.right > limit + 1 || box.left < -1);
}));
```

Items inside a carousel or table that scrolls on purpose also appear in the list. Ignore those.

| Cause | Fix |
| --- | --- |
| Fixed width | `max-width: 100%` |
| Flex or grid child that will not shrink | `min-width: 0`, or `minmax(0, 1fr)` for grid columns |
| `width: 100vw` | `width: 100%` |
| Long link, email or code | `overflow-wrap: anywhere` |
| Wide table | Wrap it in its own scrolling container |
| Decoration that sticks out | `overflow-x: clip` on its section |

Do not put `overflow-x: hidden` on `body`: it hides the fault and can break sticky headers.

**Test:** open every page type at 320px, and at 200% zoom.

## Sharing

### 12. Meta tags and Open Graph images

**Problem:** search results and browser tabs show a default title, or shared links show no picture.

**Fix:** give each important page its own title, description and 1200×630px image.

```html
<title>Automatic invoicing | Example</title>
<meta name="description" content="Create, send and track invoices in one place.">
<link rel="canonical" href="https://example.com/invoices">
<link rel="icon" href="/favicon.svg">
<meta property="og:type" content="website">
<meta property="og:title" content="Invoices that send themselves">
<meta property="og:description" content="Create, send and track invoices in one place.">
<meta property="og:url" content="https://example.com/invoices">
<meta property="og:image" content="https://example.com/og/invoices.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Invoice list with three paid invoices">
<meta name="twitter:card" content="summary_large_image">
```

- Use the full `https://` address of a PNG or JPG that opens without logging in.
- Put the tags in the HTML the server sends. Many link crawlers do not run JavaScript.
- Use large text and keep it away from the edges, because some apps crop the image. Keep the file small.
- Never put private data in the image or tags of a page that needs a login.
- Platforms cache previews. After a change, use their preview tool to refresh, or change the image's file name.

**Test:** check the page source, open the image address in a private window, then try a preview tool on the live URL. Previews cannot be fully tested on localhost.

## Report format

| Check | Result | What changed | How it was tested |
| --- | --- | --- | --- |

Mark each of the 12 as `Fixed`, `Already good`, `Not applicable` or `Needs your decision`. Say plainly what could not be tested, such as real phones or live link previews.
