# AOIN Block Library

A local, categorized reference library of web interaction/animation patterns (code + short descriptions) sourced from design demo sites. Used as a component reference bank when speccing the AOIN site rebuild.

> **This is reference material only.** All pulled code is here to study and reimplement — not to paste-and-ship into production, and not for redistribution. Every pattern credits its source.

## Sources

- **Codrops / Tympanus** (tympanus.net) — demo articles, most with linked CodePen/GitHub source
- **GSAP asset library** — Mason's own library; demos pulled one-by-one (URLs fed manually, or component code pasted directly into chat)

## Categories

| Folder | What goes in it |
|---|---|
| `hero/` | Hero section structures, intro reveals, first-fold treatments |
| `nav/` | Navigation behavior (sticky, transparent-to-solid, mega-menu, hover states) |
| `scroll/` | Scroll-triggered motion, pinning, parallax, scrubbed timelines |
| `hover-interaction/` | Button/card micro-interactions, magnetic effects, cursor-follow |
| `case-study-grid/` | Portfolio/work grid layouts, hover reveals, masonry vs. fixed |
| `type-motion/` | Text reveal/stagger animations, kinetic typography |
| `misc/` | Anything that doesn't cleanly fit above |

## Per-pattern structure

```
/[category]/[pattern-name]/
  source.html   (or .js/.css as relevant)
  notes.md      — what it does, why it's relevant to AOIN, source URL/credit
```

Each `notes.md` includes:

- 2–4 lines on what the pattern does and the motion logic (easing, trigger type, timing character)
- Why it's relevant to AOIN — live-system/technical-precision energy vs. generic
- A **safe-default vs. rule-break** flag — the library is biased toward genuine rule-breaks, so safe defaults (centered CTA, logo-left-nav-right, standard fade-up-on-scroll) get called out as such
- Source URL / credit

## Workflow

1. Mason pastes a URL (Codrops/Tympanus) or raw component code (GSAP library) into the chat.
2. Claude Code fetches/reads it and extracts the relevant demo code.
3. Claude Code categorizes it, writes `notes.md` with a plain-language read on the motion logic.
4. Safe defaults get flagged; rule-breaks get prioritized.
5. `INDEX.md` is regenerated periodically so the whole library can be scanned at a glance.

## Selection bias (per the AOIN brief)

Prioritize patterns relevant to:

- Real-time / technical-precision aesthetic
- Editorial typography
- Purposeful (not decorative) motion

## Rules

- Always credit the source URL in `notes.md`.
- Never reproduce a demo's exact visual identity/branding — technique, structure, and logic only.
