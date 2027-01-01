# Muzskills

**[See the skills in action](https://muz-mk7.github.io/muzskills-site/)**: flip a few switches and watch a plain page get better.

**[Copy a piece from the gallery](https://muz-mk7.github.io/muzskills-site/gallery/)**: 24 headers, footers, heroes and effects, each with its code and a prompt for your agent.

Seventeen free skills that help AI coding agents build, improve and check real websites and apps. They work with Claude Code, Cursor, Codex, GitHub Copilot, Gemini CLI and other agents that support the [Agent Skills](https://agentskills.io) format.

```bash
npx skills add Muz-MK7/muzskills
```

## Made with Muzskills

Three pages built with Claude Code and these skills. They are concepts, so the products and prices are samples. The quoted prompts are the opening requests, with the wording tidied. Some changes were asked for afterwards.

### HungryBox

<a href="https://muz-mk7.github.io/muzskills-site/examples/hungrybox/"><img src="images/hungrybox.gif" width="720" alt="The HungryBox page scrolling from a red food truck to a burger that separates into seven labelled layers"></a>

> Follow all of these skills and create a landing page for HungryBox, a food truck fast food brand.

The agent wrote the words, drew the pictures and built the page. **[Open HungryBox](https://muz-mk7.github.io/muzskills-site/examples/hungrybox/)**

### Flowery

<a href="https://muz-mk7.github.io/muzskills-site/examples/flowery/"><img src="images/flowery.gif" width="720" alt="The Flowery page zooming through a round plaster window of orange lilies and purple orchids into a blue sky"></a>

> Make a landing page for flower bouquets, fully realistic, with flowing 3D and scrolling animations. I want it like this picture.

The skills guided the layout, scrolling, motion and accessibility. The 3D flowers were rendered in Blender, which the skills do not cover. **[Open Flowery](https://muz-mk7.github.io/muzskills-site/examples/flowery/)** (loads up to 12 MB of pictures)

### Brinebox

<a href="https://muz-mk7.github.io/muzskills-site/examples/brinebox/"><img src="images/brinebox.gif" width="720" alt="The Brinebox page scrolling from a smiling pickle jar to rows of moving labels and a wooden-framed screen"></a>

Made with `site-remake`, which was given an existing website and asked for the same structure in a new brand. The name, words, colours and drawings are all new. **[Open Brinebox](https://muz-mk7.github.io/muzskills-site/examples/brinebox/)**

## Skills

### Start

| Skill | Use it when | Try saying |
| --- | --- | --- |
| [website-builder](skills/website-builder/SKILL.md) | You want a whole site or page made from a short brief. Runs the other skills in the right order | "Make me a website for my barber shop" |
| [art-direction](skills/art-direction/SKILL.md) | The design needs its own look. Picks a concept, colours, fonts and pictures | "Give this a bold look that does not feel AI-made" |
| [landing-page](skills/landing-page/SKILL.md) | A page has to explain, sell or invite. Offers 8 heroes and 8 sections with code | "Build a hero and pricing section for my app" |
| [site-remake](skills/site-remake/SKILL.md) | You like how another site is built and want that in your own brand. Measures it, rebuilds it, then compares the two | "Make me a site like this one, in my branding: example.com" |

### Improve

| Skill | Use it when | Try saying |
| --- | --- | --- |
| [ux-laws](skills/ux-laws/SKILL.md) | People get lost, hesitate or give up. Applies 20 UX laws | "Why do people drop off during sign-up?" |
| [ui-polish](skills/ui-polish/SKILL.md) | It works but does not look right. Applies 53 design rules and 10 typography details | "Polish the UI of this app" |
| [copy-polish](skills/copy-polish/SKILL.md) | The text sounds vague or AI-written. Checks for 34 common tells | "Make this landing page sound less like AI" |

### Add style and motion

| Skill | Use it when | Try saying |
| --- | --- | --- |
| [header-styles](skills/header-styles/SKILL.md) | The header or navigation bar looks generic or fails on phones. Offers 8 styles with code | "Give my site a floating pill navbar" |
| [footer-styles](skills/footer-styles/SKILL.md) | The footer looks generic. Offers 8 styles with code | "Give my site a pen and ink footer" |
| [motion-polish](skills/motion-polish/SKILL.md) | Menus, buttons and dialogs feel stiff, slow or shaky. Applies 30 motion rules | "Make this feel smoother" |
| [motion-effects](skills/motion-effects/SKILL.md) | A hero, launch or scene change should stand out. Offers 59 effects with code | "Add a text scramble to my hero" |
| [smooth-scroll](skills/smooth-scroll/SKILL.md) | Scrolling feels plain or stiff, or the scrollbar does not match. Sets up Lenis, themed scrollbars and 12 scroll animations | "Add smooth scrolling and a scrollbar in my brand colours" |

### Check before launch

| Skill | Use it when | Try saying |
| --- | --- | --- |
| [frontend-details](skills/frontend-details/SKILL.md) | It looks right but behaves badly. Runs 12 checks, from double submits to link previews | "Check the front-end details before launch" |
| [accessibility](skills/accessibility/SKILL.md) | Everyone should be able to use it, including by keyboard and screen reader. Runs 14 checks | "Can someone use this site without a mouse?" |
| [site-speed](skills/site-speed/SKILL.md) | Pages load slowly, jump about or respond late. Covers images, fonts, scripts and Core Web Vitals | "Why is my site slow on phones?" |
| [seo-basics](skills/seo-basics/SKILL.md) | Google or AI search cannot find or understand the site. Includes a script that checks up to 50 pages | "Check my SEO before launch" |
| [security-audit](skills/security-audit/SKILL.md) | You want security, privacy and legal risks checked before launch | "Is this app ready to launch safely?" |

**Starting a new site?** Ask for `website-builder`. It uses the others as it goes, so install them all.

**Improving a site you already have?** Go in this order: `ux-laws`, `copy-polish`, `ui-polish`, `motion-polish`, `frontend-details`, `accessibility`, `site-speed`, `seo-basics`, then `security-audit`.

## Install

You need [Node.js](https://nodejs.org) for the `npx` commands. Run them inside your project. The installer asks which skills and which agents you want.

```bash
npx skills add Muz-MK7/muzskills
```

| You want | Command |
| --- | --- |
| Every skill, for every supported agent | `npx skills add Muz-MK7/muzskills --all` |
| One skill | `npx skills add Muz-MK7/muzskills --skill ui-polish` |
| Only certain agents | `npx skills add Muz-MK7/muzskills --agent cursor codex` |
| To use them in all your projects | `npx skills add Muz-MK7/muzskills --global` |
| To see the list first | `npx skills add Muz-MK7/muzskills --list` |
| The latest versions | `npx skills update` |

Agent names for `--agent` include `claude-code`, `cursor`, `codex`, `github-copilot` and `gemini-cli`. The installer is the open source [skills](https://github.com/vercel-labs/skills) tool.

### Without npx

Download this repository and copy the folders you want from `skills/` into your agent's skills folder:

| Agent | In one project | In all projects |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Cursor, Codex, GitHub Copilot, Gemini CLI | `.agents/skills/` | See your agent's documentation |

If your agent does not support skills, add the skill's folder to your project and tell the agent: "Read `ui-polish/SKILL.md` and follow it."

## Use

Start a new chat after installing, then describe what you want:

> Polish the UI of the pricing page.

You can also name the skill, which works in any agent:

> Use the ui-polish skill to review the landing page. Do not change anything yet.

In Claude Code, you can type `/ui-polish` followed by your request.

Every skill except `security-audit` can edit your code, so commit your work first. The security audit only writes reports until you approve fixes. It is not legal advice.

## Testing

The code samples were run in Chrome, with and without reduced motion where it applies. The checking scripts were run on pages with planted mistakes and on finished sites. The `site-remake` scripts were run on four sites, including one full remake. They have not yet been tested in Safari, Firefox or on real phones. If something does not work for you, please [open an issue](https://github.com/Muz-MK7/muzskills/issues).

## Who made this

Hi, I'm MuzMK7, a full-stack engineer. I break things on both ends, then fix them. I'm the founder of LinkToLaw, co-founder of [GrowBaby](https://growbaby.io) and CTO of HalalMe.

See my work at **[muzmk7.com](https://www.muzmk7.com/)**.

## Credits

The `smooth-scroll` skill uses [Lenis](https://github.com/darkroomengineering/lenis) by darkroom.engineering, which is free under the MIT licence. It is not included in this repository.

## Licence

[MIT](LICENSE). You can use, change and share these skills, including in commercial work.
