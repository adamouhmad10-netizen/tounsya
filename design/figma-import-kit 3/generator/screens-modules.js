/** 08 — Travelers · 09 — Fundraisers · 10 — Matching */
const K = require('./kit');
const Pt = require('./parts');
const { colors, W, H, PAD, g, txt, rect, circle, line, icon, button, field, screen, navBar, chipRow, homeIndicator, avatar } = K;
const { CW, P } = Pt;

const S = {};

// -- 08 · Travelers -----------------------------------------------------------

function tripCard(y, t) {
  return g(`trip-${K.idSafe(t.route)}`, [
    rect(PAD, y, CW, 118, { r: 20, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-card', name: 'card-bg' }),
    avatar(PAD + 16, y + 16, 40, t.person.initial, t.person.color, { verified: t.person.verified }),
    txt(PAD + 66, y + 32, t.person.name, { f: 'semibold', size: 14.5 }),
    txt(PAD + 66, y + 50, t.date, { size: 12.5, color: colors.muted }),
    K.pillBadge(PAD + CW - 92, y + 16, t.kind, t.kind === 'Traveler' ? colors.amberSoft : colors.blueSoft, t.kind === 'Traveler' ? '#8F6400' : colors.blue, { size: 10 }).node,
    // route line
    g('route', [
      circle(PAD + 24, y + 84, 5, { fill: colors.teal }),
      line(PAD + 32, y + 84, PAD + 150, y + 84, { stroke: colors.lineStrong, sw: 1.6, dash: '2 5' }),
      icon('plane', PAD + 152, y + 75, 16, colors.coral),
      line(PAD + 176, y + 84, PAD + 290, y + 84, { stroke: colors.lineStrong, sw: 1.6, dash: '2 5' }),
      circle(PAD + 298, y + 84, 5, { fill: colors.coral }),
      txt(PAD + 40, y + 78, t.from, { f: 'semibold', size: 13 }),
      txt(PAD + 290, y + 78, t.to, { f: 'semibold', size: 13, anchor: 'end' }),
    ]),
    txt(PAD + 16, y + 108, t.note, { size: 12.5, color: colors.muted }),
  ]);
}

S['08-01-travelers'] = () => screen('travelers', [
  K.backButton(),
  K.circleButton(W - PAD - 44, 52, 'plus'),
  txt(PAD, 130, 'BRIDGES HOME', { f: 'semibold', size: 11, color: colors.coral, ls: 1.6 }),
  txt(PAD, 168, 'Travelers', { f: 'serif', size: 36, name: 'page-title' }),
  chipRow(PAD, 190, ['All', 'Paris → Tunis', 'Tunis → Paris', 'Requests'], 0),
  tripCard(246, { person: P.amine, route: 'p1', date: 'Tue 18 March', kind: 'Traveler', from: 'Paris CDG', to: 'Tunis', note: 'Space for a small package · up to 5 kg · Free' }),
  tripCard(378, { person: P.leila, route: 'p2', date: 'Fri 21 March', kind: 'Request', from: 'Paris', to: 'Tunis', note: 'Documents envelope for my grandmother · urgent' }),
  tripCard(510, { person: P.fatma, route: 'p3', date: 'Sun 30 March', kind: 'Traveler', from: 'Lyon', to: 'Sfax', note: '10 kg available · small fee for fuel' }),
  navBar('explore'),
]);

S['08-02-trip-detail'] = () => screen('trip-detail', [
  K.headerBar({ title: 'Trip' }),
  g('trip-hero', [
    rect(PAD, 110, CW, 150, { r: 22, fill: colors.navy, name: 'hero-bg' }),
    txt(PAD + 20, 148, 'Paris → Tunis', { f: 'serif', size: 24, color: colors.onDark, name: 'route-title' }),
    txt(PAD + 20, 174, 'Tuesday 18 March · Air France 14:20', { size: 13.5, color: colors.onDarkMuted }),
    g('route-line', [
      circle(PAD + 26, 218, 5, { fill: colors.teal }),
      line(PAD + 34, 218, PAD + CW - 60, 218, { stroke: 'rgba(255,247,232,0.4)', sw: 1.6, dash: '2 5' }),
      icon('plane', PAD + CW - 52, 209, 16, colors.coral),
      txt(PAD + 40, 212, 'CDG Terminal 2E', { size: 12, color: colors.onDarkMuted }),
      txt(PAD + 40, 240, 'Tunis-Carthage · arrives 16:40', { size: 12, color: colors.onDarkMuted }),
    ]),
  ]),
  g('capacity-card', [
    rect(PAD, 280, CW, 84, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'capacity-bg' }),
    icon('briefcase', PAD + 16, 300, 20, colors.tealDeep),
    txt(PAD + 48, 308, 'Up to 5 kg available', { f: 'semibold', size: 14.5 }),
    txt(PAD + 48, 328, 'Small packages & documents · Free', { size: 12.5, color: colors.muted }),
    K.pillBadge(PAD + CW - 76, y0(296), 'Free', colors.greenSoft, colors.green).node,
  ]),
  g('traveler-row', [
    avatar(PAD, 390, 46, P.amine.initial, P.amine.color, { verified: true }),
    txt(PAD + 58, 408, 'Amine Ben Salah', { f: 'semibold', size: 15 }),
    txt(PAD + 58, 428, 'Verified · 12 deliveries · ★ 4.9', { size: 12.5, color: colors.muted }),
  ]),
  txt(PAD, 480, 'I fly monthly for work. Happy to carry envelopes,', { size: 14.5 }),
  txt(PAD, 502, 'medicine or small gifts. Meet at CDG or Châtelet.', { size: 14.5 }),
  button(PAD, 560, CW, 'Send a message', { variant: 'primary', iconName: 'message' }),
  button(PAD, 624, CW, 'Contact on WhatsApp', { variant: 'secondary', iconName: 'phone' }),
  homeIndicator(),
]);

function y0(v) { return v; }

S['08-03-create-trip'] = () => screen('create-trip', [
  K.headerBar({ title: 'Offer to carry' }),
  g('mode-switch', [
    rect(PAD, 110, CW, 46, { r: 23, fill: colors.sand, name: 'switch-bg' }),
    rect(PAD + 4, 114, CW / 2 - 4, 38, { r: 19, fill: colors.white, shadow: 'shadow-card', name: 'switch-active' }),
    txt(PAD + CW / 4, 138, "I'm traveling", { f: 'semibold', size: 13.5, anchor: 'middle' }),
    txt(PAD + (3 * CW) / 4, 138, 'I need a delivery', { f: 'medium', size: 13.5, color: colors.muted, anchor: 'middle' }),
  ]),
  g('route-fields', [
    field(PAD, 176, (CW - 12) / 2, { label: 'From', value: 'Paris' }).node,
    field(PAD + (CW + 12) / 2, 176, (CW - 12) / 2, { label: 'To', value: 'Tunis' }).node,
  ]),
  g('date-weight', [
    field(PAD, 266, (CW - 12) / 2, { label: 'Date', value: '18 March' }).node,
    field(PAD + (CW + 12) / 2, 266, (CW - 12) / 2, { label: 'Available weight', value: '5 kg' }).node,
  ]),
  g('price-row', [
    txt(PAD + 2, 372, 'PRICE', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    rect(PAD, 384, 110, 46, { r: 23, fill: colors.greenSoft, stroke: colors.green, sw: 1.4 }),
    txt(PAD + 55, 412, 'Free', { f: 'semibold', size: 14, color: colors.green, anchor: 'middle' }),
    rect(PAD + 120, 384, 130, 46, { r: 23, fill: colors.white, stroke: colors.line, sw: 1.2 }),
    txt(PAD + 185, 412, '€ amount', { f: 'medium', size: 14, color: colors.faint, anchor: 'middle' }),
  ]),
  field(PAD, 456, CW, { label: 'Notes', placeholder: 'What can you carry? Where do you meet?', multiline: true }).node,
  button(PAD, 630, CW, 'Publish trip', { variant: 'primary' }),
  homeIndicator(),
]);

// -- 09 · Fundraisers ---------------------------------------------------------

function fundraiserCard(y, f) {
  const pw = CW - 32;
  return g(`fundraiser-${K.idSafe(f.title).slice(0, 20)}`, [
    rect(PAD, y, CW, 150, { r: 20, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-card', name: 'card-bg' }),
    K.pillBadge(PAD + 16, y + 14, f.official ? 'Official' : 'Community', f.official ? colors.tealSoft : colors.amberSoft, f.official ? colors.tealDeep : '#8F6400', { size: 10 }).node,
    txt(PAD + 16, y + 58, f.title, { f: 'semibold', size: 15.5, name: 'fundraiser-title' }),
    txt(PAD + 16, y + 78, f.sub, { size: 12.5, color: colors.muted }),
    // progress
    rect(PAD + 16, y + 94, pw, 8, { r: 4, fill: colors.sand, name: 'progress-track' }),
    rect(PAD + 16, y + 94, pw * f.pct, 8, { r: 4, fill: colors.coral, name: 'progress-fill' }),
    txt(PAD + 16, y + 124, `${f.raised} raised`, { f: 'semibold', size: 13, color: colors.coralDeep }),
    txt(PAD + CW - 16, y + 124, `of ${f.goal}`, { size: 13, color: colors.muted, anchor: 'end' }),
    txt(PAD + 16, y + 142, `${f.donors} donors · ${f.left} left`, { size: 11.5, color: colors.faint }),
  ]);
}

S['09-01-fundraisers'] = () => screen('fundraisers', [
  K.backButton(),
  txt(PAD, 130, 'SOLIDARITY', { f: 'semibold', size: 11, color: colors.coral, ls: 1.6 }),
  txt(PAD, 168, 'Fundraisers', { f: 'serif', size: 36, name: 'page-title' }),
  chipRow(PAD, 190, ['All', 'Official', 'Community', 'Ending soon'], 0),
  fundraiserCard(246, { title: 'Support a Tunisian family affected by flooding', sub: 'Verified organizer · Nabeul region', pct: 0.72, raised: '€3,620', goal: '€5,000', donors: 84, left: '6 days', official: true }),
  fundraiserCard(412, { title: 'Medical treatment for little Yosr', sub: 'Community fundraiser · Paris', pct: 0.45, raised: '€6,750', goal: '€15,000', donors: 152, left: '12 days' }),
  fundraiserCard(578, { title: 'Books for a village school library in Kef', sub: 'Community fundraiser · Kef', pct: 0.31, raised: '€465', goal: '€1,500', donors: 27, left: '20 days' }),
  navBar('explore'),
]);

S['09-02-fundraiser-detail'] = () => screen('fundraiser-detail', [
  K.motif('hands', 0, 0, W, 230, colors.amberSoft),
  K.backButton(PAD, 52),
  K.circleButton(W - PAD - 44, 52, 'share'),
  g('detail-card', [
    rect(0, 206, W, H - 206, { r: 28, fill: colors.cream, name: 'detail-bg' }),
    K.pillBadge(PAD, 232, 'Official · verified organizer', colors.tealSoft, colors.tealDeep, { iconName: 'shield' }).node,
    txt(PAD, 296, 'Support a Tunisian family', { f: 'serif', size: 25, name: 'title' }),
    txt(PAD, 328, 'affected by flooding', { f: 'serif', size: 25 }),
    // progress
    rect(PAD, 356, CW, 10, { r: 5, fill: colors.sand }),
    rect(PAD, 356, CW * 0.72, 10, { r: 5, fill: colors.coral }),
    txt(PAD, 392, '€3,620', { f: 'serif', size: 22, color: colors.coralDeep }),
    txt(PAD + 90, 392, 'raised of €5,000 goal', { size: 13.5, color: colors.muted }),
    txt(W - PAD, 392, '84 donors', { f: 'medium', size: 13.5, color: colors.muted, anchor: 'end' }),
    txt(PAD, 440, 'Heavy rains destroyed the family home near Nabeul.', { size: 14.5 }),
    txt(PAD, 462, 'Funds go to rebuilding materials and school supplies', { size: 14.5 }),
    txt(PAD, 484, 'for the three children. Every dinar counts.', { size: 14.5 }),
    // recent donors
    g('recent-donors', [
      txt(PAD, 526, 'RECENT DONORS', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
      avatar(PAD, 540, 30, 'A', colors.navy), txt(PAD + 40, 560, 'Amine B. · €50 · 1h', { size: 13 }),
      avatar(PAD, 578, 30, '·', colors.faint), txt(PAD + 40, 598, 'Anonymous · €20 · 3h', { size: 13 }),
    ]),
    g('external-note', [
      rect(PAD, 622, CW, 44, { r: 12, fill: colors.blueSoft, name: 'note-bg' }),
      icon('info', PAD + 12, 634, 16, colors.blue),
      txt(PAD + 38, 649, 'Donations happen on the organizer’s external page.', { size: 12, color: colors.blue }),
    ]),
    button(PAD, 686, CW, 'Donate on official page ↗', { variant: 'coral' }),
  ]),
  homeIndicator(),
]);

S['09-03-create-fundraiser'] = () => screen('create-fundraiser', [
  K.headerBar({ title: 'Create a fundraiser' }),
  field(PAD, 120, CW, { label: 'Title', placeholder: 'Who or what are you raising for?' }).node,
  g('goal-row', [
    field(PAD, 210, (CW - 12) / 2, { label: 'Goal amount', value: '€5,000' }).node,
    field(PAD + (CW + 12) / 2, 210, (CW - 12) / 2, { label: 'Deadline', value: '30 April' }).node,
  ]),
  field(PAD, 300, CW, { label: 'Story', placeholder: 'Explain the situation honestly and clearly…', multiline: true }).node,
  field(PAD, 470, CW, { label: 'External donation link', placeholder: 'https:// — payments stay on the external page' }).node,
  g('verify-note', [
    rect(PAD, 560, CW, 64, { r: 14, fill: colors.tealSoft, name: 'note-bg' }),
    icon('shield', PAD + 14, 578, 18, colors.tealDeep),
    txt(PAD + 44, 584, 'Verified organizers get an “Official” badge after', { size: 12.5, color: colors.tealDeep }),
    txt(PAD + 44, 602, 'a quick identity check.', { size: 12.5, color: colors.tealDeep }),
  ]),
  button(PAD, 660, CW, 'Submit for review', { variant: 'coral' }),
  homeIndicator(),
]);

// -- 10 · Matching ------------------------------------------------------------

S['10-01-matching-optin'] = () => screen('matching-optin', [
  K.headerBar({ title: 'Rencontre' }),
  g('hero', [
    circle(W / 2, 250, 64, { fill: colors.pinkSoft, name: 'halo' }),
    icon('heart', W / 2 - 24, 226, 48, colors.pink, 1.8),
  ]),
  txt(W / 2, 380, 'Meet Tunisians, your way', { f: 'serif', size: 26, anchor: 'middle', name: 'title' }),
  txt(W / 2, 414, 'Matching is off by default and completely optional.', { size: 14.5, color: colors.muted, anchor: 'middle' }),
  txt(W / 2, 436, 'Nobody sees you until you turn it on.', { size: 14.5, color: colors.muted, anchor: 'middle' }),
  g('privacy-list', ['Profile hidden until you opt in', 'Only mutual likes can message', 'Turn it off anytime — one tap'].map((t, i) => g(`privacy-${i}`, [
    circle(PAD + 12, 486 + i * 38, 11, { fill: colors.greenSoft }),
    icon('check', PAD + 5, 479 + i * 38, 14, colors.green, 2.6),
    txt(PAD + 36, 491 + i * 38, t, { size: 14.5 }),
  ]))),
  button(PAD, 640, CW, 'Turn on Matching', { variant: 'gradient' }),
  button(PAD, 704, CW, 'Not now', { variant: 'ghost' }),
  homeIndicator(),
]);

S['10-02-matching-deck'] = () => screen('matching-deck', [
  K.headerBar({ title: 'Rencontre', right: K.circleButton(W - PAD - 44, 52, 'settings') }),
  // card
  g('profile-card', [
    rect(PAD, 120, CW, 520, { r: 26, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-float', name: 'card-bg' }),
    K.motif('sunsea', PAD, 120, CW, 330, colors.blueSoft),
    rect(PAD, 400, CW, 240, { r: 26, fill: colors.white, name: 'card-lower' }),
    txt(PAD + 20, 452, 'Yosra, 27', { f: 'serif', size: 28, name: 'match-name' }),
    g('match-meta', [
      icon('mapPin', PAD + 20, 466, 14, colors.coral),
      txt(PAD + 40, 478, 'Paris · 3 km away', { size: 13.5, color: colors.muted }),
      txt(PAD + 20, 502, 'Tunis → Paris · pharmacist · loves malouf', { size: 13.5, color: colors.muted }),
    ]),
    g('interest-chips', ['Malouf', 'Couscous club', 'Hiking'].map((t, i) => {
      const x = PAD + 20 + i * 100;
      return g(`interest-${t}`, [
        rect(x, 520, 90, 30, { r: 15, fill: colors.pinkSoft, name: 'chip-bg' }),
        txt(x + 45, 539, t, { f: 'medium', size: 12, color: colors.pink, anchor: 'middle' }),
      ]);
    })),
  ]),
  // actions
  g('deck-actions', [
    circle(W / 2 - 90, 706, 30, { fill: colors.white, stroke: colors.line, shadow: 'shadow-card', name: 'skip-bg' }),
    icon('x', W / 2 - 102, 694, 24, colors.muted),
    circle(W / 2, 706, 38, { fill: colors.pink, shadow: 'shadow-float', name: 'like-bg' }),
    icon('heart', W / 2 - 15, 691, 30, colors.white),
    circle(W / 2 + 90, 706, 30, { fill: colors.white, stroke: colors.line, shadow: 'shadow-card', name: 'save-bg' }),
    icon('star', W / 2 + 78, 694, 24, colors.amber),
  ]),
  homeIndicator(),
]);

S['10-03-match-success'] = () => screen('match-success', [
  rect(0, 0, W, H, { fill: colors.navyDeep, name: 'bg' }),
  txt(W / 2, 230, "It's a match!", { f: 'serif', size: 36, color: colors.onDark, anchor: 'middle', name: 'title' }),
  txt(W / 2, 262, 'You and Yosra like each other', { size: 15, color: colors.onDarkMuted, anchor: 'middle' }),
  g('avatars', [
    circle(W / 2 - 46, 380, 56, { fill: colors.navy, stroke: colors.coral, sw: 3, name: 'me' }),
    txt(W / 2 - 46, 396, 'A', { f: 'serif', size: 40, color: colors.white, anchor: 'middle' }),
    circle(W / 2 + 46, 380, 56, { fill: colors.pink, stroke: colors.coral, sw: 3, name: 'them' }),
    txt(W / 2 + 46, 396, 'Y', { f: 'serif', size: 40, color: colors.white, anchor: 'middle' }),
    circle(W / 2, 440, 22, { fill: colors.coral, name: 'heart-bg' }),
    icon('heart', W / 2 - 9, 431, 18, colors.white),
  ]),
  button(PAD, 580, CW, 'Say ahla 👋', { variant: 'gradient' }),
  button(PAD, 644, CW, 'Keep browsing', { variant: 'ghost' }),
  homeIndicator(true),
], { bg: colors.navyDeep, dark: true });

S['10-04-matching-settings'] = () => screen('matching-settings', [
  K.headerBar({ title: 'Matching settings' }),
  ...[['Matching enabled', 'Your profile is visible in the deck', true],
    ['Show my distance', 'Rounded to the nearest km', true],
    ['Only verified members', 'Match with verified profiles only', false]].map(([t, s, on], i) => g(`setting-${i}`, [
    rect(PAD, 120 + i * 88, CW, 76, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'row-bg' }),
    txt(PAD + 16, 150 + i * 88, t, { f: 'semibold', size: 14.5 }),
    txt(PAD + 16, 170 + i * 88, s, { size: 12.5, color: colors.muted }),
    K.toggle(PAD + CW - 66, 142 + i * 88, on),
  ])),
  g('danger-zone', [
    rect(PAD, 400, CW, 64, { r: 18, fill: colors.coralSoft, name: 'row-bg' }),
    txt(PAD + 16, 428, 'Disable Matching & hide my profile', { f: 'semibold', size: 14.5, color: colors.coralDeep }),
    txt(PAD + 16, 448, 'You can re-enable it anytime', { size: 12.5, color: colors.coralDeep }),
  ]),
  homeIndicator(),
]);

module.exports = S;
