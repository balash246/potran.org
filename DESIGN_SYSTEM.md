# POTRAN design system

One look for every page: the app in `chennai/`, and the corrections and privacy pages.

## 1. Where it lives

- `chennai/index.html` holds the tokens for the picture app. Its `chennai/design-check.js` lists violations on a screen.
- `styles.css` holds the same colours for `corrections.html` and `privacy.html`. If you change a colour in one, change it in the other. `scripts/check_design.mjs` compares them.

## 2. Tokens

Colours come from Kanchipuram silk: peacock green with a lotus-pink edge. Each has a light and a dark value.

| Use | Light | Dark |
|---|---|---|
| Page | `#fbeaf0` | `#06262d` |
| Card | `#ffffff` | `#0f3d46` |
| Panel inside a card | `#e3f2f2` | `#06262d` |
| Text | `#0b3a45` | `#ecf7f7` |
| Quieter text | `#41626b` | `#b0ced2` |
| Line | `#66898f` | `#7fa9af` |
| Header | `#0b4a57` | `#031a1f` |
| Key figure, main button | `#b8155a` | `#ff86ae` |

- Type: Baloo Thambi 2 for headings, Hind Madurai for English text, Mukta Malar for Tamil. All served from `fonts/`, never from Google.
- Body text is 17px. Nothing is smaller than 15px.
- Corners: 24px on cards, 16px on controls. Every tap target is at least 48px.

## 3. Screens

- One job per screen, everyday words, detail behind a tap. The test: a parent who isn't technical finds it fast and easy.
- At most one pink button on a screen.

## 4. Language

- Chennai opens in English, with Tamil one tap away and remembered. Every Chennai string needs both.

## 5. Non-partisan and legal-safety rules (mandatory)

1. No red or green for pass or fail on budgets, spending, missing data or office-holders. Pink marks a key figure or the main button, never a judgement.
2. No scores, grades, stars, ranks or leaderboards.
3. Never colour a party, councillor, MLA or MP as good or bad.
4. Leave out what has no source, and link the source of what is shown.
5. A missing figure is a gap in the records. Never imply unused or misused money.

## 6. Check a change

1. Open the page at 320px, 375px and desktop width, in light and dark, and in both languages for Chennai.
2. Run `chennai/design-check.js` in the console on each picture-app screen.
3. Run:

```bash
node scripts/check_design.mjs
node scripts/check_facts.mjs
```
