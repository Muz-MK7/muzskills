---
name: motion-effects
description: Chooses and builds showpiece motion effects for websites and apps from a catalogue of 59 with working CSS and JavaScript recipes, such as text scramble, count-up, parallax, glitch, page curl, holographic card, magnetic button, stacking cards, scrollytelling, pinning, horizontal scroll and liquid metal. Use when the user names one of these effects, or wants a hero, landing page, launch, scene transition, celebration, scroll effect or text animation to stand out. For everyday UI motion such as menus, buttons and dialogs, use motion-polish instead. For Lenis smooth scrolling, themed scrollbars and reveal-on-scroll, use smooth-scroll instead.
---

# Motion Effects

Pick the right effect for the moment, build it properly, and stop there. One effect that supports the message beats five that compete with it.

## Workflow

1. **Name the moment.** Find the exact element and what the motion must achieve: reveal, explain, connect two views, celebrate or set a mood. If it is a menu, form, button or other everyday control, use `motion-polish` rules instead.
2. **Choose from the table below.** If the user named an effect, build that one. Otherwise pick the simplest effect that does the job, and say why in one sentence.
3. **Read [references/setup.md](references/setup.md),** then the reference file for the chosen effect. Load only what you need.
4. **Adapt the recipe** to the project's framework, tokens and animation library. The recipes are plain CSS and JavaScript so they work anywhere; do not add a library just to match them.
5. **Verify** with the checklist at the end, in a real browser.

## Choose by goal

| Goal | Good choices |
| --- | --- |
| Make a headline land | Kinetic typography, text mask, variable font, typewriter |
| Prove a number | Count-up |
| Tell a story as people scroll | Scrollytelling, pinning, stacking cards, image sequence |
| Show a set of work or products | Cover Flow, hover image reveal, horizontal scroll, image trail |
| Make one button or card feel special | Magnetic button, holographic card, text roll |
| Smooth a change in layout | FLIP animation |
| Introduce an object | Pop-in, overshoot, line draw |
| Explain how something is built | Exploded view, line draw, split screen |
| Compare two things | Split screen, flip |
| Move between scenes or slides | Push, shape, mask or zoom-through transition |
| Celebrate a rare success | Burst, light sweep, particles |
| Add depth or atmosphere | Parallax, particles, ping-pong loop |
| Give a brand a handmade feel | Line boil, stop-motion, wiggle |
| Give a brand a technical feel | Text scramble, glitch, pixelate, liquid metal |
| Give a brand a retro feel | Split-flap display, CRT effect, Cover Flow |

## The 59 effects

Cost is the performance risk: **L** low, **M** test on a mid-range phone, **H** small areas or one-off moments only.

**[Text](references/text.md)**

| Effect | What it does | Cost |
| --- | --- | --- |
| Count-up | A number climbs to its real value | L |
| Kinetic typography | Words move to give the message rhythm | L |
| Typewriter | Text appears one character at a time | L |
| Text scramble | Random characters resolve into words | L |
| Wave text | A ripple passes through the letters | L |
| Text mask | An image or gradient shows through the letters | M |
| Variable font animation | Weight or width changes smoothly | M |
| Text on a path | Text travels along a curve | L |
| Glitch | Brief digital distortion | L |
| Split-flap display | Letters turn like an old departure board | M |

**[Transitions](references/transitions.md)**

| Effect | What it does | Cost |
| --- | --- | --- |
| Zoom through | The camera passes through one view into the next | M |
| Liquid transition | A fluid edge covers, then reveals | M |
| Mask transition | A soft edge wipes in the next view | M |
| Shape transition | The next view opens from a circle or other shape | L |
| Push transition | The new view pushes the old one out | L |
| Cube transition | Views turn like faces of a cube | M |
| Page curl | The page peels away from a corner | M |
| Blinds transition | Slats open to show the next view | M |
| Pixelate | An image breaks into blocks, then resolves as another | M |
| Shatter | An image breaks into shards | H |
| Split screen | Two scenes slide in side by side | L |
| Curved wipe transition | The next view rises with a rounded edge | L |

**[Objects](references/objects.md)**

| Effect | What it does | Cost |
| --- | --- | --- |
| Pop-in | An element scales up into place | L |
| Overshoot | Movement passes its target, then settles | L |
| Impact shake | A short, fading shake after a hit | L |
| Burst | Marks shoot out from a point | L |
| Motion trail | Fading copies follow a moving object | M |
| Flip | A card turns to show its back | L |
| Light sweep | A highlight crosses a surface | L |
| Line draw | A line draws itself | L |
| Shape morph | One shape becomes another | L |
| Liquid motion | Blobs merge and separate | H |
| Motion path | An object follows a curve | L |
| Exploded view | Layers separate to show the structure | M |
| Cover Flow | Covers turn as they pass the centre | M |
| FLIP animation | Items glide to new places when the layout changes | L |

**[Ambient and stylised](references/ambient.md)**

| Effect | What it does | Cost |
| --- | --- | --- |
| Particles | Small drifting points add atmosphere | M |
| Parallax | Layers scroll at different speeds | M |
| Kaleidoscope | Mirrored wedges make a changing pattern | H |
| Repeater | Copies of one shape form a rhythm | L |
| Stop-motion style | Movement jumps between held poses | L |
| Wiggle | A small, irregular rocking motion | L |
| Ping-pong loop | A movement plays forwards, then backwards | L |
| Line boil | Drawn lines shimmer as if redrawn by hand | H |
| Liquid metal | Flowing chrome, drawn with WebGL | H |
| CRT effect | Scan lines and glow, like an old monitor | L |

**[Pointer](references/pointer.md)**

| Effect | What it does | Cost |
| --- | --- | --- |
| Holographic card | A card tilts and shines as the pointer moves | M |
| Image trail | Images appear behind the pointer | M |
| Text roll on hover | A label rolls up and is replaced by its copy | L |
| Magnetic button | A button leans towards the pointer | L |
| Dock magnification | Icons grow near the pointer | M |
| Hover image reveal | A picture follows the pointer over a list | L |

**[Scroll](references/scroll.md)**

| Effect | What it does | Cost |
| --- | --- | --- |
| Stacking cards | Each card slides over the last | L |
| Scrollytelling | A fixed visual changes as the steps scroll by | L |
| Image sequence on scroll | Scrolling plays an object's movement frame by frame | H |
| Scroll text reveal | Words light up one after another | L |
| Pinning | One section stays still while it changes | M |
| Horizontal scroll | Scrolling down moves a row sideways | M |
| Reveal footer | The page lifts to uncover the footer | L |

## Rules

- **Limit the budget.** One showpiece effect per screen, plus at most one quiet ambient effect.
- **Leave scrolling alone.** Effects may follow the scroll position, but never change its speed or direction. If the user wants smooth scrolling itself, use the `smooth-scroll` skill.
- **Treat hover as a bonus.** Touch and keyboard users must get the same content and actions.
- **Play once.** Entrance effects run once, not every time the user scrolls past.
- **Never block the user.** Content must be readable and controls usable without waiting. Keep most effects under 800ms and scene transitions under 1 second.
- **Content comes first.** Real text stays in the HTML, so the page still works for search engines, screen readers and visitors whose JavaScript fails.
- **Reduced motion is required.** Show the final state straight away. Turn off parallax, zoom, shake and loops completely.
- **Do not flash.** Nothing may flash more than three times in any one second. Be especially careful with glitch, shatter and pixelate.
- **Give loops an off switch.** Anything that moves automatically for more than 5 seconds beside other content needs a pause control. Pause it off screen too.
- **Protect loading speed.** Do not hide the largest heading or hero image while waiting for JavaScript.
- **Do not fake it.** Count up only to real numbers.

## Final check

- [ ] The effect supports the message, and the page is not better without it.
- [ ] It works on mobile and desktop, and when triggered quickly several times.
- [ ] Reduced motion shows complete, usable content.
- [ ] Keyboard focus never lands on a hidden view, card face or copied element.
- [ ] No layout shift, horizontal scrollbar or console error.
- [ ] Scrolling and interaction stay smooth on a throttled CPU.
- [ ] Listeners, timers, observers and animation frames are cleaned up when the component is removed.

## Report format

- **Effect:** what was used, where and why, with files.
- **Tuning:** the main values to change, such as duration, distance and colour.
- **Verification:** what was tested in a browser, including reduced motion. Say plainly what was not tested.
