/** 11 — Explore & Details · 12 — Messages · 13 — Profile */
const K = require('./kit');
const Pt = require('./parts');
const { colors, W, H, PAD, g, txt, rect, circle, line, icon, button, field, screen, navBar, chipRow, homeIndicator, avatar } = K;
const { CW, P } = Pt;

const S = {};

// -- 11 · Explore -------------------------------------------------------------

S['11-01-explore'] = () => screen('explore', [
  txt(PAD, 80, 'Explore', { f: 'serif', size: 32, name: 'page-title' }),
  K.circleButton(W - PAD - 44, 44, 'filter'),
  // search
  g('search-bar', [
    rect(PAD, 100, CW, 50, { r: 25, fill: colors.white, stroke: colors.line, sw: 1.2, name: 'search-bg' }),
    icon('search', PAD + 16, 115, 20, colors.faint),
    txt(PAD + 46, 131, 'Search offers, events, people…', { size: 14, color: colors.faint }),
  ]),
  g('location-row', [
    icon('mapPin', PAD, 168, 14, colors.coral),
    txt(PAD + 20, 180, 'Paris · within 10 km', { f: 'medium', size: 13, color: colors.muted }),
    txt(W - PAD, 180, 'Change', { f: 'medium', size: 13, color: colors.blue, anchor: 'end' }),
  ]),
  chipRow(PAD, 200, ['All', 'Offers', 'Requests', 'Community', 'Events'], 0),
  Pt.listingRow(PAD, 256, CW, { title: 'Bright room in a 2-bed colocation near Bastille', label: 'Housing · Offer', sub: 'Sarah M. · 1.2 km · 3h ago', price: '€480', motif: 'arch', tint: colors.tealSoft }).node,
  Pt.listingRow(PAD, 364, CW, { title: 'Need a package delivered Paris → Tunis', label: 'Transport · Request', sub: 'Leïla T. · this week', price: 'Free', kind: 'request', motif: 'sunsea', tint: colors.blueSoft }).node,
  Pt.listingRow(PAD, 472, CW, { title: 'CV & interview coaching for newcomers', label: 'Advice · Offer', sub: 'Amine B. · video call', price: 'Free', motif: 'hands', tint: colors.blueSoft }).node,
  Pt.listingRow(PAD, 580, CW, { title: 'Homemade couscous & brik — Friday batch', label: 'Food · Offer', sub: 'Fatma Z. · Hamburg', price: '€9', motif: 'jasmine', tint: colors.amberSoft }).node,
  navBar('explore'),
]);

S['11-02-no-results'] = () => screen('explore-empty', [
  txt(PAD, 80, 'Explore', { f: 'serif', size: 32 }),
  g('search-bar', [
    rect(PAD, 100, CW, 50, { r: 25, fill: colors.white, stroke: colors.line, sw: 1.2 }),
    icon('search', PAD + 16, 115, 20, colors.faint),
    txt(PAD + 46, 131, 'violin lessons in Oslo', { size: 14, color: colors.ink }),
    icon('x', PAD + CW - 34, 116, 18, colors.faint),
  ]),
  chipRow(PAD, 170, ['All', 'Offers', 'Requests', 'Community', 'Events'], 1),
  g('empty-state', [
    circle(W / 2, 380, 44, { fill: colors.sand }),
    icon('search', W / 2 - 15, 365, 30, colors.muted),
    txt(W / 2, 460, 'No results for “violin lessons in Oslo”', { f: 'serif', size: 19, anchor: 'middle', name: 'empty-title' }),
    txt(W / 2, 488, 'Try widening the distance, or ask the community —', { size: 14, color: colors.muted, anchor: 'middle' }),
    txt(W / 2, 508, 'someone always knows someone.', { size: 14, color: colors.muted, anchor: 'middle' }),
    button((W - 240) / 2, 540, 240, 'Post a REQUEST', { variant: 'dark', h: 46, size: 14 }),
  ]),
  navBar('explore'),
]);

// -- 12 · Messages ------------------------------------------------------------

function inboxRow(y, p, preview, time, unread) {
  return g(`inbox-${K.idSafe(p.name)}`, [
    avatar(PAD, y, 48, p.initial, p.color, { verified: p.verified }),
    txt(PAD + 60, y + 18, p.name, { f: 'semibold', size: 15 }),
    txt(PAD + 60, y + 38, preview, { size: 13, color: unread ? colors.ink : colors.muted }),
    txt(W - PAD, y + 16, time, { size: 12, color: colors.faint, anchor: 'end' }),
    unread ? circle(W - PAD - 8, y + 34, 9, { fill: colors.coral, name: 'unread-dot' }) : '',
    unread ? txt(W - PAD - 8, y + 38, String(unread), { f: 'semibold', size: 10.5, color: colors.white, anchor: 'middle' }) : '',
  ]);
}

S['12-01-inbox'] = () => screen('inbox', [
  txt(PAD, 80, 'Messages', { f: 'serif', size: 32, name: 'page-title' }),
  K.circleButton(W - PAD - 44, 44, 'edit'),
  chipRow(PAD, 100, ['All', 'Offers', 'Requests', 'Matching'], 0, { size: 12.5, h: 34 }),
  inboxRow(160, P.sarah, 'The room is still available — visit Saturday?', '2m', 2),
  line(PAD + 60, 224, W - PAD, 224),
  inboxRow(238, P.amine, 'I land at 16:40, meet at arrivals ✈️', '1h', 1),
  line(PAD + 60, 302, W - PAD, 302),
  inboxRow(316, P.karim, 'Bring the darbouka on Sunday 🥁', '3h', 0),
  line(PAD + 60, 380, W - PAD, 380),
  inboxRow(394, P.fatma, 'Couscous batch ready Friday 14h', '1d', 0),
  navBar('messages'),
]);

S['12-02-chat'] = () => screen('chat', [
  g('chat-header', [
    K.backButton(PAD, 44),
    avatar(PAD + 56, 48, 38, P.sarah.initial, P.sarah.color, { verified: true }),
    txt(PAD + 104, 64, 'Sarah M.', { f: 'semibold', size: 15.5 }),
    txt(PAD + 104, 82, 'Housing · Bright room near Bastille', { size: 12, color: colors.muted }),
    K.circleButton(W - PAD - 44, 44, 'phone'),
  ]),
  // context card
  g('context-card', [
    rect(PAD, 108, CW, 62, { r: 16, fill: colors.white, stroke: colors.line, sw: 1, name: 'context-bg' }),
    Pt.motifTile(PAD + 10, 118, 42, 'arch', colors.tealSoft),
    txt(PAD + 62, 132, 'Bright room near Bastille', { f: 'semibold', size: 13.5 }),
    txt(PAD + 62, 150, '€480/mo · Paris 11e', { size: 12, color: colors.muted }),
    txt(W - PAD - 12, 142, 'View', { f: 'medium', size: 13, color: colors.blue, anchor: 'end' }),
  ]),
  // messages
  g('bubble-them-1', [
    rect(PAD, 200, 250, 58, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'bubble' }),
    txt(PAD + 14, 224, 'Ahla! The room is still available.', { size: 14 }),
    txt(PAD + 14, 244, 'Would Saturday 11h work for a visit?', { size: 14 }),
  ]),
  g('bubble-me-1', [
    rect(W - PAD - 226, 274, 226, 40, { r: 18, fill: colors.navy, name: 'bubble' }),
    txt(W - PAD - 212, 299, 'Perfect — Saturday 11h it is!', { size: 14, color: colors.onDark }),
  ]),
  g('bubble-them-2', [
    rect(PAD, 330, 208, 40, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'bubble' }),
    txt(PAD + 14, 355, 'Great, sending the address 📍', { size: 14 }),
  ]),
  txt(W / 2, 400, 'Today · 14:32', { size: 11.5, color: colors.faint, anchor: 'middle' }),
  // input
  g('chat-composer', [
    line(0, H - 92, W, H - 92, { stroke: colors.line }),
    rect(0, H - 92, W, 92, { fill: colors.cream, name: 'composer-bg' }),
    icon('paperclip', PAD, H - 66, 20, colors.muted),
    rect(PAD + 34, H - 78, CW - 34 - 52, 44, { r: 22, fill: colors.field, stroke: colors.line, name: 'input' }),
    txt(PAD + 50, H - 50, 'Write a message…', { size: 14, color: colors.faint }),
    icon('smile', PAD + CW - 82, H - 68, 18, colors.faint),
    circle(W - PAD - 20, H - 56, 20, { fill: colors.teal, name: 'send-bg' }),
    icon('send', W - PAD - 29, H - 65, 17, colors.white),
  ]),
  homeIndicator(),
]);

S['12-03-notifications'] = () => screen('notifications', [
  K.headerBar({ title: 'Notifications' }),
  ...[
    ['heart', colors.coralSoft, colors.coralDeep, 'Nour H. liked your moment', '“Real Tunisian olive oil…” · 12m'],
    ['message', colors.blueSoft, colors.blue, 'Sarah M. answered your question', 'Tap to read the answer · 1h'],
    ['check', colors.greenSoft, colors.green, 'Your answer was marked Best Answer', 'Mehdi K.’s question about permits · 2h'],
    ['calendar', colors.amberSoft, '#8F6400', 'Picnic — Tempelhof is tomorrow', '48 going · bring mint tea! · 5h'],
    ['users', colors.tealSoft, colors.tealDeep, '3 new Tunisians joined near Paris', 'Say ahla 👋 · 1d'],
  ].map(([ic, bg, fg, title, sub], i) => g(`notif-${i}`, [
    rect(PAD, 116 + i * 86, CW, 74, { r: 18, fill: i < 2 ? colors.white : 'transparent', stroke: i < 2 ? colors.line : 'transparent', sw: 1, name: 'notif-bg' }),
    circle(PAD + 34, 153 + i * 86, 20, { fill: bg }),
    icon(ic, PAD + 24, 143 + i * 86, 20, fg),
    txt(PAD + 66, 147 + i * 86, title, { f: 'semibold', size: 13.5, name: 'notif-title' }),
    txt(PAD + 66, 167 + i * 86, sub, { size: 12, color: colors.muted, name: 'notif-sub' }),
    i < 2 ? circle(W - PAD - 14, 153 + i * 86, 4, { fill: colors.coral }) : '',
  ])),
  homeIndicator(),
]);

// -- 13 · Profile -------------------------------------------------------------

S['13-01-profile'] = () => screen('profile', [
  g('profile-header', [
    rect(0, 0, W, 250, { fill: colors.navy, name: 'header-bg' }),
    K.circleButton(W - PAD - 44, 52, 'settings', { dark: true }),
    circle(W / 2, 140, 44, { fill: colors.coral, name: 'avatar-bg' }),
    txt(W / 2, 154, 'A', { f: 'serif', size: 36, color: colors.white, anchor: 'middle' }),
    txt(W / 2, 216, 'Amina Trabelsi', { f: 'serif', size: 24, color: colors.onDark, anchor: 'middle', name: 'profile-name' }),
    txt(W / 2, 240, 'Paris, France · member since 2026', { size: 13, color: colors.onDarkMuted, anchor: 'middle' }),
  ]),
  // stats
  g('stats-row', [
    rect(PAD, 274, CW, 72, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-card', name: 'stats-bg' }),
    ...[['4', 'Offers'], ['2', 'Requests'], ['7', 'Posts'], ['★ 4.8', 'Rating']].map(([n, l], i) => g(`stat-${l}`, [
      txt(PAD + CW / 8 + (i * CW) / 4, 306, n, { f: 'serif', size: 19, anchor: 'middle' }),
      txt(PAD + CW / 8 + (i * CW) / 4, 330, l, { size: 11.5, color: colors.muted, anchor: 'middle' }),
    ])),
  ]),
  // verify banner
  g('verify-banner', [
    rect(PAD, 362, CW, 60, { r: 16, fill: colors.tealSoft, name: 'banner-bg' }),
    icon('shield', PAD + 16, 378, 20, colors.tealDeep),
    txt(PAD + 48, 386, 'Verify your identity', { f: 'semibold', size: 14, color: colors.tealDeep }),
    txt(PAD + 48, 404, 'Get the green badge neighbours trust', { size: 12, color: colors.tealDeep }),
    icon('chevronRight', PAD + CW - 32, 380, 18, colors.tealDeep),
  ]),
  // menu
  ...[['gift', 'My offers & requests'], ['message', 'My community posts'], ['bookmark', 'Saved items'], ['star', 'Reviews'], ['heart', 'Matching — enabled'], ['settings', 'Settings & privacy']].map(([ic, label], i) => g(`menu-${K.idSafe(label)}`, [
    rect(PAD, 442 + i * 58, CW, 50, { r: 14, fill: colors.white, stroke: colors.line, sw: 1, name: 'row-bg' }),
    icon(ic, PAD + 16, 456 + i * 58, 19, colors.muted),
    txt(PAD + 48, 473 + i * 58, label, { f: 'medium', size: 14.5 }),
    icon('chevronRight', PAD + CW - 32, 458 + i * 58, 16, colors.faint),
  ])),
  navBar('profile'),
]);

S['13-02-my-posts'] = () => screen('my-posts', [
  K.headerBar({ title: 'My posts' }),
  chipRow(PAD, 104, ['All', 'Offers', 'Requests', 'Community'], 3),
  Pt.communityPostCard(PAD, 158, CW, { type: 'question', person: P.me, location: 'Paris, France', time: '4h', text: 'Does anyone know a trusted lawyer who can help with a French work permit renewal?', likes: 12, comments: 2, best: true }).node,
  g('edit-hint', [
    rect(PAD, 430, CW, 48, { r: 14, fill: colors.sand, name: 'hint-bg' }),
    icon('edit', PAD + 14, 442, 17, colors.muted),
    txt(PAD + 42, 460, 'Tap ⋯ on a post to edit or delete it', { size: 13, color: colors.muted }),
  ]),
  navBar('profile'),
]);

S['13-03-saved'] = () => screen('saved', [
  K.headerBar({ title: 'Saved' }),
  chipRow(PAD, 104, ['All', 'Housing', 'Events', 'Products'], 0),
  Pt.listingRow(PAD, 158, CW, { title: 'Bright room near Bastille', label: 'Housing · Offer', sub: '€480/mo · saved 2d ago', price: '€480', motif: 'arch', tint: colors.tealSoft }).node,
  Pt.listingRow(PAD, 266, CW, { title: 'Malouf & mezoued night — live concert', label: 'Event', sub: 'Sat 22 March · Paris', price: '€15', motif: 'bunting', tint: colors.coralSoft }).node,
  Pt.listingRow(PAD, 374, CW, { title: 'Sfax olive oil — first cold press, 5L', label: 'Product', sub: 'Aya M. · ships EU', price: '€48', motif: 'jasmine', tint: colors.amberSoft }).node,
  navBar('profile'),
]);

S['13-04-verify'] = () => screen('verify', [
  K.headerBar({ title: 'Identity verification' }),
  g('hero', [
    circle(W / 2, 220, 54, { fill: colors.tealSoft }),
    icon('shield', W / 2 - 20, 200, 40, colors.tealDeep, 1.8),
  ]),
  txt(W / 2, 330, 'Earn the trusted badge', { f: 'serif', size: 25, anchor: 'middle', name: 'title' }),
  txt(W / 2, 362, 'Verified members get more replies and can', { size: 14.5, color: colors.muted, anchor: 'middle' }),
  txt(W / 2, 384, 'organize official events and fundraisers.', { size: 14.5, color: colors.muted, anchor: 'middle' }),
  ...[['1', 'Photo of your ID or passport'], ['2', 'A quick selfie'], ['3', 'Review within 24h']].map(([n, t], i) => g(`step-${n}`, [
    circle(PAD + 14, 438 + i * 48, 14, { fill: colors.navy }),
    txt(PAD + 14, 443 + i * 48, n, { f: 'semibold', size: 12.5, color: colors.white, anchor: 'middle' }),
    txt(PAD + 42, 443 + i * 48, t, { size: 14.5 }),
  ])),
  button(PAD, 620, CW, 'Start verification', { variant: 'primary' }),
  txt(W / 2, 700, 'Your documents are encrypted and never shared.', { size: 12, color: colors.faint, anchor: 'middle' }),
  homeIndicator(),
]);

S['13-05-settings'] = () => screen('settings', [
  K.headerBar({ title: 'Settings' }),
  txt(PAD, 130, 'LANGUAGE', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  g('language-switch', [
    rect(PAD, 142, CW, 46, { r: 23, fill: colors.sand, name: 'switch-bg' }),
    rect(PAD + 4, 146, CW / 2 - 4, 38, { r: 19, fill: colors.white, shadow: 'shadow-card', name: 'switch-active' }),
    txt(PAD + CW / 4, 170, 'English', { f: 'semibold', size: 13.5, anchor: 'middle' }),
    txt(PAD + (3 * CW) / 4, 170, 'Français', { f: 'medium', size: 13.5, color: colors.muted, anchor: 'middle' }),
  ]),
  txt(PAD, 224, 'PRIVACY', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  ...[['Matching', 'Off by default — currently enabled', true],
    ['Show city on my posts', 'Helps neighbours find you', true],
    ['Anonymous mode available', 'Requires alternate contact info', false]].map(([t, s, on], i) => g(`privacy-${i}`, [
    rect(PAD, 236 + i * 82, CW, 70, { r: 16, fill: colors.white, stroke: colors.line, sw: 1, name: 'row-bg' }),
    txt(PAD + 16, 264 + i * 82, t, { f: 'semibold', size: 14.5 }),
    txt(PAD + 16, 284 + i * 82, s, { size: 12, color: colors.muted }),
    K.toggle(PAD + CW - 66, 256 + i * 82, on),
  ])),
  txt(PAD, 510, 'NOTIFICATIONS', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  ...[['Replies & answers', true], ['Events near me', true], ['Matching', false]].map(([t, on], i) => g(`notif-setting-${i}`, [
    rect(PAD, 522 + i * 58, CW, 50, { r: 14, fill: colors.white, stroke: colors.line, sw: 1, name: 'row-bg' }),
    txt(PAD + 16, 553 + i * 58, t, { f: 'medium', size: 14.5 }),
    K.toggle(PAD + CW - 62, 532 + i * 58, on),
  ])),
  txt(W / 2, 740, 'Sign out', { f: 'medium', size: 14, color: colors.coralDeep, anchor: 'middle' }),
  homeIndicator(),
]);

module.exports = S;
