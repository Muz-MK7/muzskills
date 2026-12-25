# Muzskills

Ten free skills that help AI coding agents fix and improve real websites and apps. They work with Claude Code, Cursor, Codex, GitHub Copilot, Gemini CLI and other agents that support the [Agent Skills](https://agentskills.io) format.

```bash
npx skills add Muz-MK7/muzskills
```

## Skills

| Skill | Use it when | Try saying |
| --- | --- | --- |
| [ux-laws](skills/ux-laws/SKILL.md) | People get lost, hesitate or give up. Applies 20 UX laws | "Why do people drop off during sign-up?" |
| [ui-polish](skills/ui-polish/SKILL.md) | It works but does not look right. Applies 53 design rules and 10 typography details | "Polish the UI of this app" |
| [copy-polish](skills/copy-polish/SKILL.md) | The text sounds vague or AI-written. Checks for 34 common tells | "Make this landing page sound less like AI" |
| [frontend-details](skills/frontend-details/SKILL.md) | It looks right but behaves badly. Runs 12 checks, from double submits to link previews | "Check the front-end details before launch" |
| [motion-polish](skills/motion-polish/SKILL.md) | Menus, buttons and dialogs feel stiff, slow or shaky. Applies 30 motion rules | "Make this feel smoother" |
| [motion-effects](skills/motion-effects/SKILL.md) | A hero, launch or scene change should stand out. Offers 59 effects with code | "Add a text scramble to my hero" |
| [smooth-scroll](skills/smooth-scroll/SKILL.md) | Scrolling feels plain or stiff, or the scrollbar does not match. Sets up Lenis, themed scrollbars and 12 scroll animations | "Add smooth scrolling and a scrollbar in my brand colours" |
| [header-styles](skills/header-styles/SKILL.md) | The header or navigation bar looks generic or fails on phones. Offers 8 styles with code | "Give my site a floating pill navbar" |
| [footer-styles](skills/footer-styles/SKILL.md) | The footer looks generic. Offers 8 styles with code | "Give my site a pen and ink footer" |
| [security-audit](skills/security-audit/SKILL.md) | You want security, privacy and legal risks checked before launch | "Is this app ready to launch safely?" |

**Improving a whole site?** Go in this order: `ux-laws`, `copy-polish`, `ui-polish`, `motion-polish`, `frontend-details`, then `security-audit`.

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

The code samples were run in Chrome, with and without reduced motion where it applies. They have not yet been tested in Safari, Firefox or on real phones. If something does not work for you, please [open an issue](https://github.com/Muz-MK7/muzskills/issues).

## Credits

Many of the design, motion and writing ideas in these skills come from short videos by **[Charles Liu](https://www.instagram.com/charles.unemployed/)** (@charles.unemployed). The explanations and code were written separately for this project. Charles Liu is not affiliated with it and has not endorsed it.

The `smooth-scroll` skill uses [Lenis](https://github.com/darkroomengineering/lenis) by darkroom.engineering, which is free under the MIT licence. It is not included in this repository.

## Licence

[MIT](LICENSE). You can use, change and share these skills, including in commercial work.
