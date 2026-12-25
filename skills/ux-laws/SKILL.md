---
name: ux-laws
description: Reviews and improves how a website or app is structured and how its user journeys work, using 20 UX laws such as proximity, cognitive load, progressive disclosure, Tesler's law, the default effect and the peak-end rule. Use when users get lost, drop off, hesitate or make mistakes, when a screen feels overwhelming, or when the user asks for a UX review, better onboarding, forms, navigation, pricing or checkout, or names a UX law. For visual styling use ui-polish instead.
---

# UX Laws

Use these laws to find out why a screen or journey is hard to use, then fix the cause. They describe tendencies, not guarantees: real user evidence always beats a law.

## Workflow

1. **Pick the journey.** Choose the one the user named, or the most important one, such as sign-up, checkout or the core task. Write down what the user wants to finish.
2. **Walk through it.** Run the app if you can. Count the steps, decisions, fields and things the user must remember. Include errors, empty states and the final screen.
3. **Find the causes.** Check the laws below. Record the screen, the evidence, the law and the likely effect on the user. Ignore laws that do not explain a real problem.
4. **Rank** by harm to the user, then by how many people meet the problem, then by effort.
5. **Fix.** Make layout, grouping, wording and ordering changes directly. **Ask first** before removing a feature, field or step, changing a default, or altering business rules, data collection, pricing or consent.
6. **Verify** by completing the journey again, on mobile and with a keyboard. Then report.

If the user asked only for a review, stop after step 4 and present the findings.

## Never use these laws to manipulate

- No pre-ticked consent, marketing, add-ons or paid upgrades.
- No fake progress, fake urgency, false scarcity or invented popularity.
- No hiding of costs, risks, cancellation or privacy choices behind "progressive disclosure".
- Cancelling must be as easy to find as signing up.

## The 20 laws

### Seeing what belongs together

**1. Law of proximity.** People read things that are close together as a group.
- **Look for:** labels midway between two fields, or buttons far from what they affect.
- **Fix:** make the space inside a group clearly smaller than the space around it.

**2. Law of common region.** A shared border or background makes items look like one group.
- **Look for:** related controls that spacing alone does not hold together, or cards nested inside cards.
- **Fix:** put one container around the group. Use it only when spacing is not enough.

**3. Law of similarity.** Things that look alike are expected to act alike.
- **Look for:** links styled like plain text, static tags that look like buttons, or one action with several styles.
- **Fix:** give each role one style, and use it everywhere.

**4. Uniform connectedness.** Items joined by a line, shape or colour look more related than items that are only close.
- **Look for:** steps, timelines or parent and child items with an unclear relationship.
- **Fix:** connect them visibly, for example with a line between steps or a tab joined to its panel.

**5. Law of Prägnanz.** People see complex shapes in the simplest way they can.
- **Look for:** broken grids, unusual icons and layouts with no clear structure.
- **Fix:** use simple shapes, clear alignment and familiar icons with text labels.

### Attention and memory

**6. Von Restorff effect.** The item that differs from the rest is the one people remember.
- **Look for:** several highlighted items competing, or a main action that looks like everything else.
- **Fix:** make one thing stand out per view. Do not rely on colour alone.

**7. Serial position effect.** People remember the first and last items in a list best.
- **Look for:** key navigation items or important points buried in the middle.
- **Fix:** put the most important items first and last. Keep a natural order, such as dates or A–Z, where people expect it.

**8. Recognition over recall.** Recognising an option is easier than remembering it.
- **Look for:** codes, formats or earlier choices the user must remember from another screen.
- **Fix:** show recent items, suggestions, examples and a summary of earlier choices. Never block pasting or password managers.

**9. Cognitive load.** People can only hold and process so much at once.
- **Look for:** dense screens, jargon, many choices of equal weight, and instructions far from where they are needed.
- **Fix:** remove what is not needed, split information into chunks, use plain words and give help in place.

### Simplicity and priority

**10. Occam's razor.** Between two designs that work equally well, choose the simpler one.
- **Look for:** extra steps, settings, dialogs or elements that change nothing for the user.
- **Fix:** remove one at a time, and stop when removing more would hurt the task.

**11. Tesler's law.** Some complexity cannot be removed. Either the user deals with it or the product does.
- **Look for:** asking users for things the system can work out, such as time zone, card type or formatting.
- **Fix:** move that work into the product: detect, prefill, accept several formats, and let the user correct it.

**12. Pareto principle.** A small share of features often gets most of the use. The 80/20 split is a rule of thumb.
- **Look for:** every feature having equal space, or the core task hidden among rare ones.
- **Fix:** use analytics to find the main tasks and make them fastest. Without data, say it is an assumption. Keep rarely used but critical features, such as export, security and accessibility options, easy to find.

**13. Progressive disclosure.** Show what is needed now, and reveal the rest on request.
- **Look for:** advanced options shown to everyone, or long forms on one screen.
- **Fix:** show the common options and put the rest behind a clearly named control. Keep it to one extra level where possible, and never hide errors or costs.

### Motivation and finishing

**14. Goal-gradient effect.** People speed up as they get closer to a goal.
- **Look for:** long processes with no sign of progress.
- **Fix:** show real progress and what remains. Count steps the user has truly completed, never invented ones.

**15. Zeigarnik effect.** Unfinished tasks tend to stay on people's minds. Evidence for the memory effect is mixed, so use it lightly.
- **Look for:** abandoned drafts or setups with no way back.
- **Fix:** save progress automatically and offer a clear "Continue where you left off". Let people dismiss it.

**16. Parkinson's law.** Work expands to fill the time available.
- **Look for:** open-ended tasks and long forms with no sense of size.
- **Fix:** state a realistic time, such as "Takes about 2 minutes", and shorten the task with autofill and good defaults. Avoid countdowns; if a time limit is essential, let people extend it.

**17. Default effect.** People usually keep the option that is already selected.
- **Look for:** empty settings that force a decision, or defaults that serve the business more than the user.
- **Fix:** preselect the safest and most useful option, label it, and make it easy to change. Leave consent and paid extras unselected.

### The whole experience

**18. Aesthetic-usability effect.** Attractive interfaces are often seen as easier to use, which can also hide real problems.
- **Look for:** unfinished visuals that reduce trust, or praise for the look while tasks still fail.
- **Fix:** fix the task first, then use `ui-polish`. Judge by whether people finish, not by compliments.

**19. Paradox of the active user.** People start using a product straight away instead of reading instructions, even when reading would save time.
- **Look for:** compulsory tours, long welcome text, and features explained only in documentation.
- **Fix:** let people start the real task, with useful starter content and short tips at the point of need. Make tours skippable and make actions easy to undo.

**20. Peak-end rule.** People judge an experience mostly by its most intense moment and its ending.
- **Look for:** painful errors, and journeys that end on a blank or generic page.
- **Fix:** repair the worst moment first. End with a clear confirmation, what happens next and one useful action. Include cancellations and support in this.

## When laws disagree

| Conflict | Choose |
| --- | --- |
| Progressive disclosure or recognition | Keep frequent options visible and hide only rare ones |
| Occam's razor or Tesler's law | Remove needless complexity, and let the product handle what remains |
| Standing out or similarity | Keep one exception per view and everything else consistent |
| Fewer steps or lower cognitive load | Prefer several easy steps to one confusing screen |
| Any law or accessibility, honesty or user evidence | Accessibility, honesty and evidence win |

## Final check

- [ ] The journey can be completed on mobile and with a keyboard.
- [ ] Every screen has one clear next step.
- [ ] Users never need to remember something the product already knows.
- [ ] Errors explain the fix and keep what the user typed.
- [ ] Defaults, costs and progress are honest.
- [ ] Existing features still work, and the project's lint, type-check, tests and build were run.

## Report format

For each finding:

| Screen | Problem and evidence | Law | Fix | Status |
| --- | --- | --- | --- | --- |

Then add:

- **Before and after:** steps, fields and decisions in the journey.
- **Needs your decision:** changes that require approval, with a recommendation.
- **Assumptions:** what real users or analytics should confirm, and what to measure.
- **Verification:** commands run and journeys tested. Say plainly what was not checked.
