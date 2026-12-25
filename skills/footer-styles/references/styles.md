# The 8 footer styles

Each recipe adds to the base in [SKILL.md](../SKILL.md). Put the class on `<footer>`, and the SVG inside `.footer-art`. The scenes are starting points: redraw them to suit the brand. If the project has suitable artwork, use that instead of the sample SVG.

SVG IDs must be unique on the page.

## Line and wash

Soft patches of colour with loose ink lines that do not quite match them. The mismatch makes it look painted.

```html
<svg viewBox="0 0 1200 340" preserveAspectRatio="xMidYMax slice">
  <defs>
    <filter id="wash-edge" x="-5%" y="-20%" width="110%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4" seed="4" />
      <feDisplacementMap in="SourceGraphic" scale="34" />
      <feGaussianBlur stdDeviation="1.2" />
    </filter>
    <filter id="wash-line" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="9" />
      <feDisplacementMap in="SourceGraphic" scale="6" />
    </filter>
  </defs>
  <g filter="url(#wash-edge)" style="mix-blend-mode:multiply">
    <circle cx="905" cy="82" r="46" fill="#f2b872" opacity=".75" />
    <path d="M-40 215 C120 90 250 120 400 190 S700 60 860 150 S1120 120 1240 190 V360 H-40Z" fill="#9db8c9" opacity=".55" />
    <path d="M-40 260 C160 190 330 250 520 235 S860 190 1240 250 V360 H-40Z" fill="#a9b98a" opacity=".65" />
    <path d="M-40 310 C240 250 480 320 700 290 S1050 270 1240 300 V360 H-40Z" fill="#7f9a6b" opacity=".6" />
  </g>
  <g filter="url(#wash-line)" fill="none" stroke="#2b2a28" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-20 205 C120 82 250 112 400 182 S700 52 860 142 S1120 112 1220 182" />
    <path d="M-20 252 C160 182 330 242 520 227 S860 182 1220 242" />
    <path d="M700 226 v-34 l28 -20 l28 20 v30 M694 197 l34 -26 l34 26 M722 222 v-16 h12 v15" />
    <path d="M300 236 v-46 M300 192 c-26 -4 -24 -38 0 -44 c26 6 26 40 0 44 M340 240 v-34 M340 208 c-19 -4 -18 -28 0 -33 c19 5 19 29 0 33" />
    <path d="M960 212 v-40 M960 174 c-22 -4 -21 -33 0 -39 c22 6 22 35 0 39" />
    <path d="M120 292 l10 -13 M132 294 l5 -16 M560 288 l9 -13 M572 290 l5 -15 M860 282 l8 -13 M1040 290 l9 -13 M1052 292 l5 -15" />
  </g>
</svg>
```
```css
.footer--wash { --paper: #f8f3e8; --ink: #2b2a28; --art: clamp(180px, 28vw, 380px); }
```

## Long exposure

Light trails on a dark road. Each trail is drawn twice: once blurred for the glow, once sharp for the core.

```html
<svg viewBox="0 0 1200 340" preserveAspectRatio="xMidYMax slice">
  <defs>
    <filter id="trail-glow" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
    <g id="trails" fill="none" stroke-linecap="round">
      <g stroke="#ffe9c4">
        <path d="M-60 250 C260 240 600 190 814 82" stroke-width="2" />
        <path d="M-60 285 C300 265 620 200 815 83" stroke-width="3.5" />
        <path d="M-60 300 C320 285 640 205 816 84" stroke-width="1.5" />
        <path d="M-60 345 C340 315 650 215 817 84" stroke-width="4" />
        <path d="M60 370 C420 330 670 220 818 84" stroke-width="2" />
      </g>
      <g stroke="#ff4d3d">
        <path d="M420 370 C600 320 740 210 821 84" stroke-width="4.5" />
        <path d="M500 370 C660 310 760 205 822 84" stroke-width="2" />
        <path d="M620 370 C730 300 790 200 823 84" stroke-width="3.5" />
        <path d="M700 370 C780 290 805 190 824 84" stroke-width="1.5" />
        <path d="M840 370 C850 280 835 180 825 84" stroke-width="3" />
      </g>
    </g>
  </defs>
  <use href="#trails" filter="url(#trail-glow)" opacity=".9" />
  <use href="#trails" />
</svg>
```
```css
.footer--exposure {
  --paper: #0b0d14; --ink: #f1ede6; --art: clamp(180px, 28vw, 380px);
  background: radial-gradient(48% calc(var(--art) * .8) at 68% calc(100% - var(--art) * .72),
    rgb(245 158 107 / .34), rgb(245 158 107 / .12) 45%, transparent) var(--paper);
}
```

## Mega footer

Clear link groups, then the brand name as large as the page allows. Use it only if the site has enough real pages.

```html replace
<footer class="footer footer--mega">
  <div class="footer-content">
    <nav class="mega-links" aria-label="Footer">
      <div><h2>Product</h2><ul><li><a href="/features">Features</a></li><li><a href="/pricing">Pricing</a></li><li><a href="/changelog">Changelog</a></li></ul></div>
      <div><h2>Learn</h2><ul><li><a href="/guides">Guides</a></li><li><a href="/docs">Documentation</a></li><li><a href="/journal">Journal</a></li></ul></div>
      <div><h2>Company</h2><ul><li><a href="/about">About</a></li><li><a href="/jobs">Jobs</a></li><li><a href="/contact">Contact</a></li></ul></div>
      <div><h2>Support</h2><ul><li><a href="/help">Help centre</a></li><li><a href="/status">Status</a></li></ul></div>
    </nav>
    <p class="footer-legal">© Example Ltd <a href="/privacy">Privacy</a> <a href="/terms">Terms</a></p>
  </div>
  <svg class="mega-name" viewBox="0 0 1000 232" aria-hidden="true">
    <text x="500" y="176" text-anchor="middle" textLength="990" lengthAdjust="spacingAndGlyphs">Example</text>
  </svg>
</footer>
```
```css
.footer--mega { --paper: #f4f4f2; --ink: #18181b; padding-bottom: 0; }
.mega-links { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 32px 24px; }
.mega-links h2 { margin: 0 0 8px; font-size: 0.875rem; font-weight: 600; }
.mega-links ul { margin: 0; padding: 0; list-style: none; }
.mega-links a { padding-block: 6px; text-decoration: none; }
.mega-links a:hover { text-decoration: underline; }
.mega-name { display: block; width: 100%; margin-top: 32px; overflow: visible; }
.mega-name text { font: 800 230px/1 system-ui, sans-serif; fill: currentColor; }
```

Adjust the font size to the real name so that the letters are not visibly stretched, or use the logo's own SVG. The large name is decorative, so the real name must also appear as text, as in the legal line.

## Accent colour

One solid brand colour, one sentence and one action.

```html replace
<footer class="footer footer--accent">
  <div class="footer-content">
    <p class="footer-lead">Ready when you are.</p>
    <p><a class="footer-action" href="/start">Start a project</a></p>
    <nav class="footer-links" aria-label="Footer">
      <a href="/work">Work</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </nav>
    <p class="footer-legal">© Example Ltd <a href="/privacy">Privacy</a> <a href="/terms">Terms</a></p>
  </div>
</footer>
```
```css
.footer--accent { --paper: #c2410c; --ink: #fff7ed; }
.footer--accent .footer-lead { font-size: clamp(2.5rem, 9vw, 7rem); font-weight: 700; letter-spacing: -0.03em; line-height: 1; max-width: none; }
.footer--accent p { margin: 0; }
.footer--accent .footer-action {
  padding: 15px 28px; border-radius: 999px; background: var(--ink); color: #7c2d12;
  font-weight: 600; text-decoration: none; white-space: nowrap;
}
```

If the accent is light, such as yellow, use dark text. Use the colour generously here and sparingly on the rest of the page.

## Pen and ink

Black lines only. Shadows come from hatching: closer lines look darker, and crossed lines look darkest.

```html
<svg viewBox="0 0 1200 340" preserveAspectRatio="xMidYMax slice">
  <defs>
    <pattern id="hatch-light" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V9" stroke="#111" stroke-width="1.3" /></pattern>
    <pattern id="hatch-mid" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V5" stroke="#111" stroke-width="1.4" /></pattern>
    <pattern id="hatch-cross" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)"><path d="M0 0V5" stroke="#111" stroke-width="1.4" /></pattern>
    <filter id="pen-wobble" x="-2%" y="-2%" width="104%" height="104%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" />
      <feDisplacementMap in="SourceGraphic" scale="5" />
    </filter>
  </defs>
  <g filter="url(#pen-wobble)" stroke="#111" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
    <path d="M-20 250 L150 120 L230 175 L390 50 L560 215 L690 130 L820 205 L980 80 L1220 260 V360 H-20Z" fill="#fff" />
    <g stroke="none">
      <path d="M390 50 L560 215 L600 260 L470 260 L425 170 L440 130Z M150 120 L230 175 L262 260 L180 260 L190 200Z M980 80 L1220 260 L1080 260 L1010 170 L1025 140Z M690 130 L820 205 L860 260 L740 260 L712 190Z" fill="url(#hatch-mid)" />
      <path d="M440 130 L560 215 L600 260 L500 260Z M1025 140 L1220 260 L1110 260Z" fill="url(#hatch-cross)" />
    </g>
    <path d="M-20 262 C200 236 420 282 640 262 S1040 246 1220 270 V360 H-20Z" fill="#fff" />
    <path d="M-20 300 C240 272 480 318 720 296 S1080 288 1220 306 V360 H-20Z" fill="url(#hatch-light)" />
    <path fill="#fff" d="M250 292 L276 196 L302 292Z M296 298 L318 222 L340 298Z M880 290 L908 186 L936 290Z M926 296 L950 214 L974 296Z M846 296 L864 232 L882 296Z" />
    <g fill="url(#hatch-mid)">
      <path d="M250 292 L276 196 L302 292Z M296 298 L318 222 L340 298Z M880 290 L908 186 L936 290Z M926 296 L950 214 L974 296Z M846 296 L864 232 L882 296Z" />
    </g>
  </g>
</svg>
```
```css
.footer--ink { --paper: #fff; --ink: #111; --art: clamp(180px, 28vw, 380px); }
```

In dark mode, keep the footer white like a sheet of paper, or swap black and white.

## Blue hour

The sky just after sunset: deep blue above, a thin warm glow at the horizon, and lit windows.

```html
<svg viewBox="0 0 1200 340" preserveAspectRatio="xMidYMax slice">
  <defs>
    <pattern id="dusk-windows" width="22" height="26" patternUnits="userSpaceOnUse">
      <rect x="4" y="5" width="5" height="8" fill="#ffd38a" /><rect x="14" y="17" width="5" height="7" fill="#ffd38a" opacity=".55" />
    </pattern>
    <path id="dusk-near" d="M-10 360 V250 H70 V205 H150 V262 H205 V170 H232 L246 146 L260 170 H285 V240 H372 V190 H455 V270 H560 V225 H640 V160 H730 V250 H800 V205 H880 V275 H965 V185 H1050 V235 H1120 V210 H1210 V360Z" />
  </defs>
  <path d="M-10 360 V215 H60 V180 H130 V225 H190 V150 H300 V205 H350 V165 H430 V220 H520 V140 H560 V120 H590 V140 H615 V210 H700 V175 H780 V130 H850 V200 H930 V160 H1010 V215 H1080 V170 H1160 V195 H1210 V360Z" fill="#3d4f86" opacity=".75" />
  <use href="#dusk-near" fill="#131a38" />
  <use href="#dusk-near" fill="url(#dusk-windows)" />
  <use href="#dusk-near" fill="none" stroke="#131a38" stroke-width="16" /> <!-- trims half windows at the edges -->
</svg>
```
```css
.footer--dusk {
  --paper: #14204a; --ink: #f3f1ff; --art: clamp(180px, 28vw, 380px);
  background: linear-gradient(#0f1a40, #1b2a60 calc(100% - var(--art) * 1.1), #3b4a8c calc(100% - var(--art) * .85),
    #8d6f9e calc(100% - var(--art) * .62), #e79a78 calc(100% - var(--art) * .4));
}
```

Keep all text in the top, dark part of the sky.

## Engraving

Parallel lines that swell in the shadows and thin out in the light, as on a banknote.

```html
<svg class="engraving" viewBox="0 0 1200 340" preserveAspectRatio="xMidYMax slice"></svg>
```
```css
.footer--engraving { --paper: #f3f1e6; --ink: #1f3d36; --art: clamp(180px, 28vw, 380px); }
.engraving path { fill: var(--ink); }
```
```js
function engrave(svg, rows = 46, cols = 240) {
  const W = 1200;
  const H = 340;
  const gap = H / rows;
  // Front to back: peak position, height and steepness
  const peaks = [
    { x: 560, y: 190, s: .55 }, { x: 1010, y: 175, s: .6 },
    { x: 300, y: 70, s: .72 }, { x: 760, y: 135, s: .7 }, { x: 60, y: 150, s: .6 }, { x: 1190, y: 120, s: .7 },
  ];
  const wobble = (x) => 5 * Math.sin(x / 17) + 3 * Math.sin(x / 7);
  // 0 is paper, 1 is solid ink
  const shade = (x, y) => {
    for (const p of peaks) {
      const depth = y - (p.y + Math.abs(x - p.x) * p.s + wobble(x));
      if (depth < 0) continue;
      if (depth < 5) return 0; // thin white outline separates the mountains
      const crest = p.x + 16 * Math.sin((y - p.y) / 24);
      const mist = 1 - .55 * Math.min(1, (y - p.y) / 200);
      return (x > crest ? .88 : .34) * mist;
    }
    const sun = Math.hypot(x - 900, y - 72);
    if (sun < 42) return 0;
    return (.14 + .16 * Math.min(1, sun / 400)) * Math.min(1, y / 70); // the sky fades out at the top
  };
  let d = '';
  for (let r = 0; r <= rows; r++) {
    const upper = [];
    const lower = [];
    for (let c = 0; c <= cols; c++) {
      const x = (c / cols) * W;
      const y = r * gap + 4 * Math.sin(x / 130 + r * .1);
      const t = (gap * shade(x, y)) / 2;
      upper.push(`${x.toFixed(0)} ${(y - t).toFixed(1)}`);
      lower.unshift(`${x.toFixed(0)} ${(y + t).toFixed(1)}`);
    }
    d += `M${upper.join('L')}L${lower.join('L')}Z`;
  }
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  svg.replaceChildren(path);
}
engrave(document.querySelector('.engraving'));
```

The drawing never changes, so for a live site run this once, save the SVG as a file and load it lazily. Change `peaks` and `shade` to draw a different scene.

## Film grain

A soft colour field with fine photographic noise on top.

```css
.footer--grain {
  --paper: #2a1220; --ink: #fff4ea;
  padding-bottom: clamp(96px, 16vw, 220px);
  background:
    radial-gradient(90% 90% at 85% 110%, #e8743b 0%, #b83a3f 35%, transparent 75%),
    radial-gradient(70% 90% at 10% 120%, #7a2a63 0%, transparent 70%),
    var(--paper);
}
.footer--grain::after {
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  opacity: 0.42; mix-blend-mode: overlay; /* raise or lower opacity to taste */
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='2.4 0 0 0 -.7 2.4 0 0 0 -.7 2.4 0 0 0 -.7 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

This style needs no artwork, so leave `.footer-art` out. Keep the grain still, because moving noise is distracting and uses battery. Too much grain makes small text hard to read.
