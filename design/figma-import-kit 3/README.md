# Tounsya — Figma import kit

**What this is:** an import-ready design package for rebuilding the Tounsya app as an editable Figma file.
**What this is NOT:** a `.fig` file. This environment has no Figma connection (no Figma MCP/plugin), and a
genuine `.fig` cannot be produced without one — so per the project brief this is the honest fallback:
fully editable, layer-named **SVG screens** (real vector shapes + real text, zero flattened screenshots),
design tokens, and documentation. Everything mirrors the shipped Expo prototype in this repo.

## Contents

```
svg/                     48 editable SVG files, one folder per Figma page
  01-cover/              cover board (1440×810)
  02-foundations/        color/type/spacing/radius/logo board
  03-components/         component sheet (buttons, chips, badges, cards…)
  04-onboarding-authentication/   8 screens (390×844)
  05-home-community/     7 screens — Home, Create sheet, Community feed,
                         post-type selector, composer, post detail, comments sheet
  06-offer-request/      4 screens
  07-events/             5 screens (corrected mobile layout)
  08-travelers/          3 screens
  09-fundraisers/        3 screens (donations = external link only)
  10-matching/           4 screens (opt-in, off by default)
  11-explore-details/    2 screens
  12-messages/           3 screens
  13-profile/            5 screens
  14-prototype-flows/    flow map board
tokens/tounsya.tokens.json   Figma Variables (Tokens Studio format)
docs/screen-inventory.md     generated list of every screen
docs/components.md           component specs & variants
docs/prototype-flows.md      the 9 flows to wire in Prototype mode
assets/                      approved logo (vector SVG + source tounsya.png)
generator/                   Node scripts that build all SVGs (`node build.js`)
```

## How to import into Figma

1. Install the fonts first: **Fraunces** and **Inter** (both free on Google Fonts).
   With fonts installed, all text imports as *editable text*, not outlines.
2. Create a new Figma file with pages named `01 — Cover` … `14 — Prototype Flows`
   (matching the folder names).
3. Drag & drop each folder's SVGs onto its page. Figma imports SVG as native
   editable layers — every group has a meaningful name (`nav-tab-bar`, `event-card`,
   `btn-participate`, `comment-bubble`…).
4. **Variables:** install the free *Tokens Studio for Figma* plugin → import
   `tokens/tounsya.tokens.json` → "Create variables". Colors, spacing, radii and
   type styles land as Figma Variables/styles.
5. **Componentize:** on page 03, select each element group and press ⌥⌘K, then add
   variants per `docs/components.md`. Apply Auto Layout (⇧A) — paddings and gaps
   are listed in the doc.
6. **Prototype:** wire the 9 flows from `docs/prototype-flows.md` (sheet overlays
   slide from bottom, 220 ms, 50% navy scrim).
7. Frames are 390×844. For responsive checks set constraints per
   `docs/components.md` and test at 360/375/390/414/430.

## Non-negotiable product rules (from the client)

- Matching is **opt-in and OFF by default** — never surface people without consent.
- Anonymous posts require an alternate contact and **never** show a verified badge.
- Fundraiser donations happen on an **external page** — no in-app payment UI.
- Registration is **phone-number first** (location matters).
- The logo is the approved handshake + Tunisia mark (`assets/`) — do not redesign.
- OFFER / REQUEST are the two core actions; Community posts complement, never replace them.
- Events cards: date col 56 (48 narrow) + `minmax(0,1fr)` card, titles wrap to 2 lines,
  full-width Participate on its own row, page never scrolls horizontally.

## Regenerating

```
cd generator && node build.js
```

All screens are code-generated, so global changes (a color, a radius, a label)
are one-line edits in `generator/kit.js` followed by a rebuild.
