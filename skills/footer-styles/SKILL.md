---
name: footer-styles
description: Designs and builds distinctive website footers in 8 styles with working HTML, CSS and SVG recipes, covering line and wash, long exposure, mega footer, accent colour, pen and ink, blue hour, engraving and film grain. Use when the user wants a new, better, memorable or illustrated footer, says their footer looks boring or generic, or names one of these styles. For headers and navigation bars use header-styles instead.
---

# Footer Styles

A footer has two jobs: help people who did not find what they needed, and leave a good last impression. Do the first job before the second.

## Workflow

1. **Collect the real content.** Use the site's existing pages, legal links, contact details and social accounts. Do not invent addresses, awards, phone numbers or links.
2. **Choose one style** from the table. If the user has not chosen, recommend the one that best fits the brand and say why in one sentence.
3. **Build the base** below, in the project's framework and with its tokens.
4. **Add the style** from [references/styles.md](references/styles.md). Change the colours and scene to suit the brand.
5. **Verify** with the checklist, then report.

## Choose a style

| Style | Look | Suits | Avoid for |
| --- | --- | --- | --- |
| **Line and wash** | Loose ink lines over watercolour | Travel, food, wellbeing, children's brands | Technical or corporate tools |
| **Long exposure** | Light trails at night | Transport, speed, developer and data tools | Calm or traditional brands |
| **Mega footer** | Many link columns and a huge brand name | Large sites, shops, documentation | Sites with fewer than about 10 pages |
| **Accent colour** | One solid brand colour and a clear message | Start-ups, portfolios, most small sites | Brands whose accent has poor contrast |
| **Pen and ink** | Black hatching on white | Publishing, craft, architecture | Colourful, playful brands |
| **Blue hour** | City or landscape at dusk | Hotels, property, evening events | Pages that are already dark throughout |
| **Engraving** | Fine lines like a banknote | Finance, law, heritage, spirits | Casual or youthful brands |
| **Film grain** | Soft colour with photographic texture | Music, fashion, film, studios | Dense information |

Accent colour is the simplest and safest. A mega footer can be combined with accent colour or film grain. Do not combine two illustrated styles.

## Base

```html base
<footer class="footer">
  <div class="footer-content">
    <p class="footer-lead">Make your next trip the slow one.</p>
    <nav class="footer-links" aria-label="Footer">
      <a href="/routes">Routes</a>
      <a href="/journal">Journal</a>
      <a href="/help">Help</a>
      <a href="/contact">Contact</a>
    </nav>
    <p class="footer-legal">© Example Ltd <a href="/privacy">Privacy</a> <a href="/terms">Terms</a></p>
  </div>
  <div class="footer-art" aria-hidden="true"></div>
</footer>
```
```css base
.footer {
  --paper: #fff; --ink: #1c1917; --art: 0px;
  position: relative; isolation: isolate; overflow: clip;
  padding: clamp(40px, 7vw, 88px) clamp(20px, 5vw, 72px) calc(var(--art) + 24px);
  background: var(--paper); color: var(--ink);
}
.footer-content { display: grid; gap: 28px; max-width: 1200px; margin-inline: auto; }
.footer-lead { margin: 0; max-width: 18ch; font-size: clamp(1.75rem, 4vw, 3rem); line-height: 1.1; text-wrap: balance; }
.footer-links { display: flex; flex-wrap: wrap; gap: 4px 24px; }
.footer a { display: inline-block; padding-block: 10px; color: inherit; text-underline-offset: 0.2em; }
.footer a:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.footer-legal { margin: 0; font-size: 0.875rem; }
.footer-legal a { margin-inline-start: 16px; }
.footer-art { position: absolute; inset: auto 0 0; z-index: -1; height: var(--art); }
.footer-art svg { display: block; width: 100%; height: 100%; }
```

The artwork has its own space below the text (`--art`), so it never makes the text hard to read.

## Rules

- **Links first.** Help, contact, privacy, terms and any legally required details must be easy to find.
- **Text stays text.** Keep links, the brand name and legal details out of images.
- **Decoration is silent.** Mark artwork `aria-hidden="true"`, or give images an empty `alt`.
- **Check contrast** for every link and the legal line: 4.5:1 or better.
- **Keep it light.** Aim for under 150KB of artwork after compression. Load footer images lazily.
- **Keep it still.** These styles do not need animation. If the user asks for some, use `motion-effects` and respect reduced motion.
- **Do not trap visitors.** Do not take over scrolling. A footer that the page lifts to uncover is fine only if it is shorter than the screen; use "Reveal footer" in `motion-effects`, which handles this. Infinite scrolling must not make the footer unreachable.
- **Artwork needs permission.** Draw it, generate it or license it. Do not copy a named artist's work or another site's footer.

## Final check

- [ ] Every link goes to a real page.
- [ ] It works at 375px, 768px and 1440px, with no sideways scrolling.
- [ ] Text contrast passes, and focus outlines are visible.
- [ ] The footer still reads well with the artwork removed.
- [ ] The move from the last section into the footer looks deliberate.
- [ ] It works in the site's light and dark themes, or stays the same on purpose.

## Report format

- **Style:** the one used and why, with files changed.
- **Content:** links and details included, plus anything missing that the user must supply.
- **Verification:** sizes and contrast checked. Say plainly what was not checked.
