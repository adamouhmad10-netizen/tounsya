# Tounsya — Figma Prototype Interaction Map

**Purpose:** wire the *already-approved* screens into a clickable prototype inside Figma's **Prototype** tab. No visual redesign. Every row below is one connection you draw in Figma.

**Source of truth:** this map is derived from the shipped app code (Expo Router), so every destination is a real screen and every element is a real, tappable control. Screen names below match the app routes — pair each one with the Figma frame of the same screen (rename your frames to match if helpful).

---

## 0. Global conventions (set these once, reuse everywhere)

To avoid repeating settings on every row, apply these defaults. Each flow table only calls out **exceptions**.

| Situation | Trigger | Figma action | Animation | Duration | Easing |
|---|---|---|---|---|---|
| Move forward to a full screen | On Tap | Navigate To | **Move In → Left** (slide from right) | **300 ms** | Ease Out |
| Back button / swipe back | On Tap | **Back** | Move Out → Right (auto) | 300 ms | Ease Out |
| Switch bottom-nav tab | On Tap | Navigate To | **Dissolve** | 200 ms | Ease Out |
| Open sheet / modal / menu | On Tap | **Open Overlay** — Manual, position **Bottom center**, **background overlay on**, "close when clicking outside" ON | Move In → Top (rises from bottom) | **260 ms** | Ease Out |
| Close / Cancel a sheet | On Tap | **Close Overlay** | Move Out → Bottom | 200 ms | Ease In |
| Confirm inside a sheet | On Tap | Close Overlay **then** Navigate To (two reactions on one element, or a connector from the sheet's confirm button) | as target | 260 ms | Ease Out |
| Toggle / chip / tab select (no page change) | On Tap (Change to) or component variant | **Change To** (variant) | Instant or Smart Animate | 120 ms | Ease Out |
| Celebration / success reveal | On Tap | Navigate To | **Dissolve** | 300 ms | Ease Out |
| Swipe card (Matching) | On Drag / On Tap | Navigate To / Change To | **Smart Animate** | 260 ms | Ease In |

**Touch targets:** every element in these tables is already ≥ 44×44 in the design. When you add the hotspot, keep it on the whole tappable row/card, not just the icon.

**Prototype starting point → set on the `Splash` frame** (see Flow 1).

---

## 1. Splash & Authentication

**Frames:** `Splash` · `Welcome` · `Onboarding` (Get Started) · `Phone Login` (signin) · `OTP` · `Location Permission` · `Profile Setup` · `Home`

> ⚑ **Set the Flow Starting Point on `Splash`.** (Prototype tab → select `Splash` → "Flow starting point".)

| # | Source | Element (layer) | Trigger | Action | Destination | Notes / State |
|---|---|---|---|---|---|---|
| 1.1 | Splash | Whole frame (auto-advance) | **After Delay — 1900 ms** | Navigate To | Welcome | Dissolve 300 ms. Simulates the app's auto-redirect. |
| 1.2 | Welcome | `Get Started` button (dark) | On Tap | Navigate To | Onboarding | — |
| 1.3 | Welcome | `I already have an account` (secondary) | On Tap | Navigate To | Phone Login | Same screen serves login & registration. |
| 1.4 | Welcome | `Français` / `English` language links | On Tap | **Change To** variant `lang=FR` / `lang=EN` | — (stay) | Selected state = underlined/navy. No navigation. |
| 1.5 | Onboarding | `Skip` (top right) | On Tap | Navigate To | Phone Login | — |
| 1.6 | Onboarding | `Continue` button | On Tap | Navigate To | Phone Login | (Onboarding is a single hero in code; if Figma has 3 dots/slides, chain them Continue→slide2→slide3→Phone Login.) |
| 1.7 | Phone Login | `Country code` pill (flag +33 ▾) | On Tap | **Open Overlay** | Overlay: `Country Code Picker` | See Overlays. |
| 1.8 | Phone Login | `Continue` button (dark) | On Tap | Navigate To | OTP | Button has **Disabled** state until phone ≥ 8 digits — use a `Continue/Disabled` → `Continue/Default` variant if you show it. |
| 1.9 | Phone Login | `Continue with WhatsApp` (secondary) | On Tap | Navigate To | OTP | Same OTP destination. |
| 1.10 | Phone Login | Back (header ‹) | On Tap | Back | Welcome | — |
| 1.11 | OTP | `Continue` button | On Tap | Navigate To | Location Permission | Disabled until 6 digits (Disabled→Default variant). |
| 1.12 | OTP | `Change number` link | On Tap | Back | Phone Login | Uses Back. |
| 1.13 | OTP | `Resend` link | On Tap | Change To variant (timer reset) | — (stay) | Optional; no nav. |
| 1.14 | OTP | Back (header ‹) | On Tap | Back | Phone Login | — |
| 1.15 | Location Permission | `Use my location` button | On Tap | Navigate To | Profile Setup | — |
| 1.16 | Location Permission | `Choose city` (secondary) | On Tap | **Open Overlay** | Overlay: `City Picker` | See Overlays. |
| 1.17 | Location Permission | Back (header ‹) | On Tap | Back | OTP | — |
| 1.18 | Profile Setup | `Add a photo` chip | On Tap | *(none — decorative)* | — | **Non-interactive** (see §Non-interactive). |
| 1.19 | Profile Setup | `English` / `Français` options | On Tap | Change To variant | — (stay) | Selected state. |
| 1.20 | Profile Setup | `Done` / `Terminé` button (dark) | On Tap | Navigate To | **Home** | End of auth. |
| 1.21 | Profile Setup | Back (header ‹) | On Tap | Back | Location Permission | — |

**City Picker → on select** any city row: Close Overlay **then** Navigate To `Profile Setup` (row 1.16 target). **Country Code Picker → on select** any row: Close Overlay only (returns to Phone Login, updates the pill variant).

---

## 2. Bottom Navigation (reusable — build once)

**Applies to the 4 tab frames:** `Home` · `Explore` · `Messages` (Inbox) · `Profile`.
Build the tab bar as a **component with 4 active-state variants** (`active=Home/Explore/Messages/Profile`) so the highlighted item always matches the current screen. Place the matching variant on each frame.

| # | Source (any tab frame) | Element | Trigger | Action | Destination | Active state shown |
|---|---|---|---|---|---|---|
| 2.1 | Tab bar | `Home` icon+label | On Tap | Navigate To (Dissolve 200 ms) | Home | Home highlighted |
| 2.2 | Tab bar | `Explore` icon+label | On Tap | Navigate To (Dissolve) | Explore | Explore highlighted |
| 2.3 | Tab bar | **Central `＋` Create** (coral circle) | On Tap | **Open Overlay** | Overlay: `Create Sheet` | Create button is always the raised FAB |
| 2.4 | Tab bar | `Messages` icon+label | On Tap | Navigate To (Dissolve) | Messages (Inbox) | Messages highlighted |
| 2.5 | Tab bar | `Profile` icon+label | On Tap | Navigate To (Dissolve) | Profile | Profile highlighted |

> Draw these 5 connections **from each of the 4 tab-bar variant instances** (or, if the tab bar is a true component, wire once on the component and Figma propagates). The current tab's own icon can be left unwired (it's already selected).

---

## 3. Central Create Button → Create Sheet

**Overlay frame:** `Create Sheet` (bottom sheet titled "Post something / Publier"). Opened by row 2.3 from any tab.

| # | Source | Element (row) | Trigger | Action | Destination | Notes |
|---|---|---|---|---|---|---|
| 3.1 | Create Sheet | `OFFER` row (teal gift) | On Tap | Close Overlay → Navigate To | Create Offer | — |
| 3.2 | Create Sheet | `REQUEST` row (blue search) | On Tap | Close Overlay → Navigate To | Create Request | — |
| 3.3 | Create Sheet | `Community Post` row (coral) | On Tap | Close Overlay → Navigate To | Create Post — Step 1 (Type) | — |
| 3.4 | Create Sheet | `Create Event` row (amber) | On Tap | Close Overlay → Navigate To | Create Event | — |
| 3.5 | Create Sheet | Dimmed background / handle | On Tap | Close Overlay | — (back to caller) | Auto with "close on outside click". |

---

## 4. Offer Flow

**Frames:** `Home` → `Create Offer` → `Publish Success` → `My Posts` / `Offer Detail (listing)`

| # | Source | Element | Trigger | Action | Destination | State |
|---|---|---|---|---|---|---|
| 4.1 | Home | `OFFER` gradient card | On Tap | Navigate To | Create Offer | — |
| 4.2 | Create Offer | `Category` chips (Housing/Jobs/…) | On Tap | Change To variant `selected` | — (stay) | Selected chip = coral fill. Single-select. |
| 4.3 | Create Offer | `Add` photo slot | On Tap | Change To variant (photo filled) | — (stay) | Optional. |
| 4.4 | Create Offer | `Free` toggle | On Tap | Change To variant on/off | — (stay) | Disables price field when on. |
| 4.5 | Create Offer | `Post anonymously` toggle | On Tap | Change To variant on/off | — (stay) | Reveals contact chips. |
| 4.6 | Create Offer | `Publish offer` button | On Tap | Navigate To | Publish Success (`kind=offer`) | Disabled until title > 2 chars (& contact if anon). |
| 4.7 | Create Offer | Back (header ‹) | On Tap | Back | Home (or Create Sheet caller) | — |
| 4.8 | Publish Success | `View my post` button | On Tap | Navigate To | My Posts | — |
| 4.9 | Publish Success | `Share` button | On Tap | **Open Overlay** | Overlay: `Share Sheet` | See Overlays. |
| 4.10 | Publish Success | `Back to home` (ghost) | On Tap | Navigate To | Home | — |
| 4.11 | Home / Explore | Any **Offer listing card** | On Tap | Navigate To | Offer Detail (`listing/[id]`) | See §Reusable: Listing Card. |

---

## 5. Request Flow

**Frames:** `Home` → `Create Request` → `Publish Success` → `Request Detail (listing)`. Mirror of Offer.

| # | Source | Element | Trigger | Action | Destination | State |
|---|---|---|---|---|---|---|
| 5.1 | Home | `REQUEST` gradient card | On Tap | Navigate To | Create Request | — |
| 5.2 | Create Request | `Category` chips | On Tap | Change To variant `selected` | — | Single-select. |
| 5.3 | Create Request | `Free` / other toggles | On Tap | Change To variant | — | — |
| 5.4 | Create Request | `Publish request` button | On Tap | Navigate To | Publish Success (`kind=request`) | Disabled until valid. |
| 5.5 | Create Request | Back (header ‹) | On Tap | Back | Home | — |
| 5.6 | Publish Success | (same as 4.8–4.10) | — | — | My Posts / Share / Home | Success copy reads "request". |
| 5.7 | Home / Explore | Any **Request listing card** | On Tap | Navigate To | Request Detail (`listing/[id]`) | — |

---

## 6. Community Post Flow

**Frames:** `Home` (Community section) · `Community Feed` (community/index) · `Create Post — Step 1 (Type)` · `Create Post — Step 2 (Compose)` · `Post Detail` (community/[id])

| # | Source | Element | Trigger | Action | Destination | State |
|---|---|---|---|---|---|---|
| 6.1 | Home | Community `View all →` | On Tap | Navigate To | Community Feed | — |
| 6.2 | Home | Community filter chips (All/Questions/…) | On Tap | Change To variant `selected` | — (stay) | Filters the preview; selected = coral. |
| 6.3 | Home | Community preview post card | On Tap (body) | Navigate To | Post Detail | — |
| 6.4 | Home | Empty-state "write the first post" | On Tap | Navigate To | Create Post — Step 1 | Only if feed empty variant shown. |
| 6.5 | Community Feed | `＋` (header, "Community post") | On Tap | Navigate To | Create Post — Step 1 | — |
| 6.6 | Community Feed | Filter chips | On Tap | Change To variant | — | Selected state. |
| 6.7 | Community Feed | Post card body | On Tap | Navigate To | Post Detail | — |
| 6.8 | Community Feed | Back (header ‹) | On Tap | Back | Home | — |
| 6.9 | Create Post — Step 1 | Type cards (Moment / Question / Information / Recommendation / General) | On Tap | Change To variant `selected` (radio ✓) | — (stay) | Single-select; enables Continue. |
| 6.10 | Create Post — Step 1 | `Continue` button | On Tap | Navigate To | Create Post — Step 2 | Disabled until a type chosen. |
| 6.11 | Create Post — Step 1 | Back (header ‹) | On Tap | Back | caller (Feed/Home) | — |
| 6.12 | Create Post — Step 2 | `Change` (post-type badge) | On Tap | Navigate To | Create Post — Step 1 | Returns to type picker. |
| 6.13 | Create Post — Step 2 | Media buttons (Add Photo/GIF/Camera/Gallery) | On Tap | Change To variant (media preview shown) | — (stay) | Optional. |
| 6.14 | Create Post — Step 2 | Location chip | On Tap | Change To variant on/off | — | — |
| 6.15 | Create Post — Step 2 | `Publish` button | On Tap | Navigate To | Post Detail (published banner variant) | Disabled if empty. Show `Post Detail / published` variant with the green "Published to the community" banner. |
| 6.16 | Create Post — Step 2 | `Cancel` (ghost) | On Tap | Back | caller | — |
| 6.17 | Create Post — Step 2 | Back (header ‹) | On Tap | Back | Step 1 | — |

### Post-card actions (build on the **Community Post Card** component — see §Reusable)

| # | Source | Element | Trigger | Action | Destination | State |
|---|---|---|---|---|---|---|
| 6.18 | Post card | Post body / media | On Tap | Navigate To | Post Detail | — |
| 6.19 | Post card | `♥ Like` (count) | On Tap | Change To variant `liked` | — (stay) | Liked = filled coral heart, +1. |
| 6.20 | Post card | `💬 Comment` / `Answer` (Question type) | On Tap | **Open Overlay** | Overlay: `Comments Sheet` | On Question posts the label reads "answers". |
| 6.21 | Post card | `Share` | On Tap | **Open Overlay** | Overlay: `Share Sheet` | (Code shows a "Link copied ✓" toast; in prototype use the Share overlay.) |
| 6.22 | Post card | `⋯` three-dot | On Tap | **Open Overlay** | Overlay: `Post Options Menu` | Two variants: **mine** (Edit/Delete) vs **others** (Hide/Report/Block). |
| 6.23 | Post card | Avatar / name | On Tap | Navigate To | User Profile | If no distinct "other user profile" frame exists, wire to `Profile` and flag (see §No-destination). |

**Post Options Menu (overlay) →**
- `Edit` → Close Overlay → Navigate To `Create Post — Step 2` (edit variant).
- `Delete` → Close Overlay → Open Overlay `Confirm Delete Post`.
- `Hide` → Close Overlay (card hidden variant).
- `Report` → Close Overlay (toast "Reported").
- `Block …` → Close Overlay → Open Overlay `Confirm Block User`.

---

## 7. Comments, Answers, Replies & Best Answer

**Overlay:** `Comments Sheet` (slide-up, ~82% height). **Full screen:** `Post Detail` has the same thread + a pinned composer.

| # | Source | Element | Trigger | Action | Destination | State |
|---|---|---|---|---|---|---|
| 7.1 | Comments Sheet | `Open full post →` | On Tap | Close Overlay → Navigate To | Post Detail | — |
| 7.2 | Comments Sheet | Composer input | On Tap | Change To variant (keyboard/active) | — | Placeholder = "Write a comment" or "Write an answer" (Question). |
| 7.3 | Comments Sheet | `Send` (teal ➤) | On Tap | Change To variant (new comment appended) | — (stay) | Disabled until text entered. |
| 7.4 | Comments Sheet | `Reply` on a comment | On Tap | Change To variant (reply banner "Reply → name") | — | — |
| 7.5 | Comments Sheet | `♥` like-comment | On Tap | Change To variant `liked` | — | Filled coral, +1. |
| 7.6 | Comments Sheet | Reply banner `✕` | On Tap | Change To variant (banner cleared) | — | Cancels reply. |
| 7.7 | Comments Sheet | `Mark best answer` (Question, author only) | On Tap | Change To variant `bestAnswer` | — | Green "Best answer" bubble floats to top. Only on Question + mine. |
| 7.8 | Comments Sheet | Dimmed bg / handle | On Tap | Close Overlay | — (back to Feed/Home) | "Return to the Community Feed". |
| 7.9 | Post Detail | Composer + Send | On Tap | Change To variant | — | Same as sheet but on the full screen. |
| 7.10 | Post Detail | Comment `Reply` / `Like` / `Mark best answer` | On Tap | Change To variant | — | Same states as 7.4/7.5/7.7. |
| 7.11 | Post Detail | Back (header ‹) | On Tap | Back | Feed / Home | Returns to caller. |
| 7.12 | Post Detail | Comment author avatar/name | On Tap | Navigate To | User Profile | Same caveat as 6.23. |

---

## 8. Events & Participation

**Frames:** `Home` · `Events Listing` (events/index) · `Event Detail` (event/[id]) · `Create Event`

| # | Source | Element | Trigger | Action | Destination | State |
|---|---|---|---|---|---|---|
| 8.1 | Home | `Events` shortcut (amber calendar) | On Tap | Navigate To | Events Listing | — |
| 8.2 | Events Listing | Category filter chips (Near me/Culture/Food/Music/Sport/Community) | On Tap | Change To variant `selected` | — (stay) | Single-select. (This is the category filter row.) |
| 8.3 | Events Listing | `＋` header (Create event) | On Tap | Navigate To | Create Event | — |
| 8.4 | Events Listing | Any **Event card** | On Tap | Navigate To | Event Detail | See §Reusable: Event Card. |
| 8.5 | Events Listing | Back (header ‹) | On Tap | Back | Home | — |
| 8.6 | Events Listing | Empty-state `Create event` | On Tap | Navigate To | Create Event | Only on empty variant. |
| 8.7 | Event Detail | `Participate — N going` button | On Tap | **Open Overlay** | Overlay: `Confirm Participation` | See below. Keeps approved layout. |
| 8.8 | Event Detail | `Save` (bookmark circle) | On Tap | Change To variant `saved` | — (stay) | Filled amber bookmark. |
| 8.9 | Event Detail | `Share` (circle) | On Tap | **Open Overlay** | Overlay: `Share Sheet` | — |
| 8.10 | Event Detail | Floating Back (‹) | On Tap | Back | Events Listing | — |
| 8.11 | Create Event | Category chips | On Tap | Change To variant | — | Single-select. |
| 8.12 | Create Event | `Publish event` button | On Tap | Navigate To | Event Detail (of new event) | Disabled until title ≥ 3 chars. (Code returns to listing; for the prototype, wiring to the new Event Detail satisfies "Publish Event → Event Detail".) |
| 8.13 | Create Event | Back (header ‹) | On Tap | Back | Events Listing | — |

**`Confirm Participation` overlay →**
- `Confirm` → Close Overlay → **Change To** `Event Detail / going` variant (button now green "✓ Participating — N+1 going").
- `Cancel` → Close Overlay (stays on Event Detail, Participate state unchanged).
- On the `going` variant, tapping the green button again → Open Overlay `Cancel Participation?` → `Confirm` → back to default Participate state.

> **Calendar button:** the shipped Events screen has **no calendar button** (only category filters + create). If your Figma frame includes a calendar icon, wire it: On Tap → Open Overlay `Calendar Picker`; `Apply` → Close Overlay. If it doesn't exist, skip — see §No-destination.

---

## 9. Travelers & Contact

**Frames:** `Home` · `Travelers Listing` (travelers/index) · `Traveler/Trip Detail` (trip/[id]) · `Create Transport` (create/transport) · `Chat`

| # | Source | Element | Trigger | Action | Destination | State |
|---|---|---|---|---|---|---|
| 9.1 | Home | `Travelers` shortcut (teal plane) | On Tap | Navigate To | Travelers Listing | — |
| 9.2 | Travelers Listing | `I need transport` (navy) | On Tap | Navigate To | Create Transport | Opens with mode=request preselected. |
| 9.3 | Travelers Listing | `I offer transport` (teal) | On Tap | Navigate To | Create Transport | mode=offer. |
| 9.4 | Travelers Listing | Mode tabs (All/Travelers/Requests) | On Tap | Change To variant `selected` | — (stay) | Segmented control. |
| 9.5 | Travelers Listing | Route filter chips (All routes/To Tunis/…) | On Tap | Change To variant | — | Single-select. |
| 9.6 | Travelers Listing | Any **Trip card** | On Tap | Navigate To | Trip Detail | See §Reusable: Trip Card. |
| 9.7 | Travelers Listing | Back (header ‹) | On Tap | Back | Home | — |
| 9.8 | Trip Detail | `Offer luggage space` / `Request delivery` primary CTA | On Tap | **Open Overlay** | Overlay: `Contact Confirmation` | Label depends on card kind. |
| 9.9 | Trip Detail | `Chat` button | On Tap | Navigate To | Chat (`c2`) | — |
| 9.10 | Trip Detail | `WhatsApp` action | On Tap | **Open Overlay** | Overlay: `WhatsApp Handoff` | External-contact confirmation. |
| 9.11 | Trip Detail | Floating Back (‹) | On Tap | Back | Travelers Listing | — |
| 9.12 | Create Transport | `I offer / I need transport` mode toggle | On Tap | Change To variant | — | Segmented. |
| 9.13 | Create Transport | Item-type chips (Documents/Medicine/…) | On Tap | Change To variant (multi-select) | — | **Multi-select** — several can be active. |
| 9.14 | Create Transport | `Free` toggle | On Tap | Change To variant | — | Reveals price field. |
| 9.15 | Create Transport | `Publish trip` / `Post transport request` | On Tap | Navigate To | Publish Success (`kind=offer`/`request`) | Disabled until from/to filled. |
| 9.16 | Create Transport | Back (header ‹) | On Tap | Back | Travelers Listing | — |

**`Contact Confirmation` / `WhatsApp Handoff` overlays →** `Confirm`/`Open WhatsApp` → Close Overlay → Navigate To `Chat` (or Change To a "request sent ✓" variant). `Cancel` → Close Overlay.

---

## 10. Fundraisers & Donation

**Frames:** `Home` · `Fundraiser Listing` (fundraisers/index) · `Fundraiser Detail` (fundraiser/[id])

| # | Source | Element | Trigger | Action | Destination | State |
|---|---|---|---|---|---|---|
| 10.1 | Home | `Fundraisers` shortcut (coral heart) | On Tap | Navigate To | Fundraiser Listing | — |
| 10.2 | Fundraiser Listing | Any **Fundraiser card** | On Tap | Navigate To | Fundraiser Detail | See §Reusable: Fundraiser Card. |
| 10.3 | Fundraiser Listing | Back (header ‹) | On Tap | Back | Home | — |
| 10.4 | Fundraiser Detail | `Contribute on the fundraiser page` (coral, external-link) | On Tap | **Open Overlay** | Overlay: `External Donation Notice` | Payments are **external** — no in-app payment (client rule). |
| 10.5 | Fundraiser Detail | Organizer name/avatar | On Tap | Navigate To | Organizer/User Profile | Same caveat as 6.23. |
| 10.6 | Fundraiser Detail | `Share` (if present in frame) | On Tap | **Open Overlay** | Overlay: `Share Sheet` | — |
| 10.7 | Fundraiser Detail | Back (header ‹) | On Tap | Back | Fundraiser Listing | — |

**`External Donation Notice` overlay →** shows the "Tounsya never collects money in the app" note. `Continue` → Close Overlay (or Navigate To an `External Site` placeholder frame if one exists). `Cancel` → Close Overlay. **Never build a fake payment form.**

---

## 11. Matching & Messaging  *(opt-in; disabled by default)*

**Frames:** `Matching Intro` (matching gate) · `Matching Setup` · `Matching Deck` · `Match Celebration` (overlay) · `Matching Settings` · `Chat`

> **Default state:** Matching is OFF. The **first** matching frame reached from Home/Profile must always be `Matching Intro` (the gate) — never the deck directly.

| # | Source | Element | Trigger | Action | Destination | State |
|---|---|---|---|---|---|---|
| 11.1 | Home | `Matching` shortcut (pink heart) | On Tap | Navigate To | Matching Intro | Gate first. |
| 11.2 | Profile | Matching opt-in card | On Tap | Navigate To | Matching Intro | — |
| 11.3 | Matching Intro | `Enable Matching` (gradient) | On Tap | Navigate To | Matching Setup | — |
| 11.4 | Matching Intro | `Not now` (ghost) | On Tap | Back | Home / Profile | — |
| 11.5 | Matching Intro | Back (header ‹) | On Tap | Back | caller | — |
| 11.6 | Matching Setup | Photo slots | On Tap | Change To variant (filled) | — | ≥1 required to enable Start. |
| 11.7 | Matching Setup | Interest chips (up to 6) | On Tap | Change To variant | — | **Multi-select**, max 6. |
| 11.8 | Matching Setup | Privacy toggles | On Tap | Change To variant | — | — |
| 11.9 | Matching Setup | `Start discovering` (gradient) | On Tap | Navigate To | Matching Deck | This is the moment matching becomes "enabled". Disabled until ≥1 photo. |
| 11.10 | Matching Setup | Back (header ‹) | On Tap | Back | Matching Intro | — |
| 11.11 | Matching Deck | `♥ Like` (big pink) | On Tap | Navigate To **or** Change To | Match Celebration (first card) / next-card variant | See below. |
| 11.12 | Matching Deck | `✕ Pass/Skip` (white) | On Tap | Change To variant (next card) | — (stay) | Smart Animate card slide-left 260 ms. |
| 11.13 | Matching Deck | `Save for later` (bookmark) | On Tap | Change To variant `saved` | — | Amber bookmark. |
| 11.14 | Matching Deck | Card body (profile details) | On Tap | Navigate To | Profile Details (if a detail frame exists) | Else leave card tap unwired — flag. |
| 11.15 | Matching Deck | `⚙/sliders` (header) | On Tap | Navigate To | Matching Settings | — |
| 11.16 | Matching Deck | Back (header ‹) | On Tap | Back | Matching Intro | — |
| 11.17 | Match Celebration | `Send a message` (secondary) | On Tap | Navigate To | Chat (`c1`) | — |
| 11.18 | Match Celebration | `Keep discovering` (outline) | On Tap | Back | Matching Deck | "Keep swiping". |
| 11.19 | Matching Settings | Distance / Age chips | On Tap | Change To variant | — | Single-select each. |
| 11.20 | Matching Settings | Visibility / Verified toggles | On Tap | Change To variant | — | — |
| 11.21 | Matching Settings | `Disable Matching` (coral) | On Tap | Navigate To | Profile | Turns matching OFF; return to Profile with opt-in card in OFF state. |
| 11.22 | Matching Settings | Back (header ‹) | On Tap | Back | Matching Deck | — |

**Like behavior (11.11):** For the *first* profile, On Tap → **Open Overlay** `Match Celebration` (full-screen dissolve, transparent modal). For subsequent profiles → Change To next-card variant. Model the deck as a small set of card variants (`card=1,2,3…`) chained by Like/Pass so swiping feels real.

---

## 12. Explore, Notifications, Messages & Profile

### 12A. Explore
**Frame:** `Explore` (tab). Reached via bottom nav (§2) and from Home secondary category chips.

| # | Source | Element | Trigger | Action | Destination | State |
|---|---|---|---|---|---|---|
| 12.1 | Home | Secondary category chips (Housing/Jobs/Health/Advice) | On Tap | Navigate To | Explore (category preset) | `Products` chip → Navigate To `Products` instead. |
| 12.2 | Explore | Search field | On Tap | Change To variant (active/keyboard) | — | Clear `✕` → Change To default. |
| 12.3 | Explore | `sliders` Filters button | On Tap | **Open Overlay** | Overlay: `Filters Sheet` | — |
| 12.4 | Explore | Tabs `All` / `Offers` / `Requests` | On Tap | Change To variant `selected` | — (stay) | Segmented (navy active). |
| 12.5 | Explore | Category chips row | On Tap | Change To variant | — | Toggle single-select. |
| 12.6 | Explore | Any result **Listing card** | On Tap | Navigate To | Listing Detail | — |
| 12.7 | Explore | Empty-state `Reset filters` | On Tap | Change To variant (default results) | — | — |
| 12.8 | Explore (loading) | — | After Delay 700 ms | Change To variant (results loaded) | — | Optional: model the skeleton→list. |

**`Filters Sheet` overlay →** category chips, distance stops, price stops, `Verified only`/`Include anonymous` toggles = **Change To** variants (no nav). `Reset` → Change To default variants. `Show results (N)` → **Close Overlay**. Dimmed bg → Close Overlay.

### 12B. Notifications
| # | Source | Element | Trigger | Action | Destination | State |
|---|---|---|---|---|---|---|
| 12.9 | Home | `🔔 Bell` (top right, red dot) | On Tap | Navigate To / Open Overlay | `Notifications` | ⚠ **No Notifications frame exists in the app code.** If your Figma file has one, wire it here and wire each notification item → its related Post/Event/Request/Chat. If not, see §No-destination — leave the bell unwired or point it at a placeholder. |

### 12C. Messages
| # | Source | Element | Trigger | Action | Destination | State |
|---|---|---|---|---|---|---|
| 12.10 | Messages (Inbox) | Search field | On Tap | Change To variant | — | — |
| 12.11 | Messages (Inbox) | Any conversation row | On Tap | Navigate To | Chat (`/chat/[id]`) | — |
| 12.12 | Chat | `Send ➤` | On Tap | Change To variant (message appended) | — (stay) | Disabled until text. |
| 12.13 | Chat | Back (‹) | On Tap | Back | Inbox | — |
| 12.14 | Chat | Conversation avatar/name | On Tap | Navigate To | User Profile | Same caveat as 6.23. |
| 12.15 | Chat | `📞 Call` / `＋ Attach` / context card | On Tap | *(decorative)* | — | **Non-interactive** (see §Non-interactive). |
| 12.16 | Chat | `Continue on WhatsApp` row | On Tap | **Open Overlay** | Overlay: `WhatsApp Handoff` | Optional; else non-interactive. |

### 12D. Profile
**Frame:** `Profile` (tab).

| # | Source | Element | Trigger | Action | Destination | State |
|---|---|---|---|---|---|---|
| 12.17 | Profile | `Edit profile` (pencil, header) | On Tap | Navigate To | `Edit Profile` | ⚠ No Edit-Profile screen in code — wire if the Figma frame exists, else flag (§No-destination). |
| 12.18 | Profile | Stats `Offers` / `Requests` | On Tap | Navigate To | My Posts | — |
| 12.19 | Profile | Matching opt-in card (body) | On Tap | Navigate To | Matching Intro | — |
| 12.20 | Profile | Matching card **toggle** | On Tap | Navigate To (if turning on) / Change To OFF | Matching Intro | Turning ON routes through the gate; turning OFF just changes state. |
| 12.21 | Profile | `My offers` row | On Tap | Navigate To | My Posts | — |
| 12.22 | Profile | `My requests` row | On Tap | Navigate To | My Posts | — |
| 12.23 | Profile | `Saved listings` row | On Tap | Navigate To | Saved | — |
| 12.24 | Profile | `Messages` row | On Tap | Navigate To | Messages (Inbox) | — |
| 12.25 | Profile | `Identity verification` row | On Tap | Navigate To | Verify | — |
| 12.26 | Profile | `Anonymous mode` toggle/row | On Tap | Change To variant on/off | — (stay) | — |
| 12.27 | Profile | `Settings` row | On Tap | Navigate To | Settings | — |
| 12.28 | Profile | `Sign out` (danger) | On Tap | Navigate To | Welcome | Logs out. |
| 12.29 | Verify | `Back to profile` / `Maybe later` | On Tap | Back | Profile | — |
| 12.30 | Settings | Language selection | On Tap | Change To variant | — (stay) | — |
| 12.31 | Settings | `Log out` | On Tap | Navigate To | Welcome | — |
| 12.32 | Settings | Back (header ‹) | On Tap | Back | Profile | — |
| 12.33 | My Posts / Saved | Back (header ‹) | On Tap | Back | Profile | — |
| 12.34 | My Posts / Saved | Any card | On Tap | Navigate To | its Detail | — |

---

## Prototype starting frame

- **`Splash`** — set as the single Flow Starting Point. It auto-advances (After Delay 1900 ms) to `Welcome`, from which all 13 flows are reachable. This guarantees "all flows accessible from the start point."

---

## Overlays & bottom sheets (build each once, reuse)

| Overlay | Opened from | Close behavior | Confirm behavior |
|---|---|---|---|
| `Create Sheet` | Central ＋ (all tabs) | Tap dim bg / handle → Close Overlay | Each row: Close → Navigate to create screen |
| `Country Code Picker` | Phone Login | Close Overlay | Row tap → Close (updates pill variant) |
| `City Picker` | Location Permission | Close Overlay | Row tap → Close → Navigate `Profile Setup` |
| `Comments Sheet` | Post card Comment/Answer | Dim bg / handle → Close | Send/Reply/Like/Best = Change To variants; `Open full post` → Close → Navigate `Post Detail` |
| `Post Options Menu` | Post card ⋯ | Close Overlay | Edit→Navigate; Delete/Block→Open confirm; Hide/Report→Close |
| `Confirm Delete Post` | Post Options | Cancel → Close | Delete → Close (card removed variant) |
| `Confirm Block User` | Post Options | Cancel → Close | Block → Close (blocked variant) |
| `Filters Sheet` | Explore sliders | Dim bg → Close | Toggles/chips = Change To; `Show results` → Close |
| `Report Post` | Listing Detail "Report or block" | Dim bg → Close | Reason tap → Close (reported variant); Block → Close (blocked variant) |
| `Confirm Participation` | Event Detail Participate | Cancel → Close | Confirm → Close → Change To `going` variant |
| `Cancel Participation?` | Event Detail (going) | Cancel → Close | Confirm → Change To default Participate |
| `Share Sheet` | any Share button | Dim bg → Close | (share targets are decorative) |
| `Contact Confirmation` / `WhatsApp Handoff` | Trip/Listing/Chat contact | Cancel → Close | Confirm → Close → Navigate `Chat` |
| `External Donation Notice` | Fundraiser Contribute | Cancel → Close | Continue → Close (or Navigate external placeholder) |
| `Match Celebration` | first Like in Deck | — (full-screen) | Send message → Navigate `Chat`; Keep discovering → Back |

All overlays: **Open Overlay**, Manual, Bottom-center, background dim ON, close-on-outside-click ON, Move In/Out ↕, 260/200 ms.

---

## Every back-button destination (quick reference)

| Screen | Back (‹) returns to |
|---|---|
| Phone Login | Welcome |
| OTP | Phone Login |
| Location Permission | OTP |
| Profile Setup | Location Permission |
| Create Offer / Request / Event / Transport | its caller (Home or Create Sheet) |
| Create Post Step 2 | Create Post Step 1 |
| Create Post Step 1 | Community Feed / Home |
| Post Detail | Community Feed / Home |
| Community Feed | Home |
| Events Listing / Travelers / Fundraiser Listing | Home |
| Event Detail | Events Listing |
| Trip Detail | Travelers Listing |
| Fundraiser Detail | Fundraiser Listing |
| Listing Detail | Explore (or caller) |
| Explore / Messages / Profile (tabs) | *(no back — tab roots; use bottom nav)* |
| Chat | Inbox |
| Matching Intro | Home / Profile |
| Matching Setup | Matching Intro |
| Matching Deck | Matching Intro |
| Matching Settings | Matching Deck |
| Verify / Settings / My Posts / Saved | Profile |

> Use Figma's **Back** action (not a hard-coded Navigate To) on every ‹ so the return always matches how the user arrived. The only screens using explicit Navigate-back in code are OTP→"Change number" and detail floating-backs — Figma **Back** covers all of them.

---

## Reusable interactive components (make these components with variants, wire once)

| Component | Variants to create | Interaction |
|---|---|---|
| **Bottom Nav Bar** | `active = Home / Explore / Messages / Profile` | 5 hotspots per §2 |
| **Listing Card** (offer/request) | `kind = offer / request` | whole card → Listing Detail |
| **Community Post Card** | `type = moment/question/info/reco/general` × states `default / liked / saved` ; menu `mine / others` | actions per §6.18–6.23 |
| **Comment / Answer item** | `default / liked / bestAnswer` ; `mine / others` | per §7 |
| **Event Card** | `default / going` | card → Event Detail |
| **Trip Card** | `offer / request` | card → Trip Detail |
| **Fundraiser Card** | `official / community` | card → Fundraiser Detail |
| **Primary Button** | `default / pressed / disabled / loading / success` | maps to the app's Button states (Disabled at 45% opacity; Success = green) |
| **Chip / Filter** | `default / selected` | Change To on tap |
| **Toggle** | `on / off` | Change To on tap |
| **Bookmark/Save control** | `saved / unsaved` | Change To on tap |
| **Like/Heart control** | `liked / unliked` | Change To on tap |

**Component states requested → where they live:** Default (all), Pressed (Primary Button, cards), Selected (Chip, tabs, category), Liked (Like control, Post/Comment card), Saved (Bookmark control, Event/Listing/Match), Joined (Event Card `going`), Loading (Primary Button, Explore skeleton), Success (Primary Button, Publish Success), Disabled (Continue/Publish/Start buttons before valid input).

---

## Screens with NO destination in the current design (decide per your Figma file)

These are referenced by the brief but have **no corresponding screen in the shipped app**. Wire them **only if the frame exists in Figma**; otherwise leave the trigger unwired and note it — do not invent a screen or a fake flow.

1. **Notifications** (bell, Home 12.9) — no Notifications frame in code.
2. **User Profile / Organizer Profile** (avatars in posts, comments, chat, fundraiser: 6.23, 7.12, 10.5, 12.14) — no public-profile frame; only the self `Profile` exists. If no frame, either point to `Profile` or leave unwired.
3. **Edit Profile** (Profile 12.17) — no editor screen in code.
4. **Calendar picker** (Events 8.x) — not present in the shipped Events screen.
5. **Profile Details** card in Matching Deck (11.14) — deck has no per-profile detail screen.
6. **External donation site** (Fundraiser 10.4) — intentionally external; use a notice overlay only.

---

## Buttons that should remain NON-interactive (leave unwired on purpose)

These are decorative/placeholder in the design — do **not** force a destination:

- `Add a photo` chip on **Profile Setup** (1.18) and photo pickers in create forms (they change a filled state at most, no nav).
- Chat **`Call`**, **`＋ Attach`**, and the **context card chevron** (12.15) — decorative.
- **Share targets** *inside* the Share Sheet (the individual share icons) — the sheet opens, but the targets themselves are mocked.
- **Rating** stat on Profile — display only.
- `Continue on WhatsApp` / WhatsApp buttons **if** you choose not to build the handoff overlay — leave as static rather than dead links.
- Language toggles (Welcome, Profile Setup, Settings) — they change a **selected** state only; never navigate.

---

## How to verify (Present mode checklist)

1. Start from `Splash` → confirm auto-advance → Welcome.
2. Run both auth branches: Get Started → …→ Home, and "I already have an account" → Phone Login → OTP → Home.
3. From Home, open each of the 4 module shortcuts + Offer/Request cards + Community + secondary categories.
4. On every tab, tap all 5 bottom-nav items incl. central ＋ → Create Sheet → each create screen.
5. Open every overlay and confirm the dim background + handle both **Close Overlay**.
6. Walk one card of each type into its Detail and press Back — must land on the correct list.
7. Community: post card → Comments Sheet → send/reply/like/best-answer states → "Open full post" → Post Detail → Back.
8. Events: Participate → Confirm → Joined state → cancel → back to Participate.
9. Matching: Home → Intro (gate) → Setup → Deck → Like → Match Celebration → Send message → Chat. Confirm you can never reach the Deck without passing the gate.
10. Confirm no ‹ back button dead-ends and every screen can reach Home or its previous screen.
```
