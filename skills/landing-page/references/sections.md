# Page sections

Add the base, then the sections the page needs. Replace the colours and sample text. The sample facts must never reach a live page.

```css base
.part { --ink: #1c1917; --soft: #57534e; --line: rgb(28 25 23 / .18); --accent: #b91c1c; --panel: #f5f0e8; box-sizing: border-box; padding: clamp(56px, 8vw, 112px) clamp(20px, 5vw, 72px); background: #fff; color: var(--ink); }
.part *, .part *::before, .part *::after { box-sizing: border-box; min-width: 0; }
.part > * { max-width: 1160px; margin-inline: auto; }
.part h2 { margin-block: 0; font-size: clamp(1.75rem, 1.2rem + 2.4vw, 3.25rem); line-height: 1.08; text-wrap: balance; }
.part h3 { margin: 0; font-size: 1.25rem; line-height: 1.3; }
.part p { margin-block: 8px 0; line-height: 1.55; text-wrap: pretty; }
.part ul, .part ol { padding: 0; list-style: none; }
.part a { color: inherit; text-underline-offset: .25em; }
.part :focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }
.part-button { display: inline-block; padding: 13px 26px; border-radius: 12px; background: var(--accent); color: #fff !important; font-weight: 700; line-height: 24px; text-align: center; text-decoration: none; }
```

## Proof strip

Two to four numbers that are true, dated and checkable. Leave it out if there are none.

```html
<section class="part proof" aria-label="In numbers">
  <dl>
    <div><dt>boxes delivered in 2025</dt><dd>18,400</dd></div>
    <div><dt>arrived on the day we said</dt><dd>97%</dd></div>
    <div><dt>drivers, all on our payroll</dt><dd>12</dd></div>
  </dl>
</section>
```
```css
.proof { padding-block: clamp(28px, 4vw, 48px); background: #1c1917; color: #fafaf9; }
.proof dl { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 24px 56px; margin-block: 0; }
.proof dl > div { display: flex; flex-direction: column-reverse; }
.proof dd { margin: 0; font-size: clamp(2rem, 1.4rem + 2.6vw, 3.5rem); font-weight: 700; line-height: 1.1; }
```

Say where a number comes from and for which period. Use customer logos only with permission.

## Feature mosaic

One large feature and a few small ones, so the page shows which matters most.

```html
<section class="part">
  <h2>Less time counting stock</h2>
  <ul class="mosaic">
    <li class="is-main"><div><h3>Scan a shelf in one go</h3><p>Hold up your phone. It counts what it sees and lists what is short.</p></div><img src="before.jpg" width="640" height="360" alt="Phone counting tins on a shelf"></li>
    <li><h3>Orders write themselves</h3><p>Low items go on the next order. You approve it.</p></li>
    <li><h3>Works in the cellar</h3><p>No signal needed. It syncs when you are back upstairs.</p></li>
  </ul>
</section>
```
```css
.mosaic { display: grid; grid-template-columns: 2fr 1fr; gap: 16px; margin-block: 40px 0; }
.mosaic li { display: flex; flex-direction: column; justify-content: end; padding: 28px; border-radius: 20px; background: var(--panel); }
.mosaic .is-main { grid-row: span 2; justify-content: space-between; gap: 28px; overflow: clip; padding-bottom: 0; background: #fde68a; }
.mosaic .is-main h3 { font-size: clamp(1.5rem, 1.1rem + 1.4vw, 2.25rem); }
.mosaic img { display: block; width: 100%; height: auto; border-radius: 12px 12px 0 0; }
@media (max-width: 760px) { .mosaic { grid-template-columns: minmax(0, 1fr); } }
```

If all the features matter equally, a plain list is more honest than a mosaic.

## Steps

Three or four things that happen, in order. Use numbers only because the order is real.

```html
<section class="part">
  <h2>From photo to finished chair</h2>
  <ol class="steps">
    <li><h3>Send a photo</h3><p>We reply with a price within two working days.</p></li>
    <li><h3>Drop it off</h3><p>Or we collect it, if you live inside the ring road.</p></li>
    <li><h3>Sit down again</h3><p>Most chairs take three weeks.</p></li>
  </ol>
</section>
```
```css
.steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 32px; margin-block: 40px 0; counter-reset: step; }
.steps li { position: relative; padding-top: 72px; counter-increment: step; }
.steps li::before { content: counter(step); position: absolute; top: 0; left: 0; display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--ink); color: #fff; font-weight: 700; }
.steps li::after { content: ""; position: absolute; top: 24px; left: 60px; right: -20px; border-top: 2px solid var(--line); }
.steps li:last-child::after { display: none; }
@media (max-width: 760px) {
  .steps { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .steps li { min-height: 48px; padding: 8px 0 0 68px; }
  .steps li::after { inset: 56px auto -20px 23px; border-top: 0; border-left: 2px solid var(--line); }
}
```

## Comparison

An honest table, including where the other choice is better.

```html
<section class="part">
  <h2>Repair or replace?</h2>
  <div class="table-scroll" role="region" aria-label="Repair or replace" tabindex="0">
    <table class="versus">
      <thead><tr><td></td><th scope="col">Repair with us</th><th scope="col">Buy new</th></tr></thead>
      <tbody>
        <tr><th scope="row">Usual cost</th><td>£60 to £140</td><td>£180 and up</td></tr>
        <tr><th scope="row">How long</th><td>Three weeks</td><td>Next day</td></tr>
        <tr><th scope="row">Matches the set</th><td>Yes</td><td>Rarely</td></tr>
      </tbody>
    </table>
  </div>
</section>
```
```css
.table-scroll { margin-top: 32px; overflow-x: auto; }
.versus { width: 100%; min-width: 440px; border-collapse: collapse; text-align: start; }
.versus th, .versus td { padding: 16px; border-bottom: 1px solid var(--line); text-align: start; vertical-align: baseline; }
.versus tbody th { padding-left: 0; font-weight: 600; }
.versus th:nth-child(2), .versus td:nth-child(2) { background: #fef3c7; font-weight: 700; }
```

Compare with a real alternative, including doing nothing. Check facts about named competitors, and date them.

## Pricing

Two or three choices, the full price, and what each one is for.

```html
<section class="part">
  <h2>Pay for the chairs you use</h2>
  <ul class="prices">
    <li><h3>One chair</h3><p>For people who work alone.</p><p class="price"><strong>£12</strong> a month</p><ul><li>Online booking</li><li>Text reminders</li></ul><a href="#one">Choose one chair</a></li>
    <li class="is-main"><h3>Up to six chairs</h3><p>For most salons.</p><p class="price"><strong>£39</strong> a month</p><ul><li>Everything in One chair</li><li>Staff rotas and holidays</li><li>Stock list</li></ul><a class="part-button" href="#six">Choose six chairs</a></li>
  </ul>
  <p>Prices include VAT. Cancel any month from your settings.</p>
</section>
```
```css
.prices { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 16px; margin-block: 40px 24px; }
.prices > li { display: flex; flex-direction: column; padding: 32px; border-radius: 20px; background: var(--panel); }
.prices > .is-main { --tick: #fbbf24; background: #1c1917; color: #fafaf9; }
.price { display: flex; align-items: baseline; gap: 8px; }
.price strong { font-size: clamp(2.5rem, 2rem + 2vw, 3.5rem); line-height: 1.1; font-variant-numeric: tabular-nums; }
.prices ul { display: grid; gap: 8px; margin: 20px 0 28px; }
.prices ul li { position: relative; padding-left: 28px; }
.prices ul li::before { content: ""; position: absolute; inset: .25em auto auto 0; width: 18px; height: 18px; background: var(--tick, #a16207); mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' fill='none' stroke='%23000' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 9.5l4 4 8-9'/%3E%3C/svg%3E") no-repeat; }
.prices > li > a:last-child { margin-top: auto; padding-block: 13px; font-weight: 700; }
.prices .is-main :focus-visible { outline-color: #fff; }
```

Include tax and every unavoidable cost. Write "Most popular" only if it is.

## Questions

Real questions from real people, answered in the first sentence.

```html
<section class="part questions">
  <h2>Before you book</h2>
  <div>
    <details name="faq"><summary>What if it rains?</summary><p>We come anyway. Rain does not affect the cleaning. If there is lightning we move the visit, and it costs you nothing.</p></details>
    <details name="faq"><summary>Do I need to be home?</summary><p>No. We need an outside tap and an open gate.</p></details>
    <details name="faq"><summary>Will it damage the joints?</summary><p>Loose sand can wash out. We refill the joints before we leave.</p></details>
  </div>
</section>
```
```css
.questions { display: grid; grid-template-columns: 1fr 2fr; gap: 24px 64px; }
.questions > * { width: 100%; margin-inline: 0; }
.questions details { border-top: 1px solid var(--line); }
.questions details:last-child { border-bottom: 1px solid var(--line); }
.questions summary { display: flex; justify-content: space-between; gap: 16px; padding-block: 18px; font-size: 1.125rem; font-weight: 600; list-style: none; cursor: pointer; }
.questions summary::-webkit-details-marker { display: none; }
.questions summary::after { content: ""; flex: none; width: 10px; height: 10px; margin: 6px 4px 0; border: solid currentColor; border-width: 0 2px 2px 0; rotate: 45deg; }
.questions details[open] summary::after { rotate: -135deg; translate: 0 5px; }
.questions details p { margin: 0 0 20px; max-width: 60ch; }
@media (max-width: 760px) { .questions { grid-template-columns: minmax(0, 1fr); } }
```

It works without JavaScript, and find in page can open the answers in most browsers. Put anything everyone needs to know outside it.

## Testimonial

One specific quote from a real, named person beats a wall of praise.

```html
<section class="part quote">
  <figure>
    <blockquote><p>We stopped losing Mondays to the stock count. It now takes one person twenty minutes.</p></blockquote>
    <figcaption><b>Name of a real customer</b><br>Their job and company</figcaption>
  </figure>
</section>
```
```css
.quote { background: #fecdd3; }
.quote figure { margin-block: 0; }
.quote blockquote { margin: 0; }
.quote blockquote p { margin: 0; max-width: 24ch; font-size: clamp(1.75rem, 1.1rem + 3vw, 3.5rem); line-height: 1.12; text-wrap: balance; }
.quote blockquote p::before { content: "“"; margin-left: -.45em; }
.quote blockquote p::after { content: "”"; }
.quote figcaption { margin-top: 28px; line-height: 1.5; }
```

Get written permission for the words, the name and any photo. Do not change the meaning when you shorten it. No real quote yet? Leave the section out.

## Closing action

Repeat the one action, with the last doubt answered.

```html
<section class="part closing">
  <h2>Send a photo of the chair</h2>
  <div><p>We will tell you if it is worth fixing, and what it costs. If it is not, we will say so.</p><a class="part-button" href="#quote">Send a photo for a price</a></div>
</section>
```
```css
.closing { --accent: #2a1005; display: grid; grid-template-columns: 1fr 1fr; gap: 24px 64px; align-items: end; background: #f97316; color: #2a1005; }
.closing > * { width: 100%; margin-inline: 0; }
.closing p { margin: 0 0 24px; max-width: 44ch; font-size: 1.125rem; }
@media (max-width: 760px) { .closing { grid-template-columns: minmax(0, 1fr); } }
```

Use the same words as the hero's button.
