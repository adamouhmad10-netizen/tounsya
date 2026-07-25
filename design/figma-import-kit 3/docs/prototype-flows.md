# Prototype flows — wiring guide

SVG cannot carry Figma prototype connections, so wire these in Figma's **Prototype** tab after import.
Each line is: **trigger element (layer id) → destination screen**. All screens are in `svg/`.

## 1 · Onboarding
`02-welcome` btn-get-started → `04-signin` → btn-send-verification-code → `06-otp` → btn-verify → `07-location` → btn-use-my-current-location → `08-profile-setup` → btn-start-exploring → `05-home-community/01-home`

## 2 · Offer
`01-home` tab-create → `02-create-sheet` option-create-an-offer → `06-offer-request/01-create-offer` btn-publish-offer → `04-publish-success`

## 3 · Request
`02-create-sheet` option-create-a-request → `06-offer-request/02-create-request` btn-publish-request → `04-publish-success`

## 4 · Community (full flow required by the brief)
`01-home` section-community "View all" → `03-community-feed`
`03-community-feed` btn-circle-plus (coral) → `04-post-type` btn-continue → `05-composer` btn-publish → `06-post-detail`
`03-community-feed` comment-count on a card → `07-comments-sheet` (open as overlay, slide from bottom)
`07-comments-sheet` "Open full post →" → `06-post-detail`
`06-post-detail` mark-best → swap to the Best Answer state (already shown on Sarah's answer)

## 5 · Events
`01-home` module-events → `07-events/01-events-list` event-card → `02-event-detail` btn-participate → `05-participate-confirm` (overlay)
On the list, tapping a card's Participate swaps the button variant coral→success ("Going — tap to cancel") and 48→49 going.

## 6 · Travelers
`01-home` module-travelers → `08-travelers/01-travelers` trip card → `02-trip-detail` → btn-send-a-message → `12-messages/02-chat`

## 7 · Fundraisers
`01-home` module-fundraisers → `09-fundraisers/01-fundraisers` card → `02-fundraiser-detail` → btn-donate (opens **external** URL — payments never happen in-app)

## 8 · Matching
`01-home` module-matching → `10-matching/01-matching-optin` btn-turn-on-matching → `02-matching-deck` like-bg → `03-match-success` btn-say-ahla → `12-messages/02-chat`

## 9 · Profile
tab-profile → `13-profile/01-profile` → menu rows → `02-my-posts` / `03-saved` / `04-verify` / `05-settings`

## Overlay settings
Sheets (`02-create-sheet`, `07-comments-sheet`, `05-participate-confirm`) should be prototyped as **Open overlay · Bottom sheet · background dim 50% navy** with "Move in" from bottom, 220 ms ease-out. Respect reduced motion by keeping the instant variant as an alternative interaction.
