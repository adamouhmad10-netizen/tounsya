/** 06 — Offer & Request  ·  07 — Events */
const K = require('./kit');
const Pt = require('./parts');
const { colors, W, H, PAD, g, txt, rect, circle, line, icon, button, field, screen, navBar, chipRow, homeIndicator, avatar } = K;
const { CW, P } = Pt;

const S = {};

// -- 06 · Offer & Request -----------------------------------------------------

S['06-01-create-offer'] = () => screen('create-offer', [
  K.headerBar({ title: 'Create an offer' }),
  txt(PAD, 140, 'What can you offer?', { f: 'serif', size: 24, name: 'title' }),
  txt(PAD + 2, 172, 'CATEGORY', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  chipRow(PAD, 184, ['Housing', 'Jobs', 'Transport', 'Advice'], 0, { size: 13, h: 36 }),
  field(PAD, 240, CW, { label: 'Title', placeholder: 'e.g. Bright room in a 2-bed colocation' }).node,
  field(PAD, 330, CW, { label: 'Description', placeholder: 'Describe what you offer, conditions, timing…', multiline: true }).node,
  g('photos-row', [
    txt(PAD + 2, 480, 'PHOTOS', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    rect(PAD, 492, 76, 76, { r: 14, fill: colors.white, stroke: colors.lineStrong, sw: 1.4, dash: '5 5', name: 'photo-add' }),
    icon('plus', PAD + 28, 520, 20, colors.faint),
    Pt.motifTile(PAD + 86, 492, 76, 'arch', colors.tealSoft),
  ]),
  g('price-row', [
    txt(PAD + 2, 596, 'PRICE', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    rect(PAD, 608, 110, 46, { r: 23, fill: colors.greenSoft, stroke: colors.green, sw: 1.4, name: 'price-free' }),
    txt(PAD + 55, 636, 'Free', { f: 'semibold', size: 14, color: colors.green, anchor: 'middle' }),
    rect(PAD + 120, 608, 130, 46, { r: 23, fill: colors.white, stroke: colors.line, sw: 1.2, name: 'price-amount' }),
    txt(PAD + 185, 636, '€ amount', { f: 'medium', size: 14, color: colors.faint, anchor: 'middle' }),
  ]),
  button(PAD, 686, CW, 'Publish offer', { variant: 'primary' }),
  homeIndicator(),
]);

S['06-02-create-request'] = () => screen('create-request', [
  K.headerBar({ title: 'Create a request' }),
  txt(PAD, 140, 'What do you need?', { f: 'serif', size: 24, name: 'title' }),
  txt(PAD + 2, 172, 'CATEGORY', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  chipRow(PAD, 184, ['Housing', 'Health', 'Transport', 'Other'], 1, { size: 13, h: 36 }),
  field(PAD, 240, CW, { label: 'Title', value: 'Looking for a French-speaking dentist in Berlin' }).node,
  field(PAD, 330, CW, { label: 'Details', placeholder: 'Anything the community should know…', multiline: true }).node,
  g('urgency-row', [
    txt(PAD + 2, 480, 'URGENCY', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    chipRow(PAD, 492, ['Whenever', 'This week', 'Urgent'], 2, { size: 13, h: 36 }),
  ]),
  g('contact-row', [
    txt(PAD + 2, 560, 'PREFERRED CONTACT', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    chipRow(PAD, 572, ['In-app chat', 'WhatsApp', 'Phone'], 0, { size: 13, h: 36 }),
  ]),
  g('anonymous-row', [
    icon('eyeOff', PAD, 636, 18, colors.muted),
    txt(PAD + 28, 650, 'Post anonymously', { f: 'medium', size: 14 }),
    txt(PAD + 28, 668, 'Alternate contact required · no verified badge', { size: 11.5, color: colors.faint }),
    K.toggle(W - PAD - 52, 632, false),
  ]),
  button(PAD, 700, CW, 'Publish request', { variant: 'dark' }),
  homeIndicator(),
]);

S['06-03-listing-detail'] = () => {
  const parts = [
    K.motif('arch', 0, 0, W, 260, colors.tealSoft),
    K.backButton(PAD, 52),
    K.circleButton(W - PAD - 44, 52, 'bookmark'),
    g('detail-card', [
      rect(0, 236, W, H - 236, { r: 28, fill: colors.cream, name: 'detail-bg' }),
      Pt.postTypeBadge ? '' : '',
      K.pillBadge(PAD, 262, 'Housing · Offer', colors.tealSoft, colors.tealDeep).node,
      txt(PAD, 322, 'Bright room in a 2-bed', { f: 'serif', size: 26, name: 'detail-title' }),
      txt(PAD, 354, 'colocation near Bastille', { f: 'serif', size: 26 }),
      g('detail-meta', [
        icon('mapPin', PAD, 372, 15, colors.faint),
        txt(PAD + 22, 385, 'Paris 11e · 1.2 km away', { size: 14, color: colors.muted }),
        icon('clock', PAD + 190, 372, 15, colors.faint),
        txt(PAD + 212, 385, '3h ago', { size: 14, color: colors.muted }),
      ]),
      txt(PAD, 425, '€480/mo', { f: 'serif', size: 24, color: colors.tealDeep, name: 'price' }),
      txt(PAD, 470, 'Sunny 14 m² room, available from 1 March. Kind', { size: 14.5 }),
      txt(PAD, 492, 'flatmates, 5 min from métro Bastille. Tunisian', { size: 14.5 }),
      txt(PAD, 514, 'students welcome — halal kitchen.', { size: 14.5 }),
      g('poster-row', [
        rect(PAD, 545, CW, 72, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'poster-bg' }),
        avatar(PAD + 14, 559, 44, P.sarah.initial, P.sarah.color, { verified: true }),
        txt(PAD + 70, 578, 'Sarah M.', { f: 'semibold', size: 14.5 }),
        txt(PAD + 70, 597, 'Verified member · replies fast', { size: 12.5, color: colors.muted }),
        icon('chevronRight', PAD + CW - 34, 571, 20, colors.faint),
      ]),
      button(PAD, 645, CW - 64, 'Message Sarah', { variant: 'primary', iconName: 'message' }),
      g('report-btn', [
        circle(W - PAD - 26, 671, 26, { fill: colors.white, stroke: colors.line, name: 'report-bg' }),
        icon('flag', W - PAD - 36, 661, 20, colors.muted),
      ]),
    ]),
    homeIndicator(),
  ];
  return screen('listing-detail', parts);
};

S['06-04-publish-success'] = () => screen('publish-success', [
  g('success-mark', [
    circle(W / 2, 300, 54, { fill: colors.greenSoft, name: 'halo' }),
    circle(W / 2, 300, 38, { fill: colors.green, name: 'disc' }),
    icon('check', W / 2 - 15, 285, 30, colors.white, 2.6),
  ]),
  txt(W / 2, 410, 'Published!', { f: 'serif', size: 30, anchor: 'middle', name: 'success-title' }),
  txt(W / 2, 444, 'Your offer is now visible to Tunisians near Paris.', { size: 14.5, color: colors.muted, anchor: 'middle' }),
  txt(W / 2, 466, 'We will notify you when someone answers.', { size: 14.5, color: colors.muted, anchor: 'middle' }),
  button(PAD, 560, CW, 'View my offer', { variant: 'primary' }),
  button(PAD, 624, CW, 'Back to home', { variant: 'ghost' }),
  homeIndicator(),
]);

// -- 07 · Events --------------------------------------------------------------

const events = [
  { id: 'e1', title: 'Tunisian community picnic — Tempelhof', day: '16', month: 'MAR', time: 'Sun 12:00', city: 'Berlin', org: P.karim, going: 48, motif: 'bunting', tint: colors.coralSoft },
  { id: 'e2', title: 'Malouf & mezoued night — live concert', day: '22', month: 'MAR', time: 'Sat 20:00', city: 'Paris', org: P.nour, going: 122, joined: true, motif: 'sunsea', tint: colors.blueSoft },
];

S['07-01-events-list'] = () => {
  const parts = [
    K.backButton(),
    K.circleButton(W - PAD - 44, 52, 'plus'),
    txt(PAD, 130, "WHAT'S ON", { f: 'semibold', size: 11, color: colors.coral, ls: 1.6, name: 'overline' }),
    txt(PAD, 172, 'Événements', { f: 'serif', size: 40, name: 'page-title' }),
    chipRow(PAD, 196, ['Near me', 'Culture', 'Food', 'Music', 'Sports'], 0),
  ];
  let y = 252;
  for (const e of events) {
    const c = Pt.eventCard(PAD, y, e);
    parts.push(c.node); y += c.h + 20;
  }
  parts.push(navBar('explore'));
  return screen('events-list', parts);
};

S['07-02-event-detail'] = () => screen('event-detail', [
  K.motif('bunting', 0, 0, W, 250, colors.coralSoft),
  K.backButton(PAD, 52),
  K.circleButton(W - PAD - 44, 52, 'share'),
  g('detail-card', [
    rect(0, 226, W, H - 226, { r: 28, fill: colors.cream, name: 'detail-bg' }),
    K.pillBadge(PAD, 252, 'Community event', colors.coralSoft, colors.coralDeep).node,
    txt(PAD, 316, 'Tunisian community', { f: 'serif', size: 27, name: 'event-title' }),
    txt(PAD, 350, 'picnic — Tempelhof', { f: 'serif', size: 27 }),
    g('when-where', [
      rect(PAD, 378, CW, 96, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'info-bg' }),
      icon('calendar', PAD + 16, 394, 18, colors.coral),
      txt(PAD + 46, 408, 'Sunday 16 March · 12:00 – 17:00', { f: 'medium', size: 14 }),
      line(PAD + 16, 426, PAD + CW - 16, 426),
      icon('mapPin', PAD + 16, 440, 18, colors.coral),
      txt(PAD + 46, 454, 'Tempelhofer Feld, Berlin · main lawn', { f: 'medium', size: 14 }),
    ]),
    g('organizer-row', [
      avatar(PAD, 496, 40, P.karim.initial, P.karim.color, { verified: true }),
      txt(PAD + 50, 512, 'Karim & friends', { f: 'semibold', size: 14.5 }),
      txt(PAD + 50, 530, 'Organizer · verified', { size: 12.5, color: colors.muted }),
      icon('users', W - PAD - 92, 502, 16, colors.faint),
      txt(W - PAD - 70, 516, '48 going', { f: 'medium', size: 14, color: colors.muted }),
    ]),
    txt(PAD, 578, 'Bring something to share! Couscous, brik, mint tea —', { size: 14.5 }),
    txt(PAD, 600, 'games for kids, darbouka circle at sunset. Free entry.', { size: 14.5 }),
    button(PAD, 645, CW, 'Participate', { variant: 'coral' }),
    txt(W / 2, 730, 'Save event · Add to calendar', { f: 'medium', size: 13, color: colors.blue, anchor: 'middle' }),
  ]),
  homeIndicator(),
]);

S['07-03-create-event'] = () => screen('create-event', [
  K.headerBar({ title: 'Create an event' }),
  field(PAD, 120, CW, { label: 'Event title', placeholder: 'e.g. Couscous workshop for beginners' }).node,
  g('date-time', [
    field(PAD, 210, (CW - 12) / 2, { label: 'Date', value: '16 March' }).node,
    field(PAD + (CW + 12) / 2, 210, (CW - 12) / 2, { label: 'Time', value: '12:00' }).node,
  ]),
  field(PAD, 300, CW, { label: 'Location', placeholder: 'Address or meeting point' }).node,
  field(PAD, 390, CW, { label: 'Description', placeholder: 'What should people expect?', multiline: true }).node,
  g('free-toggle', [
    txt(PAD, 556, 'Free entry', { f: 'medium', size: 14.5 }),
    K.toggle(W - PAD - 52, 538, true),
  ]),
  button(PAD, 600, CW, 'Publish event', { variant: 'coral' }),
  homeIndicator(),
]);

S['07-04-events-empty'] = () => screen('events-empty', [
  K.backButton(),
  txt(PAD, 130, "WHAT'S ON", { f: 'semibold', size: 11, color: colors.coral, ls: 1.6 }),
  txt(PAD, 172, 'Événements', { f: 'serif', size: 40 }),
  chipRow(PAD, 196, ['Near me', 'Culture', 'Food', 'Music', 'Sports'], 3),
  g('empty-state', [
    circle(W / 2, 400, 44, { fill: colors.sand, name: 'empty-icon-bg' }),
    icon('calendar', W / 2 - 15, 385, 30, colors.muted),
    txt(W / 2, 480, 'No music events near you yet', { f: 'serif', size: 20, anchor: 'middle', name: 'empty-title' }),
    txt(W / 2, 508, 'Be the first — bring the malouf to your city.', { size: 14, color: colors.muted, anchor: 'middle' }),
    button((W - 220) / 2, 540, 220, 'Create an event', { variant: 'coral', h: 46, size: 14 }),
  ]),
  navBar('explore'),
]);

S['07-05-participate-confirm'] = () => {
  const sheetY = 470;
  return screen('participate-confirm', [
    rect(0, 0, W, H, { fill: 'rgba(16,26,38,0.5)', name: 'scrim' }),
    g('confirm-sheet', [
      rect(0, sheetY, W, H - sheetY, { r: 28, fill: colors.cream, name: 'sheet-bg' }),
      rect((W - 44) / 2, sheetY + 10, 44, 5, { r: 2.5, fill: colors.lineStrong, name: 'sheet-handle' }),
      circle(W / 2, sheetY + 70, 30, { fill: colors.greenSoft, name: 'check-halo' }),
      icon('check', W / 2 - 12, sheetY + 58, 24, colors.green, 2.6),
      txt(W / 2, sheetY + 136, "You're going! 🎉", { f: 'serif', size: 24, anchor: 'middle', name: 'confirm-title' }),
      txt(W / 2, sheetY + 164, '49 Tunisians are going to the Tempelhof picnic.', { size: 14, color: colors.muted, anchor: 'middle' }),
      button(PAD, sheetY + 196, CW, 'Add to my calendar', { variant: 'primary', h: 48 }),
      txt(W / 2, sheetY + 290, 'Cancel participation', { f: 'medium', size: 14, color: colors.coralDeep, anchor: 'middle' }),
      homeIndicator(),
    ]),
  ], { chrome: false });
};

module.exports = S;
