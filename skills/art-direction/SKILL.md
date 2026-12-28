---
name: art-direction
description: Creates a distinctive visual direction for a new website, landing page or brand refresh, covering the concept, colour palette, typefaces, pictures, shapes and one memorable idea, with a contrast checker and 8 starting directions. Use when starting a design from nothing, when the user has no brand colours or fonts, wants something unique, bold, premium or creative, asks for a colour palette, font pairing, moodboard or visual style, or says a design looks like every other AI-made site. For fixing the details of an existing design use ui-polish instead. To follow the design of a site the user links to use site-remake.
---

# Art Direction

Decide what a site looks like, and why, before building it. A direction is a set of choices that belong to this subject and would look wrong on another.

## Workflow

1. **Read what exists.** Logo, colours, photos, packaging, shop front, writing. If there is a brand, work inside it.
2. **List the subject's world.** Write 15–20 real things from it: tools, materials, places, signs, sounds, times of day, printed matter. For a bakery: flour sacks, price tags, brown paper, 5am, scales, string.
3. **Write the concept in one sentence** that joins two of them to the page. "The page runs from lunch to late: it opens at noon and ends with the truck lit up at night." If it could describe a different company, try again.
4. **Choose palette, type, picture and shape** from that sentence, using the sections below.
5. **Pick one memorable idea.** One thing a visitor would describe to a friend. Keep everything around it calm.
6. **Test it on one screen.** Build only the first screen and look at it. Run the checks below before building more.
7. **Write it down** as tokens and a short note, so later work stays consistent.

If the user wants to choose, offer two or three directions that differ in idea, not only in colour, and recommend one.

## The look to avoid

These are what a tool produces when nobody made a decision. Any one can be right with a reason. Several together mean there was no direction.

- Purple to blue gradients, glowing blobs, and text filled with a gradient
- Cream background, elegant serif and rust-coloured accent
- Near-black background with one neon accent
- A small rounded badge, a centred headline, two buttons and a floating screenshot
- Three equal cards, each with an icon, a title and two lines
- Every corner rounded the same, every card with a thin border and soft shadow
- Emoji as icons, tiny capitals above every heading, 01 / 02 / 03 beside sections
- One word of the headline in another colour or in italics
- The same default typeface as every other new site

## Colour

Take colours from real things in the subject's world, then give each one job.

| Role | Job | How much |
| --- | --- | --- |
| **Ground** | The main surface. Choose a real colour, a deep tone or clean white | Most of the page |
| **Ink** | Text. Very dark or very light, tinted towards the ground | All reading text |
| **Accent** | Actions and the most important thing on a screen | Small and rare |
| **Support** | One or two more, for pictures, bands and states | Now and then |

- **Commit.** Fill whole bands from edge to edge. A pale tint of everything reads as undecided.
- **Give the accent room.** It must stand out from the ground *and* from the pictures.
- **Let the page travel.** Moving through related grounds from section to section can tell the story. Keep the accent the same throughout.
- **Decide on dark mode.** Either design a second palette with the same idea at night, or commit to one look and set `color-scheme` to match.
- **Measure.** Text needs 4.5:1. Large text, icons and control outlines need 3:1.

[scripts/contrast.mjs](scripts/contrast.mjs) checks a whole palette at once and needs nothing installed. Give it the text colours, then the backgrounds:

```bash
node path/to/art-direction/scripts/contrast.mjs --text "#2a1410,#c8231b" --on "#ffffff,#ffc527"
```

## Type

One typeface with character for headings, and one quiet, readable typeface for everything else. Two is enough.

- **Start from the subject's lettering.** How does its world write? Shop signs, ship names, lab labels, tickets, road signs, book spines.
- **Let the display face be loud, and use it little.** Large sizes, few words, tight line height.
- **Judge the real headline,** not the alphabet. Check the numbers, £ $ €, and accents or scripts the content needs.
- **Pair by contrast.** Heavy with plain, wide with narrow, or serif with sans. Two similar faces look like a mistake.
- **Set a scale.** Body 16–18px, then about four sizes up. The jump to the headline should be obvious.
- **Check the licence** allows web use. Host the files yourself where you can.

| Feeling | Display faces to try | With |
| --- | --- | --- |
| Loud, hand-painted, food and fun | Bowlby One, Bagel Fat One, Alfa Slab One | Figtree, Rubik |
| Tall, urgent, sport and events | Anton, Big Shoulders Display | Public Sans, Archivo |
| Bookish, careful, long reading | Newsreader, Literata, Young Serif | Source Serif 4, Libre Franklin |
| Sharp, fashion, gallery | Gloock, Libre Caslon Display | Hanken Grotesk |
| Engineered, exact, tools | Archivo at a wide width, Red Hat Display | IBM Plex Mono for data only |
| Friendly, for children and community | Baloo 2, Rubik at heavy weights | Atkinson Hyperlegible Next |
| Records, tickets, archives | Zilla Slab, Courier Prime | Schibsted Grotesk |

All are free under the SIL Open Font License. Treat them as a start: look further before settling, because popular pairings date quickly.

## Pictures

One strong picture does more than ten decorations. Choose the kind that suits what exists.

| Kind | Use when | Watch for |
| --- | --- | --- |
| **The real thing** | Real photos, screens or products exist | Poor light and mixed styles. Crop boldly, and treat them all the same way |
| **Drawn scene** | The subject is a place or an object, and no photos exist | Keep to one line weight, one light direction and a small palette |
| **Type as picture** | The words are the strongest thing | It needs a display face with real character |
| **Working demo** | It is a tool people can try | It must truly work, and quickly |
| **Pattern or diagram** | The subject is abstract, such as data or music | Make it from the subject's real shapes or data |

**When drawing in SVG:** use simple bold shapes, one outline width at the final size, one light source and the palette's own colours. Draw it large, reuse the parts, and compare it with a photo of the real object. If it is not clear what it is at 200px wide, simplify it.

Never present a generated or stock picture as the user's real product, team, place or customers. Tell them which photos to take instead.

## Shape and detail

- **Corners, lines and shadows** should come from the concept. A ticket has notches, a toy is round, a lab label is square.
- **Carry one motif through the page,** such as an awning edge, a stamp or a stitched line. Use it two or three times, not everywhere.
- **Vary the rhythm.** Follow a full, busy section with a quiet one. Avoid equal bands with the same layout.

## Eight starting directions

Use these to get moving, then change them with details from the subject.

| Direction | Ground and accent | Type | Picture | Suits |
| --- | --- | --- | --- | --- |
| **Poster** | One loud flat colour, one opposite accent | Huge, heavy | One large drawing | Food, events, launches |
| **Field guide** | Paper white, leaf or earth ink | Bookish serif, small labels | Labelled drawings | Nature, travel, education |
| **Workshop manual** | Pale grey or blue, one safety colour | Plain sans, numbers in mono | Exploded diagrams | Tools, repairs, hardware |
| **Night shift** | Deep blue or green, warm lamp-light accent | Quiet sans | Lit windows, small glows | Evening trade, hosting, security |
| **Newspaper** | White, black, one spot colour | Strong headlines in columns | High-contrast photos | Media, campaigns, reports |
| **Toy box** | Three bright flats on white | Rounded and heavy | Simple solid shapes | Children, games, communities |
| **Gallery** | One pale wall colour, black | Large, light, few words | Big photos with space around them | Portfolios, architecture, fashion |
| **Ticket office** | Manila or mint, stamp-ink accent | Slab and typewriter | Stubs, stamps, tables | Travel, booking, archives |

## Before building more

- [ ] **Swap test:** put a competitor's name on it. It should look wrong.
- [ ] **Squint test:** blurred, there is still one clear shape and one clear action.
- [ ] **Distance test:** at the size of a thumbnail, you can still tell what it is about.
- [ ] **Honesty test:** nothing pictured suggests something the user does not have.
- [ ] Contrast is measured for every text and background pair in use.
- [ ] The headline typeface has loaded, and suits the real words at 320px and at 1440px.

## Report format

- **Concept:** one sentence, and where it came from.
- **Tokens:** colours with their jobs and contrast, typefaces with licences, corner and shadow values.
- **Memorable idea:** what it is, and what was kept quiet around it.
- **Needed from the user:** real photos, logo files, brand rules, font licences.
