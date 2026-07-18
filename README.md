# Tounsya — mutual-aid app for Tunisians abroad

A complete, high-fidelity interactive prototype built with **Expo + React Native + TypeScript** (expo-router).
The brand mark is the approved handshake-and-Tunisia logo (`tounsya.png`, kept as the static source of truth),
rebuilt as a layered vector in `src/components/TounsyaLogo.tsx` so the Welcome screen can animate the handshake
and draw red connection routes from Tunisia across a minimal world map (reduce-motion shows the final state instantly).
One warm Mediterranean design system — cream, deep navy, teal, coral — with an editorial serif (Fraunces)
for headings and Inter for UI, original code-native SVG illustrations (arched doors, sun & sea, bunting,
travel routes), and fully working navigation and state. No backend: all data is realistic local mock data.

## Run it

```bash
npm install
npm run web        # opens http://localhost:8081 — best way to review
npm run ios        # iOS simulator (requires Xcode)
npm run android    # Android emulator
npm start          # Expo dev menu / QR code for Expo Go on a phone
```

Type checking:

```bash
npm run typecheck
```

On web the app renders inside a centered phone-width canvas (430 px max) for comfortable review.

## Key routes

| Route | What it is |
| --- | --- |
| `/` | Splash → Welcome → phone sign-in → OTP → location → profile setup |
| `/home` `/explore` `/messages` `/profile` | The four tabs (bottom bar with central Create button) |
| `/showcase` | **Client-review gallery** — every screen labeled, opens interactively |
| `/admin` | **Web admin console** — overview stats, fundraisers, partner offers, moderation |
| `/ai` | Tounsya AI assistant (predefined demo answers) |
| `/fundraisers`, `/events`, `/travelers`, `/matching`, `/products` | The highlighted modules |

## What's implemented

- **OFFER / REQUEST** everywhere: two large Home cards, Explore tabs (All / Offers / Requests),
  category chips, search, filters bottom sheet (radius, price, verified-only, anonymous toggle),
  loading skeletons + empty + retry states.
- **Create flows**: offer, request (origin/destination for transport), moment (3-sentence limit),
  event, transport trip — with photo picker mock, free toggle, urgency, budget, contact method,
  animated publish-success screen. New posts appear in Explore and in *My offers & requests*.
- **Anonymous posting**: hides profile, requires WhatsApp / Telegram / Email alternate contact,
  never shows a verified badge.
- **Housing**: discovery through Explore (Housing chip) + full detail page (amenities, host card,
  rating, verification, chat / WhatsApp, save, report/block sheet).
- **Fundraisers**: official vs community, animated progress bars, supporters, and an
  **external-link contribution button only** — no in-app payments.
- **Events**: date-grouped timeline, category filters, detail with participate state change,
  create event.
- **Travelers**: "I need / I offer transport" hub, route cards (origin → destination), trip detail
  with route timeline, accepted items, weight, free/paid.
- **Matching (Rencontre)**: opt-in gate — **off by default**, separate profile setup (photos, bio,
  age, city, height in cm, interests, privacy), gradient discover deck with like/pass/save,
  "It's a Match" celebration, settings incl. disable-at-any-time.
- **Messaging**: inbox with unread/online states, chat with context card (related offer/trip/event),
  WhatsApp handoff, keyboard avoidance.
- **Trust**: 3-step ID verification flow (ID photo → selfie → human review) with pending/verified
  states, verified badges throughout, report & block sheet.
- **Profile**: reference-inspired hierarchy — stats (offers / requests / rating), matching opt-in
  card, my posts (active/paused/completed + delete confirmation), saved items with filters,
  settings with **English / Français** switch (all UI chrome is localized through `src/i18n`).
- **Tunisian products**: two-column marketplace, product detail (gallery dots, seller card),
  seller profile with rating.
- **Web admin** (`/admin`): overview stats, publish official fundraisers, manage fundraisers,
  publish partner offers (flights / hotels / banking — external redirects), moderation queue.

## Project structure

```
app/                  # expo-router screens (file-based routes)
  (tabs)/             # Home, Explore, Messages, Profile + custom tab bar
  create/             # offer, request, moment, event, transport, success
  listing/ event/ fundraiser/ trip/ product/ seller/ chat/  # detail routes
  matching/           # gate, setup, deck, settings
  showcase.tsx        # client-review gallery      admin.tsx  # web admin
src/
  theme/tokens.ts     # colors, spacing, radius, type scale
  i18n/strings.ts     # EN / FR strings
  data/               # types + realistic mock data (Paris, Milan, Berlin, Tunis…)
  state/AppState.tsx  # auth, saved, participation, matching opt-in, my posts, language
  components/         # Icon (custom SVG set), Logo, Illustration (SVG scenes),
                      # ui.tsx (Button, Field, Chip, Badge, BottomSheet, states…), cards.tsx
```

## Simulated on purpose (design prototype)

- Phone/OTP auth, photo upload, GPS, AI answers, WhatsApp/share/call buttons, payments
  (fundraisers deliberately link out), admin data. All state is in-memory and resets on reload.

The seven reference boards remain untouched in the project root.
