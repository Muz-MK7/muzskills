---
name: website-builder
description: Plans and builds a complete website or landing page from a short brief, taking it from questions and design direction through copy, layout, motion, testing and launch, and using the other Muzskills at the right moment. Use when the user asks to create, build, design or redesign a whole website, landing page, homepage or portfolio from scratch, or says "make me a website" or "use all the skills". To rebuild a site the user links to in their own brand use site-remake. For one part only, such as a header, some copy or an animation, use that skill directly.
---

# Website Builder

Take a site from a one-line idea to something ready to publish. This skill decides the order of work. The other skills hold the detail.

## Workflow

### 1. Understand

Look in the project first: existing pages, brand files, content, framework and package scripts. Then find out only what you cannot see:

- What is it, who is it for, and what should a visitor do?
- What is true? Real names, prices, dates, contact details, customers, photos.
- Is there a logo, colours, fonts or a site they like?
- Where will it live, and where do forms go?

Ask at most four questions, in one message. If the user wants you to go ahead, choose sensible answers, and write each one in a list of **assumptions** to hand back at the end.

If they want the same site as a link they gave, in their own brand, switch to `site-remake`. If they only like its mood, carry on here.

### 2. Decide the direction

Use `art-direction`. Leave with one written concept, a palette with checked contrast, two typefaces, one kind of picture and one memorable idea. Everything after this follows it.

### 3. Plan the page

Use `landing-page` for a page that sells, explains or invites, and `ux-laws` for sites with several steps or many pages. Write the outline and the real headlines before any layout. If the headlines do not make sense read alone, fix them first.

### 4. Build

1. Use the project's own framework. For a new, mostly still site, plain HTML, CSS and a little JavaScript is enough.
2. Put colours, type, spacing, radius and motion into tokens.
3. Build the first screen, look at it, and improve it until it could belong only to this subject. Then build the rest.
4. Use `header-styles` and `footer-styles` for the two ends of the page.
5. Keep content in the HTML, so the page works before any script runs.

### 5. Refine, in this order

| Step | Skill | Leaves you with |
| --- | --- | --- |
| Words | `copy-polish` | No filler and no invented claims |
| Look | `ui-polish` | Consistent spacing, type, colour and states |
| Everyday motion | `motion-polish` | Buttons, menus and dialogs that respond well |
| Scrolling | `smooth-scroll` | Lenis if it suits the page, a themed scrollbar, a few reveals |
| One showpiece | `motion-effects` | A single memorable moment |
| Behaviour | `frontend-details` | Forms, links and phones that work properly |

### 6. Check

| Step | Skill |
| --- | --- |
| Everyone can use it | `accessibility` |
| It loads quickly | `site-speed` |
| People can find and share it | `seo-basics` |
| It is safe, if it has forms, accounts, payments or tracking | `security-audit` |

Then run the page check below and **look at every screenshot**. Most faults that spoil a page, such as squashed lettering, an empty gap or a label covering another, raise no error.

### 7. Hand over

Give the user the link or the file to open, then the report at the end.

If one of these skills is not installed, follow the step from your own knowledge and mention the missing skill once.

## Page check

[scripts/check-page.mjs](scripts/check-page.mjs) opens a page in Chrome at four widths, scrolls through it, and saves screenshots. It reports sideways scrolling, script errors, files and fonts that did not load, text that is cut off or lies on other text, links to missing sections, images without `alt`, small text, small tap targets, low contrast on plain backgrounds, and anything still hidden after scrolling. It also checks reduced motion and JavaScript turned off.

```bash
npm install --no-save playwright-core
node path/to/website-builder/scripts/check-page.mjs http://localhost:3000
```

It needs Chrome or Edge on the computer. Screenshots go to `page-check/`, which should not be committed. It cannot judge design, text over pictures and gradients, or faults inside artwork marked `aria-hidden`. Your eyes do that.

## Rules

- **Never invent proof.** No made-up customers, reviews, numbers, awards, team members or certificates. Leave the section out until it is real.
- **Mark samples.** If example prices, menus or dates are needed to show the design, say so in one small line on the page and again in the report.
- **Never fake a working form.** If nothing receives it yet, it must say that nothing was sent.
- **One idea, done fully.** A page with one strong idea beats one with eight effects.
- **Do not use every skill for the sake of it.** Skip steps the page does not need, and say which.
- **Work where asked.** Do not publish, deploy, buy a domain or push code without a clear request.

## Ready to launch

- [ ] A stranger can say what it is and what to do next after five seconds on the first screen.
- [ ] No other company could use this page by changing the name.
- [ ] Every link, form, button and menu has been used, by mouse, touch and keyboard.
- [ ] It works at 320, 375, 768 and 1440px, with reduced motion and with JavaScript off.
- [ ] All sample content is gone or clearly listed for the user.
- [ ] Title, description, icon, share image, 404 page and privacy notice are in place.

## Report format

- **Open it:** the link or file.
- **The idea:** the concept in one or two sentences.
- **Tested:** browsers, sizes and inputs. Say plainly what was not tested, such as Safari or real phones.
- **Needed from you:** facts, photos, accounts and decisions, in order of importance.
- **Assumptions:** what you chose without asking.
