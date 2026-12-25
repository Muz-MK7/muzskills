# Typography details

Ten finishing rules for text. Fix the basics first: size, contrast, line length and line height. Values are starting points, so check them with the project's real font.

**1. Reserve the bold width.** When a tab or link turns bold, it gets wider and pushes its neighbours. Reserve the bold width in advance.

```css
.tab { display: inline-grid; text-align: center; }
.tab::after {
  content: attr(data-label) / ""; font-weight: 700;
  height: 0; overflow: hidden; visibility: hidden;
}
.tab[aria-selected="true"] { font-weight: 700; }
```

Set `data-label` to the same text as the tab.

**2. Trim the text box.** Fonts include empty space above and below the letters, so text in buttons and badges can look too high or low. `text-box` removes it, and equal padding then looks equal.

```css
.badge { display: inline-block; padding: 4px 10px; line-height: 1.4; }
@supports (text-box: trim-both cap alphabetic) {
  .badge { padding-block: 9px; text-box: trim-both cap alphabetic; }
}
```

Some browsers do not support it yet, so keep good padding outside `@supports`. Do not use it on paragraphs.

**3. Offset the underline.** Default underlines often sit too close to the letters.

```css
a { text-underline-offset: 0.18em; text-decoration-thickness: max(1px, 0.06em); }
```

Keep links in body text underlined, because colour alone is not enough.

**4. Fix superscript spacing.** Footnote numbers push lines apart. Take them out of the line-height calculation.

```css
sup, sub { position: relative; font-size: 0.7em; line-height: 0; vertical-align: baseline; }
sup { top: -0.45em; margin-inline-start: 0.08em; }
sub { bottom: -0.2em; }
```

If the superscript is a link, make its tap area larger.

**5. Use fluid type.** Let headings grow smoothly with the screen instead of jumping at breakpoints.

```css
h1 { font-size: clamp(2rem, 1.3rem + 3vw, 4rem); }
h2 { font-size: clamp(1.5rem, 1.2rem + 1.4vw, 2.25rem); }
```

Always include a `rem` part, so text still grows when the user zooms or changes their font size. Keep body text at a steady 1rem or slightly more.

**6. Set acronyms in small caps.** A run of capitals such as NASA or HTML shouts inside a paragraph.

```css
.acronym { font-variant-caps: all-small-caps; letter-spacing: 0.04em; font-synthesis-small-caps: none; }
```

Use it in long reading text only. It needs a font with real small caps; without them, this code leaves normal capitals. Leave two-letter terms, headings and interface text alone.

**7. Use curly quotes.** Write “quotes” and it’s, not "quotes" and it's, in text people read. Use the right marks for the language, such as « » in French.

Do not change code, HTML attributes, file names, search terms or anything users copy and paste. Feet and inches use ′ and ″. Replace by hand or with a tested tool, then review the changes.

**8. Truncate in the middle.** For file names, IDs and addresses, the end often matters as much as the start.

```html
<span class="middle"><span>quarterly-sales-report-north-region-</span><span>final-v2.pdf</span></span>
```
```css
.middle { display: flex; min-width: 0; max-width: 100%; white-space: nowrap; }
.middle > :first-child { overflow: hidden; text-overflow: ellipsis; }
.middle > :last-child { flex: none; }
```

Split the text about 8–12 characters from the end in code. Both parts stay in the page, so screen readers and copying still get the full name. Offer a way to see it, such as a details view.

**9. Turn on hyphenation for narrow text.** Long words leave big gaps in thin columns, especially in languages such as German.

```css
.prose { hyphens: auto; hyphenate-limit-chars: 7 3 3; overflow-wrap: break-word; }
h1, h2, h3, button, code { hyphens: manual; }
```

It works only if the page has the correct `lang` attribute and the browser has a dictionary for that language. `overflow-wrap` is the fallback. Use `&shy;` to suggest a break in one very long word.

**10. Clamp long titles.** Limit card titles to two lines so a grid stays even.

```css
.card-title {
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2;
  overflow: hidden; line-height: 1.3; min-height: 2.6em; /* two lines, so short titles align too */
}
```

The full title must be available on the page the card opens. Never clamp prices, warnings, errors or legal text.
