# Design principles: kelvin.ink

## Character

A terminal late at night: quiet, precise and technical, but it speaks plainly. Green is a signal, not decoration.

## Color

Tokens are in `:root` in `src/styles/global.css`. New styles always use a token.

| Token | Value | Use |
|---|---|---|
| `--bg` / `--bg2` / `--panel` | `#0a0d0b` / `#0e1310` / `#121915` | Three background layers |
| `--line` / `--line2` | `#1e2a23` / `#2a3a30` | Borders |
| `--hi` / `--fg` / `--dim` | `#f2f6f3` / `#d6ded8` / `#93a297` | Headings / body / secondary |
| `--green` | `#4ff08a` | Main button, completed state, key emphasis |
| `--red` | `#ff8a7d` | Problems, or how things were done before |

Green is for the brand, main buttons, completed states and heading emphasis, never for large areas. Dark theme only.

## Type and layout

- Geist for text. Geist Mono only for the logo, code, data and machine output.
- Content is at most 1120px wide. Cards have a 14px radius, buttons 10px.
- Check line breaks in Chinese headings so no single character sits alone on the last line.

## Motion

- The chat demo at the top is the only choreographed motion. Everything else is a short transition or the blinking logo cursor.
- Support `prefers-reduced-motion` by showing the full content at once.

## Avoid

Eyebrows and kickers, gradient text, emoji icons, colored glows, glass effects, and three identical feature cards used as filler. Icons come from `src/components/Icon.astro`.

## Usability

- Main buttons are at least 44px high, except the small one in the desktop header (36px). Focus is clearly visible.
- Body text has at least 4.5:1 contrast.
- No sideways scrolling at 320px.

## Before shipping

1. Check `/` and `/zh/` at 320px and desktop width.
2. Open a link with `utm_source` and confirm the source still reaches the email subject.
3. Confirm the old link `/en/#faq` still works.
4. If the main heading changed, regenerate both OG images.

## To confirm with Kelvin

- "Character" is inferred from the current site.
- Three things on the site break the "Avoid" list: the header blur, the small category line above project cards, and three identical project cards. Keep or change them?
