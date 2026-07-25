# Component documentation

Rebuild these as Figma components (with Auto Layout) after importing `svg/03-components/components.svg`.
All values reference the variables in `tokens/tounsya.tokens.json`.

## Button
- Height 52 (44 small) · radius pill · Inter SemiBold 15 · full-width on mobile forms
- Variants: `primary` teal/white · `coral` CTA · `dark` navy · `secondary` white + lineStrong border · `success` green · `gradient` coral→pink (Matching only) · `ghost` text-only blue
- Auto Layout: horizontal, center, padding 0 24, gap 8 (icon+label)
- Min touch target 44px. Disabled = 45% opacity.

## Chip (filter)
- Height 38 · radius pill · Inter Medium 14 · padding 0 16
- Variants: default (white bg, line border, ink text) · selected (coral bg, white text)
- Chip rows scroll horizontally **inside their own container** — never the page.

## Post-type badge
- Height 22 · radius pill · icon 12 + Inter SemiBold 11
- Variants: Moment (tealSoft/tealDeep, camera) · Question (blueSoft/blue, help-circle) · Information (amberSoft/#8F6400, info) · Recommendation (pinkSoft/pink, star) · General (sand/ink, edit)
- Types are always icon + text, never color alone (accessibility).

## Avatar
- Circle, brand color fill, Fraunces initial in white
- Sizes: 56 / 48 / 44 / 40 / 36 / 32 / 26
- Variant `verified`: green check badge, bottom-right, white 1.5px ring.

## Input field
- Label: overline (Inter 600 · 11 · +1.2 tracking, muted) above
- Box: field bg `#FFFDF7`, line border 1.3, radius 14, height 52 (multiline 108+)
- Focus state: teal border 2px. Error state: danger border + message below.

## Cards
- **Community post card**: radius 20, white, line border, card shadow. Header (avatar 40 + name/meta + ⋯) → type badge → text (wraps, no clipping) → optional media 120h radius 14 → actions row (like · comment/answer count · share). Question cards may show the green "Best Answer" pill.
- **Event card**: timeline grid = date column 56 (48 on ≤360) + 12 gap + card `minmax(0,1fr)`. Card radius 22, media band 96, title Inter SemiBold 20 wrapping to max 2 lines, meta 14, organizer row with going-count, then **full-width Participate button (46h) on its own row**. Variants: default (coral "Participate") / joined (green "Going — tap to cancel" + check).
- **Listing row**: 96h, 72px motif tile, category badge, 1-line title (truncate), sub, price right-aligned (green when Free).
- **Fundraiser card**: progress bar 8h radius 4, sand track, coral fill; raised/goal/donors row.

## Comment / Answer
- Avatar 32 + bubble (white, line border, radius 14); best answer = greenSoft bg + green border + green "Best Answer" pill
- Footer: like count · Reply · (author of a question only) "Mark as Best Answer"
- Replies indent 34px and nest under the parent.

## Bottom navigation
- 88h white bar, top hairline, 4 tabs (Home, Explore, Messages, Profile; active = coral)
- Central Create: 60px coral circle with white plus, raised above the bar with 4px white ring. Never decorative — opens the Create sheet.

## Bottom sheets
- Radius 28 top, cream bg, 44×5 handle, scrim rgba(16,26,38,0.5)
- Comments sheet: max 82% height, compact post preview pinned top, scrollable list, composer pinned above keyboard/safe-area.

## Responsive constraints (Figma)
- Frames 390×844. Set horizontal constraints: containers **Left & Right**, cards **Left & Right**, centered CTAs **Center**, nav bar **Left & Right + Bottom**.
- Verified at 360 / 375 / 390 / 414 / 430 by resizing the frame: chip rows clip (scroll), cards stretch, titles wrap to 2 lines, nothing overflows.
- Bottom padding on scrolling screens: 110 + safe-area so content clears the nav bar.
