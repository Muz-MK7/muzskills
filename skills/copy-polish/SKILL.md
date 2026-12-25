---
name: copy-polish
description: Finds and rewrites vague, generic or AI-sounding text on websites, apps and marketing pages, using 34 common tells such as "at its core", "more than X, it's Y" and "builds trust". Use when the user says their copy sounds like AI, robotic, generic, fluffy or too salesy, or asks to rewrite, tighten or humanise landing page, product, onboarding, email or blog text. For layout and visual design use ui-polish instead.
---

# Copy Polish

Replace empty phrases with something specific and true. The words below are not banned: each one is a sign that a sentence may be saying nothing. A sentence with no tells can still be vague, and a flagged word is sometimes the right one.

## Workflow

1. **Learn the voice.** Read the main pages, any brand guide, and text the user wrote themselves. Note who the reader is and what they need to decide or do.
2. **Find the text.** Check pages, components, translation files, metadata, emails and error messages. Run the scan below for a first pass, then read everything yourself.
3. **Test each flagged sentence.** Ask: *what would the reader lose if this were deleted?* If nothing, delete it. If there is a point, say it directly.
4. **Rewrite with facts from the project.** Use real features, numbers, names, limits and steps. If the fact is missing, ask the user or leave a clear note such as `[number of customers?]` in your report. Never put a placeholder on a live page.
5. **Read it aloud** in order, as a visitor would. Vary sentence length and remove repeated patterns.
6. **Verify.** Check that text still fits its layout, that translation keys and tests still work, and that the meaning has not changed.

If the user asked only for a review, list the findings and stop before editing.

## Do not

- Invent facts, statistics, customers, quotes or guarantees to sound specific.
- Edit legal text, real testimonials, quotations, user content, or code names without asking.
- Swap a flagged word for a synonym. "Reliable" is as empty as "dependable" without proof.
- Add slang, jokes, typos or fake personal stories to seem human.
- Remove warnings, conditions or honest uncertainty to make text shorter.

The aim is clear, honest writing. It is not a way to hide who or what wrote something.

## The 34 tells

### Empty describing words

These claim a quality without showing it. Replace the word with the evidence, or cut it.

| Tell | Do this instead |
| --- | --- |
| **1. Dependable** | Give the uptime, warranty or track record |
| **2. Quietly** | Cut it, or say what happens without the user doing anything |
| **3. Genuinely** | Cut it. It suggests the rest is not genuine |
| **4. Steady** | Give the rate, amount or period |
| **5. Practical** | Show the use: who does what with it |
| **6. Thoughtful** | Name the decision and who it helps |
| **7. Meaningful** | Say what changed and by how much |
| **8. Clearer** | Clearer than what? Describe what the reader can now see |
| **9. Modest** | Give the number |
| **10. Polished** | Name what was finished or improved |
| **11. Crowded** (as in "a crowded market") | Name the alternatives, or start with your difference |
| **12. Manageable** | Give the size: "three steps", "ten minutes a week" |
| **13. A real difference** | State the difference |
| **14. Especially valuable** | Say who it helps, and when |
| **15. Builds trust** | Show the thing that earns trust, such as a refund policy or named reviewer |

### Announcing importance

These tell the reader something is important instead of letting the fact show it.

| Tell | Do this instead |
| --- | --- |
| **16. This matters** | Delete it and state the consequence |
| **17. Why X matters** (heading) | Use the actual point as the heading |
| **18. Just as important** | Make the next point without ranking it |
| **19. At its core** | Delete it. Start with what the thing is |
| **20. Adds another layer** | Say what is added |
| **21. Broader** | Name the wider group, market or problem |
| **22. Well beyond** | Say how far, or list what else is included |
| **23. Reflects** (as in "reflects our commitment") | Say who did what |
| **24. Signals** (as in "signals a shift") | State what happened, and mark guesses as guesses |

### Ready-made sentence shapes

These are templates. One may pass, but several on a page sound automatic.

| Tell | Do this instead |
| --- | --- |
| **25. More than X, it's Y** | Say what it is. Drop the comparison nobody made |
| **26. Rather than simply** | Describe what it does |
| **27. No single** (as in "no single answer") | Give your recommendation and when it changes |
| **28. The result is** | Join the cause and effect in one sentence |
| **29. Together, these** | Cut the summary, or add a conclusion that is new |
| **30. Looking ahead** | Give the plan and date, or cut it |
| **31. What comes next** | Name the next step in the heading or button |
| **32. In plain terms** | Use only the plain version |
| **33. The good news is** | Give the news |
| **34. Often called** | Use the name your readers use, and explain it once if needed |

## Examples

| Before | After |
| --- | --- |
| More than an invoicing tool, it's a thoughtful way to run your business. | Send an invoice, track it and chase late payers from one screen. |
| Why backups matter | Restore any file from the last 30 days |
| At its core, our platform makes a real difference for busy teams. | Your team sees every order in one list, so nobody has to ask for an update. |
| The good news is that getting started is manageable. | Connect your store, choose a template, publish. |

These show the method. Use only facts that are true for the product you are editing.

## Other patterns to check

- Every list has exactly three items, or every paragraph has the same shape.
- Each section ends with a line that repeats it.
- Headings could fit any company. Swap in a competitor's name: if it still works, rewrite it.
- Many dashes, bold phrases or rhetorical questions close together.
- The page talks about "we" more than what the reader can do.

## Quick scan

Run from the project root, and change `src` to the folders that hold text. Expect false matches, such as `signals` in code.

```bash
grep -rnwiE --include='*.'{html,md,mdx,js,jsx,ts,tsx,vue,svelte,astro,json} --exclude-dir={node_modules,dist,build,.next,.git} \
  "th(is|at) matters|why .{1,40} matters?|dependabl[ey]|quietly|genuinely|steady|steadily|practical|thoughtful(ly)?|meaningful(ly)?|well beyond|clearer|builds? trust|modest|reflects?|broader|polished|crowded|manageable|signals?|at its core|often called|no single|the result is|looking ahead|together, these|what comes next|in plain terms|a real difference|the good news is|just as important|rather than simply|especially valuable|adds another layer|more than .{1,60}, it[’']s" src
```

## Report format

| Location | Before | After | Reason |
| --- | --- | --- | --- |

Then list:

- **Facts needed:** claims that need a number, source or decision from the user.
- **Left alone:** flagged words that were kept, with the reason.
- **Verification:** pages checked, and tests or builds run.
