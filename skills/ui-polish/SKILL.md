---
name: ui-polish
description: Audits and fixes the visual design of an existing website or app using 53 rules plus 10 typography details, covering hierarchy, spacing, typography, colour, contrast, icons, buttons, forms, tables, shadows, dark mode and loading states. Use when the user says their site or app looks generic, cluttered, unfinished, inconsistent or AI-generated, or asks to polish, clean up, refine or improve the UI. For animation use motion-polish instead, for confusing flows or structure use ux-laws, and for behaviour such as form validation, toasts or theme flash use frontend-details. To choose a new visual style, palette or fonts, use art-direction.
---

# UI Polish

Make an existing interface easier to read and more consistent without changing what the product does. Implement the fixes; do not stop at a list of recommendations unless the user asked only for a review.

## Workflow

1. **Inspect.** Find the framework, styling approach, shared components, design tokens and main user journeys. Run the app and look at the screens if you can.
2. **Audit.** Go through the 53 rules and note where each one is broken, with file and line. Skip rules that do not apply. For blogs, marketing pages, documentation or any request about fonts and text, also read [references/typography.md](references/typography.md).
3. **Fix in order of reach.** Tokens first, then shared components, then the main user journeys, then single screens.
4. **Verify.** Check mobile (about 375px), tablet (about 768px) and desktop (about 1440px). Run the project's own lint, type-check, tests and build.
5. **Report** using the format at the end.

## Guardrails

- Keep the existing brand. Refine it; do not invent a new one.
- Reuse the current framework, components and dependencies. Do not add a UI library for something CSS can do.
- Do not change business logic, APIs, database schemas, authentication, billing, analytics or SEO metadata.
- Never remove a label, status or message that a user needs to understand the screen or that assistive technology relies on.
- Never invent product facts, metrics, customers or testimonials to fill a space.

## The 53 rules

### Remove noise

**1. Delete filler badges.** Remove pills such as "New", "AI-powered" or "Now live" when they tell the user nothing they can act on. Keep badges that show real status, category or count.

**2. Drop redundant labels.** Remove small eyebrow text or captions that repeat the heading beside them. Form labels are not redundant: keep them visible (rule 24).

**3. Remove random italics.** Do not italicise single words in headings for decoration. Keep italics for titles, quotes and genuine emphasis.

**4. Keep monospace for technical content.** Use it for code, IDs, tokens and keys. Set labels, navigation, dates and body copy in the main typeface.

**5. Remove embellishments.** Take out gradients, glows, background blobs, extra borders and shadows that do not separate, group or prioritise anything. Test: if removing it loses no meaning, leave it out.

### Build consistency

**6. Use a design system.** Move repeated values into tokens for colour, type, spacing, radius, shadow and component states, then replace the one-off values. Use the project's existing token format (CSS variables, Tailwind theme or similar).

**7. Keep icons consistent.** Use one icon family with the same stroke width, sizing steps and alignment. Give icon-only buttons an accessible name.

**8. Match nested corners (concentric radius).** Inner radius = outer radius − padding, never below 0. A card with a 20px radius and 8px padding needs a 12px radius inside.

```css
.card { --radius: 20px; --pad: 8px; border-radius: var(--radius); padding: var(--pad); }
.card > .media { border-radius: max(0px, calc(var(--radius) - var(--pad))); }
```

Skip this when the padding is larger than the outer radius; use a small token radius instead.

**9. Use one accent colour.** Take it from the existing palette and keep it for primary actions, selected states, progress and important feedback. If it appears everywhere, it highlights nothing.

### Set the hierarchy

**10. Show the actual product.** Replace abstract illustrations and stock decoration with real screens or real output. If none exist, tell the user what to capture; do not fake one.

**11. Enlarge the main feature.** Give the key action or product preview clearly more space than anything around it. Do not present every feature as an equal card.

**12. Group with spacing.** Space inside a group must be smaller than space between groups, for example 8px inside, 24px between items and 64px or more between sections. Try spacing before adding borders or boxes.

**13. Emphasise the main action.** Use one primary button per view or section, and make secondary actions quieter. Label every button with what it does: "Create invoice", not "Submit" or "OK".

**14. Write specific headlines.** Say what the user gets or does. "Send invoices in two clicks" beats "Supercharge your workflow". Only claim what the product really does.

### Refine the type and alignment

**15. Improve text contrast.** Meet WCAG AA: 4.5:1 for normal text, and 3:1 for large text, meaningful icons and control boundaries. Check muted text, placeholders, text over images, and dark mode. Calculate the ratios; do not judge by eye.

**16. Wrap headlines properly.** Avoid single leftover words and overflow, and tighten the line height as text gets larger: about 1.05–1.2 for headlines and 1.5–1.6 for body text.

```css
h1, h2, h3 { text-wrap: balance; max-width: 24ch; line-height: 1.15; }
p { text-wrap: pretty; max-width: 65ch; }
```

Adjust the widths to the layout, and check the longest realistic heading on mobile.

**17. Align by eye as well as by pixels.** Play icons, arrows and text next to icons often look off-centre when the maths is right. Nudge them by 1–2px and compare screenshots.

**18. Use tabular numbers.** Apply `font-variant-numeric: tabular-nums` to prices, timers, counters, metrics and table columns so digits do not shift. Leave numbers inside sentences alone.

### Communicate state

**19. Add loading states.** Every async action needs pending, success and error states. Block duplicate submissions, keep the button the same width while it loads, and use skeletons that match the final layout. Give every empty state one line on what belongs there and a button to add the first item.

**20. Give useful feedback.** Visibly confirm actions such as saving, copying, selecting or failing. Say what happened and, for errors, how to fix it. Do not rely on colour alone.

### Text, buttons and colour

**21. Left-align long text.** Centre only short text of up to about three lines. Use `text-align: start` so right-to-left languages also work.

**22. Keep body text at regular weight.** Use weight 400 for paragraphs and save bold for headings and key words. Avoid light weights at small sizes.

**23. Use sentence case.** Write "Create new project", not "Create New Project" or all capitals. Keep the correct capitals for names.

**24. Use visible labels, not placeholders.** A placeholder disappears when the user types. Put a label above the field, and use placeholders only for an example format.

**25. Put more space above headings than below.** A heading must sit closer to the text it introduces. Start with at least twice as much space above.

**26. Match the gap to the small text.** Between a title and its caption, or an icon and its label, start with a gap equal to the smaller text's size: 14px text, 14px gap. It must stay smaller than the space around the group.

**27. Align mixed text sizes on the baseline.** For a large price beside a small "/month", use `align-items: baseline`, not `center`.

**28. Right-align numbers in tables.** Align the column heading the same way, and use the same number of decimals throughout. Leave IDs, phone numbers and dates left-aligned.

**29. Let the text fill about half the button's height.** A 20px line height suits a 40px button.

**30. Give buttons more padding at the sides.** Use about twice as much as at the top and bottom.

**31. Make landing page calls to action bigger.** Around 52px tall with 18px text suits a hero. Inside an app, 36–44px is usually enough, with a touch area of at least 44px on mobile.

```css
.button { min-height: 40px; padding: 10px 20px; font-size: 1rem; line-height: 20px; }
.button-hero { min-height: 52px; padding: 13px 28px; font-size: 1.125rem; line-height: 26px; }
```

**32. Keep Delete away from Save.** Put destructive actions on the opposite side or in a separate section. Style them differently, and offer undo or a confirmation that names what will be deleted.

**33. Keep one hue per colour.** All shades of a brand colour should share a hue, with only lightness and strength changing. OKLCH makes this easy, because equal lightness values look about equally light in every hue. Build 5–10 steps by changing lightness, and lower the strength at the very light and very dark ends.

**34. Tint the greys.** A little blue makes neutral greys look deliberate. If the brand is warm, tint them warm instead. Keep the tint barely visible.

**35. Tint text on coloured backgrounds.** Plain grey looks dirty on colour. Use a very light or very dark version of the background's own hue, then check the contrast.

**36. Mute colours in dark mode.** Strong colours glare on dark surfaces. Make them lighter and less saturated, and use a very dark grey instead of pure black.

```css
:root {
  --brand-100: oklch(94% 0.04 262);
  --brand-600: oklch(52% 0.2 262);
  --brand-900: oklch(30% 0.1 262);
  --surface: oklch(99% 0.003 262);
  --text: oklch(24% 0.02 262);
  --text-muted: oklch(48% 0.02 262);
  --action: var(--brand-600);
  --on-action: var(--brand-100);
}
[data-theme="dark"] {
  --surface: oklch(19% 0.015 262);
  --text: oklch(93% 0.01 262);
  --text-muted: oklch(72% 0.02 262);
  --action: oklch(74% 0.11 262);
  --on-action: oklch(22% 0.06 262);
}
```

Replace hue 262 with the brand's own, then recheck the contrast.

**37. Layer the shadows.** Where a surface really needs to look raised, two or three soft shadows look more natural than one heavy one. Keep the light coming from the same direction. In dark mode, use lighter surfaces instead (rule 42).

```css
.raised {
  box-shadow: 0 1px 2px oklch(24% 0.02 262 / 0.08),
              0 4px 8px oklch(24% 0.02 262 / 0.06),
              0 12px 24px oklch(24% 0.02 262 / 0.06);
}
```

### Surfaces and colour

**38. Use see-through borders.** A solid grey border looks wrong when the background changes. A dark border with low opacity adapts to any light surface, and a light one to any dark surface.

```css
:root { --border: oklch(24% 0.02 262 / 0.12); }
[data-theme="dark"] { --border: oklch(100% 0 0 / 0.12); }
.card { border: 1px solid var(--border); }
```

These are for decoration and separation. Input outlines and other borders needed to spot a control must still reach 3:1 contrast.

**39. Blend gradients in OKLCH.** Ordinary gradients between two strong colours can turn grey in the middle. OKLCH keeps the middle colourful.

```css
.gradient {
  background: linear-gradient(90deg, #4f46e5, #f59e0b); /* older browsers */
  background: linear-gradient(90deg in oklch, #4f46e5, #f59e0b);
}
```

OKLCH passes through the hues in between. If an unwanted colour appears, use `in oklab`, which takes a direct route. Check the contrast of any text along the whole gradient. Rule 5 still applies: use a gradient only where it has a job.

**40. Match icon weight to the text.** An icon beside text should look as heavy as the letters. Start with a 1.5px line beside regular text and 2px beside semibold. Scaling changes the line: a 2px stroke on a 24px icon becomes about 1.3px at 16px. Use the icon library's stroke setting, or `vector-effect: non-scaling-stroke`.

**41. Fade the edges of scrolling areas.** A soft fade shows that a row or list continues, and works on any background.

```css
.scroller {
  --fade: 32px;
  display: flex; gap: 12px; overflow-x: auto;
  padding-inline: var(--fade); scroll-padding-inline: var(--fade); /* first and last items stay clear */
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 var(--fade), #000 calc(100% - var(--fade)), transparent);
  mask-image: linear-gradient(90deg, transparent, #000 var(--fade), #000 calc(100% - var(--fade)), transparent);
}
```

Apply it only where content really scrolls. Do not fade the only copy of important text, and check that focus outlines stay visible.

**42. Show depth in dark mode with lighter surfaces.** Shadows barely show on dark backgrounds. The closer a surface is to the user, the lighter it should be.

```css
[data-theme="dark"] {
  --surface: oklch(19% 0.015 262);         /* page */
  --surface-raised: oklch(23% 0.016 262);  /* cards */
  --surface-overlay: oklch(27% 0.018 262); /* menus and dialogs */
}
```

Two or three levels are enough. Recheck muted text on the lightest one.

**43. Blend white product photos into the page.** On a light tinted background, `multiply` makes a photo's white background disappear.

```css
.product { background: oklch(95% 0.02 262); isolation: isolate; }
.product img { mix-blend-mode: multiply; }
[data-theme="dark"] .product { background: oklch(95% 0.02 262); } /* keep a light panel */
```

It works only with a clean white background, and it slightly darkens and tints the product. Do not use it on dark surfaces, on photos of people or where exact colour matters. Use a transparent PNG or WebP there.

### Final polish

**44. Use fewer alignment lines.** Trace the left edge of every element on the screen. Each different starting point makes the page look messier. Move them onto two or three shared lines.

**45. Let highlights stick out.** When a row, link or tab gets a background on hover or selection, the text should stay lined up with the page and the background should extend past it.

```css
.list-row { margin-inline: -12px; padding: 8px 12px; border-radius: 8px; }
```

Leave at least that much space at the edge of the screen on mobile.

Table rows need a different method. A `::before` on the row becomes an extra cell and breaks the columns, so put it on the first cell:

```css
table { isolation: isolate; border-collapse: collapse; }
tbody tr { position: relative; }
tbody tr:hover > :first-child::before { content: ""; position: absolute; inset: 0 -12px; z-index: -1; border-radius: 8px; background: #0000000d; }
```

**46. Keep button labels on one line.** Use `white-space: nowrap`, shorten the label, and let a row of buttons wrap onto a new line instead. Check long translations and 200% text size, and allow wrapping if the label would be cut off.

**47. Keep the focus ring.** Never remove an outline without a clear replacement. It needs 3:1 contrast with what surrounds it.

```css
:focus-visible { outline: 2px solid var(--action); outline-offset: 2px; }
```

**48. Put urgency into words.** Red alone does not explain anything. Write "Overdue by 3 days" or "Payment failed", and use colour as support. Only state urgency that is real.

**49. Ease the gradients that fade out.** A plain fade to transparent leaves a visible edge, most often over photos. Add stops that slow down towards the end.

```css
.scrim {
  background: linear-gradient(to top, rgb(0 0 0 / .72), rgb(0 0 0 / .58) 22%, rgb(0 0 0 / .36) 46%,
    rgb(0 0 0 / .15) 70%, rgb(0 0 0 / .04) 88%, transparent);
}
```

**50. Fade overlapping items as a group.** If overlapping avatars or layers each get 50% opacity, they show through one another. Put the opacity on their parent.

**51. Tint shadows on coloured backgrounds.** A black or grey shadow looks dirty on colour. Use a darker version of the background's own hue, for example `oklch(35% 0.12 262 / 0.35)` on blue.

**52. Use slashed zeros in code.** For keys, IDs and codes, `font-variant-numeric: slashed-zero` helps people tell 0 from O. It works only if the font includes that feature.

**53. Hang the quote marks.** In large quotes, move the opening mark into the margin so the words line up.

```css
blockquote p { text-indent: -0.45em; }
@supports (hanging-punctuation: first) {
  blockquote p { text-indent: 0; hanging-punctuation: first; }
}
```

Adjust the distance to the font, and leave room for it on mobile.

## Final check

- [ ] The purpose of each main screen and its next action are clear within a few seconds.
- [ ] No horizontal overflow, clipped text or awkward headline wraps at any of the three widths.
- [ ] Hover, focus-visible, active, disabled, loading, empty and error states exist where relevant.
- [ ] Keyboard navigation works and focus is visible.
- [ ] Existing features still work and there are no new console errors.

## Report format

- **Changed:** what was fixed, with files.
- **Rules:** applied, partly applied or skipped, with a short reason for each skip.
- **Verification:** commands run and their results, and the screen sizes checked. Say plainly what was not checked.
- **Remaining:** open issues, with failures that existed before this work listed separately.
