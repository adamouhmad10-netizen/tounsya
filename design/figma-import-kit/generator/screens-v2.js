/**
 * Exact recreation pass — every screen below is traced directly from real
 * screenshots of the running app (localhost:8081, puppeteer @ 390×844) plus
 * the actual route source files. Replaces the earlier approximated screens.
 */
const K = require('./kit');
const Pt = require('./parts');
const { colors, W, H, PAD, g, txt, rect, circle, line, icon, button, field, screen, navBar, chipRow, chip, homeIndicator, avatar, pillBadge } = K;
const CW = W - PAD * 2;

const S = {};

// ============================================================ 04 · AUTH ====

S['04-01-onboarding'] = () => screen('onboarding', [
  txt(W - PAD, 80, 'Skip', { f: 'medium', size: 15, color: colors.muted, anchor: 'end', name: 'skip' }),
  g('hero-arch', [
    `<clipPath id="onb-arch-clip"><path d="M${PAD + 30} ${360} V${(120 + 360) / 2} a${(360 - 120) / 2 * 0.5 + 90} ${(360 - 120) / 2} 0 0 1 ${CW - 60} 0 V360 Z"/></clipPath>`,
    K.el('path', { d: `M${PAD + 30} 360 V210 a150 150 0 0 1 300 0 V360 Z`, fill: colors.white }),
    `<g clip-path="url(#onb-arch-clip)">`, K.motif('sunsea', PAD + 30, 60, 300, 300, colors.white), `</g>`,
  ]),
  txt(W / 2, 400, 'HELP, BOTH WAYS', { f: 'semibold', size: 12.5, color: colors.coral, ls: 1.6, anchor: 'middle', name: 'overline' }),
  txt(W / 2, 438, 'Offer a hand.', { f: 'serif', size: 34, anchor: 'middle', name: 'title-1' }),
  txt(W / 2, 476, 'Ask for one.', { f: 'serif', size: 34, anchor: 'middle', name: 'title-2' }),
  txt(W / 2, 520, 'Post what you need, or what you can', { size: 16, color: colors.muted, anchor: 'middle' }),
  txt(W / 2, 544, 'give. Someone from the community', { size: 16, color: colors.muted, anchor: 'middle' }),
  txt(W / 2, 568, 'answers.', { size: 16, color: colors.muted, anchor: 'middle' }),
  g('dots', [
    rect(W / 2 - 22, 612, 24, 8, { r: 4, fill: colors.coral, name: 'dot-active' }),
    circle(W / 2 + 12, 616, 4, { fill: colors.lineStrong, name: 'dot' }),
    circle(W / 2 + 30, 616, 4, { fill: colors.lineStrong, name: 'dot' }),
  ]),
  button(PAD, 700, CW, 'Continue', { variant: 'dark' }),
  txt(W / 2, 782, 'Takes less than a minute', { size: 13, color: colors.muted, anchor: 'middle' }),
  homeIndicator(),
]);

S['04-02-signin'] = () => screen('signin', [
  K.backButton(),
  K.logo(W - PAD - 64, 40, 64),
  txt(PAD, 210, 'BIENVENUE', { f: 'semibold', size: 12.5, color: colors.coral, ls: 1.6, name: 'overline' }),
  txt(PAD, 250, 'Ahla! Sign in to', { f: 'serif', size: 32, name: 'title-1' }),
  txt(PAD, 288, 'continue', { f: 'serif', size: 32, name: 'title-2' }),
  txt(PAD, 322, 'Sign in with your phone number, or create an', { size: 15, color: colors.muted }),
  txt(PAD, 344, 'account in a minute.', { size: 15, color: colors.muted }),
  txt(PAD + 2, 390, 'PHONE NUMBER', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  g('phone-row', [
    rect(PAD, 402, 100, 56, { r: 16, fill: colors.field, stroke: colors.line, sw: 1.3, name: 'country-code' }),
    txt(PAD + 14, 436, '🇫🇷 +33', { f: 'medium', size: 15 }),
    icon('chevronDown', PAD + 78, 420, 15, colors.muted),
    rect(PAD + 116, 402, CW - 116, 56, { r: 16, fill: colors.field, stroke: colors.line, sw: 1.3, name: 'phone-input' }),
    txt(PAD + 132, 436, '6 45 12 88 30', { size: 16, color: colors.faint }),
  ]),
  rect(PAD, 476, CW, 52, { r: 26, fill: colors.faint, name: 'btn-continue-disabled' }),
  txt(W / 2, 508, 'Continue', { f: 'semibold', size: 15, color: colors.white, anchor: 'middle' }),
  g('divider', [
    line(PAD, 558, W / 2 - 20, 558), line(W / 2 + 20, 558, W - PAD, 558),
    txt(W / 2, 563, 'OR', { size: 12.5, color: colors.faint, anchor: 'middle', f: 'semibold' }),
  ]),
  g('whatsapp-btn', [
    rect(PAD, 586, CW, 56, { r: 28, fill: colors.white, stroke: colors.line, sw: 1.3, name: 'btn-bg' }),
    icon('message', W / 2 - 118, 604, 20, colors.ink),
    txt(W / 2 - 88, 620, 'Continue with WhatsApp', { f: 'semibold', size: 15.5 }),
  ]),
  txt(W / 2, 668, 'By continuing you accept our Terms of Use', { size: 12.5, color: colors.faint, anchor: 'middle' }),
  txt(W / 2, 688, 'and Privacy Policy.', { size: 12.5, color: colors.faint, anchor: 'middle' }),
  homeIndicator(),
]);

S['04-03-otp'] = () => {
  const boxW = 76, gap = (CW - boxW * 6) / 5;
  const boxes = [];
  for (let i = 0; i < 6; i++) {
    const x = PAD + i * (boxW + gap);
    boxes.push(rect(x, 246, boxW, 78, { r: 16, fill: colors.field, stroke: i === 0 ? colors.teal : colors.line, sw: i === 0 ? 2 : 1.3, name: 'otp-box' }));
    if (i === 0) boxes.push(rect(x + boxW / 2 - 1, 268, 2, 34, { fill: colors.teal, name: 'caret' }));
  }
  return screen('otp', [
    K.backButton(),
    txt(PAD, 190, 'Enter the code', { f: 'serif', size: 32, name: 'title' }),
    txt(PAD, 222, 'We sent a 6-digit code by SMS to', { size: 15, color: colors.muted }),
    txt(PAD, 244, '+33 6 45 12 88 30', { f: 'semibold', size: 15, name: 'phone-echo' }),
    ...boxes,
    rect(PAD, 356, CW, 52, { r: 26, fill: colors.faint, name: 'btn-continue-disabled' }),
    txt(W / 2, 388, 'Continue', { f: 'semibold', size: 15, color: colors.white, anchor: 'middle' }),
    txt(W / 2, 438, 'Resend code in 0:29', { size: 14.5, color: colors.muted, anchor: 'middle' }),
    txt(W / 2, 468, 'Change phone number', { f: 'semibold', size: 14.5, color: colors.blue, anchor: 'middle' }),
    homeIndicator(),
  ]);
};

S['04-04-location-setup'] = () => screen('location-setup', [
  K.backButton(),
  g('map-hero', [
    circle(W / 2, 288, 120, { fill: colors.tealSoft, name: 'halo-outer' }),
    circle(W / 2, 288, 78, { fill: colors.teal, opacity: 0.5, name: 'halo-inner' }),
    icon('mapPin', W / 2 - 24, 250, 48, colors.coral, 2),
    circle(W / 2 + 82, 250, 6, { fill: colors.amber }),
    circle(W / 2 - 88, 366, 5, { fill: colors.navy }),
    circle(W / 2 + 76, 372, 6, { fill: colors.teal }),
  ]),
  txt(W / 2, 448, 'Where are you?', { f: 'serif', size: 34, anchor: 'middle', name: 'title' }),
  txt(W / 2, 480, 'Tounsya shows offers and requests near', { size: 15.5, color: colors.muted, anchor: 'middle' }),
  txt(W / 2, 502, 'you. Choose how to set your area — you', { size: 15.5, color: colors.muted, anchor: 'middle' }),
  txt(W / 2, 524, 'can change it anytime.', { size: 15.5, color: colors.muted, anchor: 'middle' }),
  button(PAD, 566, CW, 'Use my current location', { variant: 'primary', iconName: 'mapPin' }),
  button(PAD, 630, CW, 'Choose my city manually', { variant: 'secondary' }),
  txt(W / 2, 700, 'Your exact position is never shared — members', { size: 12.5, color: colors.faint, anchor: 'middle' }),
  txt(W / 2, 720, 'only see your city and approximate distance.', { size: 12.5, color: colors.faint, anchor: 'middle' }),
  homeIndicator(),
]);

S['04-05-profile-setup'] = () => screen('profile-setup', [
  K.backButton(),
  txt(PAD, 176, 'Almost there', { f: 'serif', size: 32, name: 'title' }),
  txt(PAD, 206, 'A few details so the community knows who', { size: 15, color: colors.muted }),
  txt(PAD, 228, 'they are helping.', { size: 15, color: colors.muted }),
  g('avatar-row', [
    circle(PAD + 36, 288, 36, { fill: colors.teal, name: 'avatar-bg' }),
    txt(PAD + 36, 300, 'T', { f: 'serif', size: 28, color: colors.white, anchor: 'middle' }),
    rect(PAD + 88, 262, 148, 52, { r: 26, fill: colors.blueSoft, name: 'add-photo-bg' }),
    icon('camera', PAD + 104, 278, 18, colors.blue),
    txt(PAD + 130, 293, 'Add a photo', { f: 'semibold', size: 14.5, color: colors.blue }),
  ]),
  field(PAD, 340, CW, { label: 'Full name', placeholder: 'Amine Ben Salah' }).node,
  field(PAD, 424, CW, { label: 'Current city & country', value: 'Paris' }).node,
  g('bio-field', [
    txt(PAD + 2, 496, 'SHORT BIO', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    txt(PAD + 94, 496, 'optional', { size: 11, color: colors.faint }),
    rect(PAD, 508, CW, 92, { r: 14, fill: colors.field, stroke: colors.line, sw: 1.3, name: 'bio-bg' }),
    txt(PAD + 16, 532, 'What can you offer? What might', { size: 14.5, color: colors.faint }),
    txt(PAD + 16, 554, 'you need?', { size: 14.5, color: colors.faint }),
  ]),
  txt(PAD + 2, 626, 'PREFERRED LANGUAGE', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  g('lang-switch', [
    rect(PAD, 638, (CW - 12) / 2, 54, { r: 27, fill: colors.navy, name: 'lang-en' }),
    txt(PAD + (CW - 12) / 4, 671, 'English', { f: 'semibold', size: 15, color: colors.white, anchor: 'middle' }),
    rect(PAD + (CW + 12) / 2, 638, (CW - 12) / 2, 54, { r: 27, fill: colors.white, stroke: colors.line, sw: 1.2, name: 'lang-fr' }),
    txt(PAD + (CW + 12) / 2 + (CW - 12) / 4, 671, 'Français', { f: 'medium', size: 15, anchor: 'middle' }),
  ]),
  g('matching-note', [
    rect(PAD, 712, CW, 66, { r: 16, fill: colors.pinkSoft, name: 'note-bg' }),
    icon('heart', PAD + 14, 732, 17, colors.pink),
    txt(PAD + 42, 730, 'Matching (Rencontre) stays off by default.', { size: 12.5, color: colors.pink, f: 'medium' }),
    txt(PAD + 42, 750, 'You can enable it later from your profile.', { size: 12.5, color: colors.pink }),
  ]),
  button(PAD, 796, CW, 'Done', { variant: 'dark' }),
]);

// ============================================================ 05 · HOME ====

S['05-01-home'] = () => {
  const parts = [];
  parts.push(g('header', [
    txt(PAD, 66, 'AHLA W SAHLA', { f: 'semibold', size: 12, color: colors.coral, ls: 1.5, name: 'overline' }),
    txt(PAD, 100, 'Bonjour, Amine', { f: 'serif', size: 30, name: 'greeting' }),
    icon('mapPin', PAD, 112, 13, colors.muted),
    txt(PAD + 18, 124, 'Paris, France', { size: 13.5, color: colors.muted }),
    circle(W - PAD - 66, 62, 22, { fill: colors.white, stroke: colors.line, sw: 1, name: 'bell-bg' }),
    icon('bell', W - PAD - 78, 50, 20, colors.ink),
    circle(W - PAD - 48, 46, 5, { fill: colors.coral, name: 'bell-dot' }),
    circle(W - PAD - 22, 62, 22, { fill: colors.teal, name: 'avatar-bg' }),
    txt(W - PAD - 22, 68, 'A', { f: 'serif', size: 17, color: colors.white, anchor: 'middle' }),
    circle(W - PAD - 10, 78, 8, { fill: colors.white }),
    circle(W - PAD - 10, 78, 6.5, { fill: colors.green }),
    icon('check', W - PAD - 15, 73.5, 9, colors.white, 3),
  ]));
  parts.push(g('ai-search', [
    rect(PAD, 148, CW, 60, { r: 30, fill: colors.white, stroke: colors.line, sw: 1.2, shadow: 'shadow-card', name: 'ai-bg' }),
    circle(PAD + 32, 178, 17, { fill: colors.teal, name: 'ai-icon-bg' }),
    icon('sparkle', PAD + 24, 170, 16, colors.white),
    txt(PAD + 58, 172, 'Ask Tounsya AI', { f: 'semibold', size: 14.5, name: 'ai-title' }),
    txt(PAD + 58, 192, '“Find me a ride to Tunis this weekend…”', { size: 12, color: colors.faint }),
    icon('phone', PAD + CW - 34, 168, 18, colors.muted),
  ]));
  parts.push(Pt.offerRequestTiles(228));
  const mods = [['heart', 'Fundraisers', colors.coralSoft, colors.coral], ['calendar', 'Events', colors.amberSoft, '#8F6400'], ['plane', 'Travelers', colors.tealSoft, colors.tealDeep], ['heart', 'Matching', colors.pinkSoft, colors.pink]];
  parts.push(g('modules', mods.map(([ic, label, bg, fg], i) => {
    const bw = (CW - 3 * 14) / 4, x = PAD + i * (bw + 14);
    return g(`module-${K.idSafe(label)}`, [
      circle(x + bw / 2, 380, bw / 2, { fill: bg, name: 'module-bg' }),
      icon(ic, x + bw / 2 - 12, 368, 24, fg),
      txt(x + bw / 2, 428, label, { f: 'medium', size: 12.5, anchor: 'middle', name: 'module-label' }),
    ]);
  })));
  const cats = [['home', 'Housing'], ['briefcase', 'Jobs'], ['plus', 'Health']];
  const cats2 = [['gift', 'Products'], ['message', 'Advice']];
  let cx0 = PAD;
  const catRow1 = cats.map(([ic, label]) => {
    const w0 = K.tw(label, 15, 'medium') + 54;
    const c = g(`cat-${K.idSafe(label)}`, [
      rect(cx0, 456, w0, 46, { r: 23, fill: colors.white, stroke: colors.line, sw: 1.2, name: 'cat-bg' }),
      icon(ic, cx0 + 14, 469, 18, colors.ink),
      txt(cx0 + 38, 485, label, { f: 'medium', size: 15 }),
    ]);
    cx0 += w0 + 10;
    return c;
  });
  let cx1 = PAD;
  const catRow2 = cats2.map(([ic, label]) => {
    const w0 = K.tw(label, 15, 'medium') + 54;
    const c = g(`cat-${K.idSafe(label)}`, [
      rect(cx1, 510, w0, 46, { r: 23, fill: colors.white, stroke: colors.line, sw: 1.2, name: 'cat-bg' }),
      icon(ic, cx1 + 14, 523, 18, colors.ink),
      txt(cx1 + 38, 539, label, { f: 'medium', size: 15 }),
    ]);
    cx1 += w0 + 10;
    return c;
  });
  parts.push(g('categories', [...catRow1, ...catRow2]));
  parts.push(txt(PAD, 594, 'Community', { f: 'serif', size: 27, name: 'community-title' }));
  parts.push(g('view-all', [
    txt(W - PAD, 590, 'View all', { f: 'semibold', size: 14, color: colors.blue, anchor: 'end' }),
    icon('chevronRight', W - PAD - 4, 578, 14, colors.blue),
  ]));
  parts.push(chipRow(PAD, 612, ['All', 'Questions', 'Information', 'Moments'], 0));
  const pc = Pt.communityPostCard(PAD, 668, CW, {
    type: 'moment', person: Pt.P.leilaT, location: 'Lyon, France', time: '2h',
    text: 'Brought back real Tunisian olive oil this weekend. It feels like a little piece of home.',
    media: 'oliveBranch', mediaTint: colors.cream, likes: 34, comments: 3,
  });
  parts.push(pc.node);
  const ry = 668 + pc.h + 24;
  parts.push(K.sectionHeader(PAD, ry, 'Recommended near you'));
  parts.push(Pt.listingRow(PAD, ry + 30, CW, { title: 'Bright room in a 2-bed colocation near Bastille', label: 'Housing · Offer', sub: 'Sarah M. · 2.4 km', price: '€480', motif: 'archDoor', tint: colors.tealSoft }).node);
  parts.push(navBar('home'));
  return screen('home', parts);
};

S['05-02-community-feed'] = () => {
  const parts = [
    K.backButton(),
    K.circleButton(W - PAD - 44, 52, 'plus'),
    txt(PAD, 130, 'TOGETHER', { f: 'semibold', size: 12, color: colors.coral, ls: 1.6, name: 'overline' }),
    txt(PAD, 176, 'Community', { f: 'serif', size: 40, name: 'page-title' }),
    chipRow(PAD, 200, ['All', 'Questions', 'Information', 'Moments'], 0),
  ];
  let y = 256;
  const leila = Pt.communityPostCard(PAD, y, CW, {
    type: 'moment', person: Pt.P.leilaT, location: 'Lyon, France', time: '2h',
    text: 'Brought back real Tunisian olive oil this weekend. It feels like a little piece of home.',
    media: 'oliveBranch', mediaTint: colors.cream, likes: 34, comments: 3,
  });
  parts.push(leila.node); y += leila.h + 16;
  const mehdi = Pt.communityPostCard(PAD, y, CW, {
    type: 'question', person: Pt.P.mehdi, location: 'Paris, France', time: '5h',
    text: 'Does anyone know a trusted lawyer who can help with a French work permit renewal?',
    likes: 12, comments: 3, best: true,
  });
  parts.push(mehdi.node); y += mehdi.h + 16;
  const amira = Pt.communityPostCard(PAD, y, CW, {
    type: 'info', person: Pt.P.amira, location: 'Milan, Italy', time: '8h',
    text: 'The Tunisian consulate will provide a mobile administrative service in Milan this Saturday.',
    likes: 58, comments: 4,
  });
  parts.push(amira.node);
  parts.push(navBar('home'));
  return screen('community-feed', parts);
};

S['05-03-community-question'] = () => {
  const parts = [K.headerBar({ title: 'Question' })];
  const pc = Pt.communityPostCard(PAD, 108, CW, {
    type: 'question', person: Pt.P.mehdi, location: 'Paris, France', time: '5h',
    text: 'Does anyone know a trusted lawyer who can help with a French work permit renewal?',
    likes: 12, comments: 3, best: true,
  });
  parts.push(pc.node);
  let y = 108 + pc.h + 20;
  parts.push(txt(PAD, y, '3 ANSWERS', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2, name: 'answers-header' }));
  y += 16;
  const c1 = Pt.commentRow(PAD, y, CW, { person: Pt.P.sarah, time: '4h', text: 'Maître Bouazizi near République helped me renew mine last spring — spoke Arabic and French, very clear about the fees, and the whole file took three weeks. I can share her contact in private.', likes: 18, best: true });
  parts.push(c1.node); y += c1.h + 8;
  const c1r = Pt.commentRow(PAD, y, CW, { person: Pt.P.mehdi, time: '3h', text: 'That would be amazing, thank you Sarah — sending you a message now.', likes: 4, indent: true });
  parts.push(c1r.node); y += c1r.h + 12;
  parts.push(Pt.composerBar(H - 92, 'Write an answer…'));
  parts.push(homeIndicator());
  return screen('post-detail', parts);
};

S['05-04-create-post-type'] = () => {
  const order = ['moment', 'question', 'info', 'recommendation', 'general'];
  const hints = {
    moment: 'A photo, a daily experience, a short update.',
    question: 'Ask other Tunisians for advice or information.',
    info: 'Share useful news or guidance with the community.',
    recommendation: 'Recommend a place, service, product or professional.',
    general: "Anything that doesn't fit another category.",
  };
  return screen('post-type', [
    K.headerBar({ title: 'Community Post' }),
    txt(PAD, 138, 'What would you like to', { f: 'serif', size: 30, name: 'title-1' }),
    txt(PAD, 172, 'share?', { f: 'serif', size: 30, name: 'title-2' }),
    txt(PAD, 202, 'Community posts are separate from offers and', { size: 14.5, color: colors.muted }),
    txt(PAD, 224, "requests — they're for talking with each other.", { size: 14.5, color: colors.muted }),
    ...order.map((t, i) => {
      const m = Pt.POST_TYPES[t];
      const y = 254 + i * 96;
      return g(`type-${t}`, [
        rect(PAD, y, CW, 84, { r: 18, fill: colors.white, stroke: colors.line, sw: 1.2, shadow: 'shadow-card', name: 'type-bg' }),
        rect(PAD + 18, y + 20, 44, 44, { r: 14, fill: m.bg, name: 'type-icon-bg' }),
        icon(m.icon, PAD + 29, y + 31, 22, m.fg),
        txt(PAD + 78, y + 36, m.label === 'General post' ? 'General Post' : m.label, { f: 'semibold', size: 17, name: 'type-title' }),
        txt(PAD + 78, y + 58, hints[t], { size: 13, color: colors.muted, name: 'type-hint' }),
        circle(PAD + CW - 34, y + 42, 12, { fill: 'none', stroke: colors.lineStrong, sw: 1.6 }),
      ]);
    }),
    rect(PAD, 254 + 5 * 96 + 12, CW, 56, { r: 28, fill: colors.tealSoft, name: 'btn-continue-disabled' }),
    txt(W / 2, 254 + 5 * 96 + 46, 'Continue', { f: 'semibold', size: 16, color: colors.white, anchor: 'middle' }),
    homeIndicator(),
  ]);
};

// ==================================================== 06 · OFFER/REQUEST ====

const CATS = ['Housing', 'Transport', 'Delivery', 'Jobs', 'Advice', 'Health', 'Products'];
function categoryChips(y, selectedIdx) {
  const row1 = CATS.slice(0, 4), row2 = CATS.slice(4);
  let x = PAD;
  const c1 = row1.map((label, i) => {
    const idx = i;
    const c = chip(x, y, label, { selected: idx === selectedIdx, size: 15, h: 44 });
    x += c.w + 10; return c.node;
  });
  x = PAD;
  const c2 = row2.map((label, i) => {
    const idx = i + 4;
    const c = chip(x, y + 54, label, { selected: idx === selectedIdx, size: 15, h: 44 });
    x += c.w + 10; return c.node;
  });
  return g('category-chips', [...c1, ...c2]);
}

S['06-01-create-offer'] = () => screen('create-offer', [
  K.backButton(),
  pillBadge(W - PAD - 74, 52, 'OFFER', colors.tealSoft, colors.tealDeep, { size: 12, h: 30 }).node,
  txt(PAD, 172, 'I PROPOSE A SERVICE', { f: 'semibold', size: 12, color: colors.tealDeep, ls: 1.4, name: 'overline' }),
  txt(PAD, 216, 'New offer', { f: 'serif', size: 40, name: 'title' }),
  txt(PAD + 2, 248, 'CATEGORY', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  categoryChips(260, 0),
  field(PAD, 372, CW, { label: 'Title', placeholder: 'Bright room near Bastille — from March' }).node,
  g('desc-field', [
    txt(PAD + 2, 462, 'DESCRIPTION', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    rect(PAD, 474, CW, 108, { r: 14, fill: colors.field, stroke: colors.line, sw: 1.3, name: 'desc-bg' }),
    txt(PAD + 16, 500, 'Sunny furnished room, friendly flatmate,', { size: 15, color: colors.faint }),
    txt(PAD + 16, 522, 'fibre wifi. Looking for someone tidy and', { size: 15, color: colors.faint }),
    txt(PAD + 16, 544, 'easy-going.', { size: 15, color: colors.faint }),
  ]),
  txt(PAD + 2, 604, 'PHOTOS', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  txt(PAD + 74, 604, 'UP TO 5', { size: 11, color: colors.faint }),
  g('photo-slots', [0, 1, 2, 3, 4].map((i) => {
    const sw2 = (CW - 4 * 10) / 5, x = PAD + i * (sw2 + 10);
    if (i === 0) return g('photo-add', [
      rect(x, 616, sw2, sw2, { r: 14, fill: colors.blueSoft, stroke: colors.blue, sw: 1.3, dash: '4 4', name: 'photo-add-bg' }),
      icon('camera', x + sw2 / 2 - 9, 630, 18, colors.blue),
      txt(x + sw2 / 2, 664, 'Add', { f: 'semibold', size: 11.5, color: colors.blue, anchor: 'middle' }),
    ]);
    if (i <= 2) return g(`photo-${i}`, [
      rect(x, 616, sw2, sw2, { r: 14, fill: colors.tealSoft, name: 'photo-filled' }),
      icon('image', x + sw2 / 2 - 9, 636, 18, colors.tealDeep),
    ]);
    return rect(x, 616, sw2, sw2, { r: 14, fill: colors.sand, name: 'photo-empty' });
  })),
  txt(PAD + 2, 716, 'PRICE', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  rect(PAD, 728, CW - 100, 52, { r: 14, fill: colors.field, stroke: colors.line, sw: 1.3, name: 'price-bg' }),
  txt(PAD + 16, 760, '€ 480 / month', { size: 15.5, color: colors.faint }),
  txt(W - PAD - 90, 738, 'FREE', { f: 'semibold', size: 11, color: colors.muted, ls: 1 }),
  K.toggle(W - PAD - 52, 750, false),
  field(PAD, 802, CW, { label: 'Location', value: 'Paris' }).node,
]);

S['06-02-create-request'] = () => screen('create-request', [
  K.backButton(),
  pillBadge(W - PAD - 90, 52, 'REQUEST', colors.blueSoft, colors.blue, { size: 12, h: 30 }).node,
  txt(PAD, 172, "I'M LOOKING FOR", { f: 'semibold', size: 12, color: colors.blue, ls: 1.4, name: 'overline' }),
  txt(PAD, 216, 'New request', { f: 'serif', size: 40, name: 'title' }),
  txt(PAD + 2, 248, 'CATEGORY', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  categoryChips(260, 1),
  field(PAD, 372, CW, { label: 'Title', placeholder: 'Package to Tunis before Eid — under 3 kg' }).node,
  g('details-field', [
    txt(PAD + 2, 462, 'DETAILS', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    rect(PAD, 474, CW, 108, { r: 14, fill: colors.field, stroke: colors.line, sw: 1.3, name: 'details-bg' }),
    txt(PAD + 16, 500, 'A small box of gifts for my parents in La', { size: 15, color: colors.faint }),
    txt(PAD + 16, 522, 'Marsa. Flexible on dates — any traveler', { size: 15, color: colors.faint }),
    txt(PAD + 16, 544, 'mid-March works.', { size: 15, color: colors.faint }),
  ]),
  txt(PAD + 2, 604, 'ROUTE', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  rect(PAD, 616, (CW - 12) / 2, 56, { r: 14, fill: colors.field, stroke: colors.line, sw: 1.3, name: 'route-from' }),
  txt(PAD + 16, 650, 'Paris', { size: 16 }),
  rect(PAD + (CW + 12) / 2, 616, (CW - 12) / 2, 56, { r: 14, fill: colors.field, stroke: colors.line, sw: 1.3, name: 'route-to' }),
  txt(PAD + (CW + 12) / 2 + 16, 650, 'Tunis', { size: 16 }),
  txt(PAD + 2, 694, 'URGENCY', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  chipRow(PAD, 706, ['Flexible', 'This week', 'Urgent'], 1, { size: 15, h: 44 }),
  txt(PAD + 2, 774, 'BUDGET', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  txt(PAD + 74, 774, 'optional', { size: 11, color: colors.faint }),
  rect(PAD, 786, CW, 52, { r: 14, fill: colors.field, stroke: colors.line, sw: 1.3, name: 'budget-bg' }),
  txt(PAD + 16, 818, '€ 20 · negotiable', { size: 15.5, color: colors.faint }),
  g('anon-row', [
    rect(PAD, 858, CW, 68, { r: 16, fill: colors.white, stroke: colors.line, sw: 1.2, name: 'anon-bg' }),
    txt(PAD + 16, 890, 'Post anonymously', { f: 'semibold', size: 16 }),
    txt(PAD + 16, 912, 'Your name, photo and profile stay hidden', { size: 12.5, color: colors.muted }),
    K.toggle(PAD + CW - 66, 878, false),
  ]),
]);

S['06-03-create-success'] = () => screen('create-success', [
  g('success-mark', [
    circle(W / 2, 300, 60, { fill: colors.greenSoft, name: 'halo' }),
    circle(W / 2 - 76, 268, 4, { fill: colors.amber }),
    circle(W / 2 + 74, 268, 4, { fill: colors.coral }),
    circle(W / 2 - 76, 332, 4, { fill: colors.pink }),
    circle(W / 2 + 74, 332, 4, { fill: colors.teal }),
    circle(W / 2, 300, 44, { fill: colors.green, name: 'disc' }),
    K.el('path', { d: `M${W / 2 - 18} 300 l14 14 24 -28`, stroke: colors.white, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  ]),
  txt(W / 2, 434, 'Your offer is live!', { f: 'serif', size: 34, anchor: 'middle', name: 'title' }),
  txt(W / 2, 470, "Members nearby can see it now. We'll", { size: 15.5, color: colors.muted, anchor: 'middle' }),
  txt(W / 2, 492, 'message you as soon as someone', { size: 15.5, color: colors.muted, anchor: 'middle' }),
  txt(W / 2, 514, 'answers.', { size: 15.5, color: colors.muted, anchor: 'middle' }),
  button(PAD, 578, CW, 'View my post', { variant: 'primary' }),
  button(PAD, 642, CW, 'Share', { variant: 'secondary', iconName: 'share' }),
  txt(W / 2, 730, 'Back to home', { f: 'semibold', size: 15, color: colors.blue, anchor: 'middle' }),
  homeIndicator(),
]);

S['06-04-listing-detail'] = () => {
  const parts = [
    K.motif('archDoor', 0, 0, W, 340, colors.tealSoft),
    K.backButton(PAD, 52),
  ];
  parts.push(g('detail-card', [
    rect(0, 316, W, H - 316, { r: 28, fill: colors.white, name: 'detail-bg' }),
    pillBadge(PAD, 342, 'OFFER', colors.tealSoft, colors.tealDeep, { size: 12 }).node,
    pillBadge(PAD + 78, 342, 'Housing', colors.sand, colors.ink, { size: 12 }).node,
    txt(PAD, 402, 'Bright room in a 2-bed', { f: 'serif', size: 25, name: 'title-1' }),
    txt(PAD, 434, 'colocation near Bastille', { f: 'serif', size: 25, name: 'title-2' }),
    txt(PAD, 476, '€480', { f: 'serif', size: 26, color: colors.coral, name: 'price' }),
    txt(PAD + 78, 476, '/ month · all bills included', { size: 14.5, color: colors.muted }),
    icon('mapPin', PAD, 508, 15, colors.faint), txt(PAD + 20, 520, 'Paris 11e — Bastille', { size: 13.5, color: colors.muted }),
    icon('clock', PAD + 172, 508, 15, colors.faint), txt(PAD + 192, 520, '2h ago', { size: 13.5, color: colors.muted }),
    txt(PAD + 250, 520, '· 2.4 km', { size: 13.5, color: colors.muted }),
    txt(PAD, 576, 'DESCRIPTION', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    txt(PAD, 606, 'Sunny furnished room in a friendly shared', { size: 15 }),
    txt(PAD, 628, 'flat, 5 minutes from Bastille metro. One', { size: 15 }),
    txt(PAD, 650, 'flatmate (Tunisian, works in design). Fibre', { size: 15 }),
    txt(PAD, 672, 'wifi, dishwasher, washing machine.', { size: 15 }),
    txt(PAD, 694, 'Available from March 1st — looking for a', { size: 15 }),
    txt(PAD, 716, 'tidy, easy-going person.', { size: 15 }),
    txt(PAD, 758, 'AMENITIES', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    ...['Fibre wifi', 'Furnished', 'Private bath', 'Washing machine'].map((a, i) => {
      const w0 = K.tw(a, 14.5, 'medium') + 46;
      const positions = [[PAD, 770], [PAD + 130, 770], [PAD + 260, 770], [PAD, 822]];
      const [x, y] = positions[i];
      return g(`amenity-${i}`, [
        rect(x, y, w0, 42, { r: 21, fill: colors.white, stroke: colors.line, sw: 1.2, name: 'amenity-bg' }),
        icon('check', x + 12, y + 12, 15, colors.teal, 2.4),
        txt(x + 32, y + 27, a, { f: 'medium', size: 13.5 }),
      ]);
    }),
    txt(PAD, 902, 'OFFERED BY', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    rect(PAD, 914, CW, 70, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'poster-bg' }),
    avatar(PAD + 12, 926, 44, 'S', colors.teal),
    txt(PAD + 66, 944, 'Sarah M.', { f: 'semibold', size: 15.5 }),
    pillBadge(PAD + 148, 928, 'Identity verified', colors.greenSoft, colors.green, { size: 11, iconName: 'shield' }).node,
  ]));
  parts.push(homeIndicator());
  return screen('listing-detail', parts);
};

// ============================================================ 07 · EVENTS ==

S['07-01-events-list'] = () => {
  const parts = [
    K.backButton(),
    K.circleButton(W - PAD - 44, 52, 'plus'),
    txt(PAD, 130, "WHAT'S ON", { f: 'semibold', size: 12, color: colors.coral, ls: 1.6, name: 'overline' }),
    txt(PAD, 178, 'Événements', { f: 'serif', size: 44, name: 'page-title' }),
    chipRow(PAD, 204, ['Near me', 'Culture', 'Food', 'Music', 'Sports'], 0),
  ];
  const evs = [
    { id: 'e1', title: 'Tunisian community picnic — Tempelhof', day: '16', month: 'MAR', time: '12:00 – 18:00', city: 'Berlin', org: Pt.P.karim, going: 48, motif: 'bunting', tint: colors.coralSoft },
    { id: 'e2', title: 'Malouf & mezoued night — live concert', day: '22', month: 'MAR', time: '20:30 – 23:30', city: 'Paris', org: Pt.P.amine, going: 112, motif: 'rings', tint: colors.navy },
  ];
  let y = 262;
  for (const e of evs) { const c = Pt.eventCard(PAD, y, e); parts.push(c.node); y += c.h + 22; }
  parts.push(navBar('explore'));
  return screen('events-list', parts);
};

S['07-02-event-detail'] = () => screen('event-detail', [
  K.motif('bunting', 0, 0, W, 330, colors.coralSoft),
  K.backButton(PAD, 52),
  g('detail-card', [
    rect(0, 306, W, H - 306, { r: 28, fill: colors.cream, name: 'detail-bg' }),
    pillBadge(PAD, 332, 'Community', colors.sand, colors.ink, { size: 12 }).node,
    pillBadge(PAD + 108, 332, 'Free entry', colors.greenSoft, colors.green, { size: 12 }).node,
    txt(PAD, 396, 'Tunisian community picnic', { f: 'serif', size: 26, name: 'title-1' }),
    txt(PAD, 428, '— Tempelhof', { f: 'serif', size: 26, name: 'title-2' }),
    txt(PAD, 458, 'bring a dish to share', { f: 'serifItalic', size: 15, color: colors.green, name: 'tag' }),
    g('when-where', [
      rect(PAD, 484, CW, 108, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'info-bg' }),
      icon('calendar', PAD + 16, 502, 17, colors.blue),
      txt(PAD + 44, 516, 'Sunday 16 MAR · 12:00 – 18:00', { f: 'medium', size: 14.5 }),
      icon('mapPin', PAD + 16, 534, 17, colors.blue),
      txt(PAD + 44, 548, 'Tempelhofer Feld, Berlin', { f: 'medium', size: 14.5 }),
      icon('users', PAD + 16, 566, 17, colors.blue),
      txt(PAD + 44, 580, '48 going', { f: 'medium', size: 14.5 }),
    ]),
    g('organizer-row', [
      rect(PAD, 604, CW, 76, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'organizer-bg' }),
      avatar(PAD + 14, 618, 44, Pt.P.karim.initial, Pt.P.karim.color, { verified: true }),
      txt(PAD + 70, 636, 'Karim & friends', { f: 'semibold', size: 15.5 }),
      txt(PAD + 70, 656, 'Organizer · 6 events hosted', { size: 12.5, color: colors.muted }),
      pillBadge(PAD + CW - 100, 620, 'Verified', colors.greenSoft, colors.green, { size: 11, iconName: 'shield' }).node,
    ]),
    txt(PAD, 712, 'ABOUT', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    txt(PAD, 742, 'Our monthly get-together for the Tunisian', { size: 14.5 }),
    txt(PAD, 764, 'community in Berlin. Couscous, homemade', { size: 14.5 }),
    txt(PAD, 786, 'pastries, mint tea, music and football on the', { size: 14.5 }),
    txt(PAD, 808, 'field. Newcomers especially welcome — the', { size: 14.5 }),
    txt(PAD, 830, 'easiest way to meet people and feel at home.', { size: 14.5 }),
    txt(PAD, 852, 'Bring a dish to share!', { size: 14.5 }),
  ]),
  line(0, H - 92, W, H - 92, { stroke: colors.line }),
  rect(0, H - 92, W, 92, { fill: colors.white, name: 'action-bar' }),
  circle(PAD + 24, H - 46, 24, { fill: colors.amberSoft, name: 'save-bg' }),
  icon('bookmark', PAD + 12, H - 58, 20, colors.amber),
  circle(PAD + 78, H - 46, 24, { fill: colors.amberSoft, name: 'share-bg' }),
  icon('share', PAD + 66, H - 58, 20, colors.amber),
  button(PAD + 118, H - 70, CW - 118, 'Participate — 48 going', { variant: 'dark', h: 48, size: 15 }),
]);

// ==================================================== 11 · EXPLORE =========

S['11-01-explore'] = () => screen('explore', [
  txt(PAD, 62, 'DISCOVER', { f: 'semibold', size: 12, color: colors.coral, ls: 1.6, name: 'overline' }),
  txt(PAD, 106, 'Explore', { f: 'serif', size: 40, name: 'page-title' }),
  K.circleButton(W - PAD - 44, 42, 'sliders'),
  rect(PAD, 148, CW, 56, { r: 28, fill: colors.white, stroke: colors.line, sw: 1.2, name: 'search-bg' }),
  icon('search', PAD + 18, 164, 20, colors.faint),
  txt(PAD + 48, 182, 'Search offers, cities, services…', { size: 15, color: colors.faint }),
  g('segmented', [
    rect(PAD, 222, CW, 52, { r: 26, fill: colors.sand, name: 'seg-bg' }),
    rect(PAD + 4, 226, 130, 44, { r: 22, fill: colors.navy, name: 'seg-all' }),
    txt(PAD + 69, 254, 'All', { f: 'semibold', size: 15, color: colors.white, anchor: 'middle' }),
    txt(PAD + 200, 254, 'Offers', { f: 'medium', size: 15, color: colors.muted, anchor: 'middle' }),
    txt(PAD + 320, 254, 'Requests', { f: 'medium', size: 15, color: colors.muted, anchor: 'middle' }),
  ]),
  chipRow(PAD, 292, ['All', 'Housing', 'Transport', 'Delivery'], 0),
  txt(PAD, 356, '12', { f: 'semibold', size: 15 }),
  txt(PAD + 20, 356, 'results near Paris', { size: 15, color: colors.muted }),
  icon('mapPin', W - PAD - 96, 344, 15, colors.blue),
  txt(W - PAD - 76, 356, 'Nearest', { f: 'semibold', size: 14.5, color: colors.blue }),
  g('result-1', [
    rect(PAD, 384, CW, 260, { r: 22, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-card', name: 'card-bg' }),
    `<clipPath id="ex-clip1"><rect x="${PAD}" y="384" width="${CW}" height="180" rx="22"/></clipPath>`,
    `<g clip-path="url(#ex-clip1)">`, K.motif('archDoor', PAD, 384, CW, 180, colors.tealSoft), `</g>`,
    pillBadge(PAD + 16, 400, 'OFFER', colors.tealSoft, colors.tealDeep, { size: 11 }).node,
    circle(PAD + CW - 40, 416, 20, { fill: colors.white, name: 'save-bg' }),
    icon('heart', PAD + CW - 50, 406, 18, colors.coral),
    txt(PAD + 16, 596, 'Bright room in a 2-bed colocation', { f: 'semibold', size: 16.5, name: 'result-title' }),
    txt(PAD + 16, 618, 'near Bastille', { f: 'semibold', size: 16.5 }),
    txt(PAD + 16, 642, 'Sarah M.', { size: 13.5, color: colors.muted }),
    icon('mapPin', PAD + 88, 630, 13, colors.faint), txt(PAD + 104, 642, 'Paris 11e — Bastille', { size: 13.5, color: colors.muted }),
  ]),
  navBar('explore'),
]);

// ============================================================ 12 · MESSAGES =

S['12-01-inbox'] = () => {
  const rows = [
    { p: Pt.P.sarah, meta: 'Housing · Offer · Bright room near Bastille', preview: 'Tuesday works. Chokran, see you then!', time: '14:32' },
    { p: Pt.P.yassine, meta: 'Transport · Traveler · Paris → Tunis · 18 M…', preview: "Perfect, bring it sealed and I'll weigh it…", time: 'Yesterday', unread: 2 },
    { p: Pt.P.karim, meta: 'Event · Community picnic — Tempelhof', preview: "Great, we'll add you to the list. Bring a dish if …", time: 'Mon' },
    { p: Pt.P.rim, meta: 'Advice · Offer · CV & interview coaching', preview: 'Send me your CV before the call so I c…', time: 'Sun', unread: 1 },
  ];
  const parts = [
    txt(PAD, 66, 'Messages', { f: 'serif', size: 36, name: 'page-title' }),
    rect(PAD, 92, CW, 52, { r: 26, fill: colors.white, stroke: colors.line, sw: 1.2, name: 'search-bg' }),
    icon('search', PAD + 18, 108, 18, colors.faint),
    txt(PAD + 44, 124, 'Search conversations…', { size: 14.5, color: colors.faint }),
  ];
  let y = 174;
  rows.forEach((r, i) => {
    parts.push(g(`row-${i}`, [
      avatar(PAD, y, 52, r.p.initial, r.p.color, { verified: r.p.verified }),
      txt(PAD + 64, y + 20, r.p.name, { f: 'semibold', size: 16 }),
      txt(W - PAD, y + 20, r.time, { size: 12.5, color: colors.muted, anchor: 'end' }),
      txt(PAD + 64, y + 42, r.meta, { f: 'medium', size: 13, color: colors.blue }),
      txt(PAD + 64, y + 64, r.preview, { size: 13.5, color: colors.muted, name: 'preview' }),
      r.unread ? circle(W - PAD - 10, y + 40, 12, { fill: colors.coral, name: 'unread-badge' }) : '',
      r.unread ? txt(W - PAD - 10, y + 44, String(r.unread), { f: 'semibold', size: 11, color: colors.white, anchor: 'middle' }) : '',
    ]));
    y += 100;
  });
  parts.push(navBar('messages'));
  return screen('inbox', parts);
};

S['12-02-chat'] = () => screen('chat', [
  g('chat-header', [
    K.backButton(PAD, 40),
    avatar(PAD + 56, 44, 40, 'S', colors.teal, { verified: true }),
    txt(PAD + 104, 62, 'Sarah M.', { f: 'semibold', size: 17 }),
    circle(PAD + 108, 78, 4, { fill: colors.green }),
    txt(PAD + 118, 82, 'Online now', { f: 'semibold', size: 12.5, color: colors.green }),
    circle(W - PAD - 24, 52, 24, { fill: colors.amberSoft, name: 'call-bg' }),
    icon('phone', W - PAD - 36, 40, 20, colors.ink),
  ]),
  g('context-card', [
    rect(PAD, 98, CW, 90, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'context-bg' }),
    `<clipPath id="chat-tile-clip"><rect x="${PAD + 12}" y="110" width="66" height="66" rx="14"/></clipPath>`,
    `<g clip-path="url(#chat-tile-clip)">`, K.motif('archDoor', PAD + 12, 110, 66, 66, colors.tealSoft), `</g>`,
    txt(PAD + 92, 132, 'Housing · Offer', { f: 'semibold', size: 13.5, color: colors.blue }),
    txt(PAD + 92, 154, 'Bright room near Bastille', { f: 'medium', size: 14.5 }),
    txt(PAD + 92, 174, '€480/mo · available 1 March', { size: 12.5, color: colors.muted }),
    icon('chevronRight', PAD + CW - 30, 128, 18, colors.faint),
  ]),
  g('bubble-them-1', [
    rect(PAD, 216, 274, 68, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'bubble' }),
    txt(PAD + 16, 244, 'Ahla Amine! Yes the room is still', { size: 15 }),
    txt(PAD + 16, 266, 'free — are you already in Paris?', { size: 15 }),
    txt(PAD + 16, 288, '11:02', { size: 11.5, color: colors.faint }),
  ]),
  g('bubble-me-1', [
    rect(W - PAD - 284, 316, 284, 68, { r: 18, fill: colors.navy, name: 'bubble' }),
    txt(W - PAD - 268, 344, 'I arrive on the 25th. Could I', { size: 15, color: colors.onDark }),
    txt(W - PAD - 268, 366, 'visit the week after?', { size: 15, color: colors.onDark }),
    txt(W - PAD - 20, 376, '11:20', { size: 11.5, color: colors.onDarkMuted, anchor: 'end' }),
  ]),
  g('bubble-them-2', [
    rect(PAD, 416, 300, 90, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'bubble' }),
    txt(PAD + 16, 444, 'Parfait. Tuesday 6pm? I’ll send', { size: 15 }),
    txt(PAD + 16, 466, 'the address — it’s 5 min from', { size: 15 }),
    txt(PAD + 16, 488, 'Bastille métro.', { size: 15 }),
    txt(PAD + 16, 508, '13:47', { size: 11.5, color: colors.faint }),
  ]),
  g('bubble-me-2', [
    rect(W - PAD - 284, 538, 284, 68, { r: 18, fill: colors.navy, name: 'bubble' }),
    txt(W - PAD - 268, 566, 'Tuesday works. Chokran, see', { size: 15, color: colors.onDark }),
    txt(W - PAD - 268, 588, 'you then!', { size: 15, color: colors.onDark }),
    txt(W - PAD - 20, 598, '14:32', { size: 11.5, color: colors.onDarkMuted, anchor: 'end' }),
  ]),
  icon('message', W / 2 - 92, H - 148, 16, colors.green),
  txt(W / 2 - 68, H - 132, 'Continue on WhatsApp', { f: 'semibold', size: 14, color: colors.green }),
  g('composer', [
    circle(PAD + 20, H - 66, 20, { fill: colors.sand, name: 'attach-bg' }),
    icon('edit', PAD + 10, H - 76, 18, colors.ink),
    rect(PAD + 52, H - 88, CW - 52 - 52, 44, { r: 22, fill: colors.white, stroke: colors.line, sw: 1.2, name: 'input-bg' }),
    txt(PAD + 68, H - 60, 'Message…', { size: 14.5, color: colors.faint }),
    circle(W - PAD - 20, H - 66, 20, { fill: colors.navy, name: 'send-bg' }),
    icon('send', W - PAD - 29, H - 75, 17, colors.white),
  ]),
  homeIndicator(),
]);

// ============================================================ 13 · PROFILE ==

S['13-01-profile'] = () => screen('profile', [
  g('header-card', [
    rect(PAD, 40, CW, 260, { r: 24, fill: colors.navy, name: 'header-bg' }),
    circle(PAD + 76, 108, 46, { fill: colors.teal, name: 'avatar-bg' }),
    txt(PAD + 76, 122, 'A', { f: 'serif', size: 38, color: colors.white, anchor: 'middle' }),
    circle(PAD + 108, 140, 14, { fill: colors.white }), circle(PAD + 108, 140, 11, { fill: colors.green }), icon('check', PAD + 102, 134, 12, colors.white, 3),
    txt(PAD + 150, 100, 'Amine Ben …', { f: 'serif', size: 26, color: colors.onDark, name: 'name' }),
    icon('mapPin', PAD + 150, 116, 13, colors.onDarkMuted),
    txt(PAD + 168, 128, 'Paris, France · from Sfax', { size: 13.5, color: colors.onDarkMuted }),
    pillBadge(PAD + 150, 140, 'Identity verified', colors.greenSoft, colors.green, { size: 12, iconName: 'shield' }).node,
    circle(W - PAD - 26, 78, 22, { fill: 'rgba(255,247,232,0.14)', name: 'edit-bg' }),
    icon('edit', W - PAD - 37, 67, 18, colors.onDark),
    txt(PAD + 16, 226, 'Offering shared housing & occasional Paris–Tunis', { size: 13.5, color: colors.onDarkMuted }),
    txt(PAD + 16, 248, 'parcel trips. Happy to help newcomers settle in.', { size: 13.5, color: colors.onDarkMuted }),
  ]),
  g('stats', [
    rect(PAD, 316, CW, 76, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-card', name: 'stats-bg' }),
    ...[['7', 'OFFERS'], ['3', 'REQUESTS'], ['★ 4.9', 'RATING']].map(([n, l], i) => g(`stat-${l}`, [
      txt(PAD + CW / 6 + (i * CW) / 3, 352, n, { f: 'serif', size: 24, anchor: 'middle' }),
      txt(PAD + CW / 6 + (i * CW) / 3, 372, l, { f: 'semibold', size: 11, color: colors.muted, ls: 0.6, anchor: 'middle' }),
    ])),
  ]),
  g('matching-row', [
    rect(PAD, 408, CW, 68, { r: 18, fill: colors.pinkSoft, name: 'matching-bg' }),
    circle(PAD + 34, 442, 18, { fill: colors.white }),
    icon('heart', PAD + 24, 432, 20, colors.pink),
    txt(PAD + 66, 434, 'Enable Matching', { f: 'semibold', size: 16 }),
    txt(PAD + 66, 454, 'Off by default — opt in anytime', { size: 12.5, color: colors.muted }),
    K.toggle(PAD + CW - 66, 428, false),
  ]),
  g('menu-1', [
    rect(PAD, 494, CW, 224, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'menu-bg' }),
    ...[['gift', 'My offers', '7'], ['search', 'My requests', '3'], ['bookmark', 'Saved listings', '2'], ['message', 'Messages', '']].map(([ic, label, count], i) => g(`menu-item-${i}`, [
      i > 0 ? line(PAD + 14, 494 + i * 56, PAD + CW - 14, 494 + i * 56, { stroke: colors.line }) : '',
      rect(PAD + 16, 494 + i * 56 + 12, 32, 32, { r: 10, fill: colors.blueSoft, name: 'menu-icon-bg' }),
      icon(ic, PAD + 24, 494 + i * 56 + 20, 16, colors.blue),
      txt(PAD + 62, 494 + i * 56 + 34, label, { f: 'semibold', size: 16 }),
      count ? txt(PAD + CW - 44, 494 + i * 56 + 34, count, { size: 15, color: colors.muted, anchor: 'end' }) : '',
      icon('chevronRight', PAD + CW - 26, 494 + i * 56 + 22, 16, colors.faint),
    ])),
  ]),
  g('menu-2', [
    rect(PAD, 734, CW, 112, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'menu-bg' }),
    rect(PAD + 16, 750, 32, 32, { r: 10, fill: colors.blueSoft }),
    icon('shield', PAD + 24, 758, 16, colors.blue),
    txt(PAD + 62, 772, 'Identity verification', { f: 'semibold', size: 16 }),
    txt(PAD + CW - 100, 772, 'Verified', { size: 14, color: colors.muted, anchor: 'end' }),
    icon('check', PAD + CW - 90, 762, 13, colors.green, 3),
    line(PAD + 14, 790, PAD + CW - 14, 790, { stroke: colors.line }),
    rect(PAD + 16, 806, 32, 32, { r: 10, fill: colors.blueSoft }),
    icon('eyeOff', PAD + 24, 814, 16, colors.blue),
    txt(PAD + 62, 828, 'Anonymous mode', { f: 'semibold', size: 16 }),
    K.toggle(PAD + CW - 66, 812, false),
  ]),
  navBar('profile'),
]);

S['13-02-settings'] = () => screen('settings', [
  K.headerBar({ title: 'Settings' }),
  txt(PAD, 130, 'LANGUAGE / LANGUE', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  rect(PAD, 142, (CW - 12) / 2, 60, { r: 30, fill: colors.navy, name: 'lang-en' }),
  txt(PAD + (CW - 12) / 4, 178, 'English', { f: 'semibold', size: 16, color: colors.white, anchor: 'middle' }),
  rect(PAD + (CW + 12) / 2, 142, (CW - 12) / 2, 60, { r: 30, fill: colors.white, stroke: colors.line, sw: 1.2, name: 'lang-fr' }),
  txt(PAD + (CW + 12) / 2 + (CW - 12) / 4, 178, 'Français', { f: 'medium', size: 16, anchor: 'middle' }),
  txt(PAD, 240, 'NOTIFICATIONS', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  rect(PAD, 252, CW, 178, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'notif-bg' }),
  ...[['New offers & requests near me', true], ['Messages', true], ['Event reminders', false]].map(([t, on], i) => g(`notif-${i}`, [
    i > 0 ? line(PAD + 14, 252 + i * 60, PAD + CW - 14, 252 + i * 60, { stroke: colors.line }) : '',
    txt(PAD + 18, 252 + i * 60 + 38, t, { f: 'semibold', size: 16 }),
    K.toggle(PAD + CW - 66, 252 + i * 60 + 20, on),
  ])),
  txt(PAD, 460, 'PRIVACY & LOCATION', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
  g('priv-1', [
    rect(PAD, 472, CW, 76, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'row-bg' }),
    txt(PAD + 18, 502, 'Show my city on posts', { f: 'semibold', size: 16 }),
    txt(PAD + 18, 524, 'Exact location is never shared', { size: 12.5, color: colors.muted }),
    K.toggle(PAD + CW - 66, 494, true),
  ]),
  g('priv-2', [
    rect(PAD, 558, CW, 168, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'menu-bg' }),
    ...[['mapPin', 'My area', 'Paris'], ['phone', 'Contact methods', 'Chat · WhatsApp'], ['lock', 'Security & sessions', '']].map(([ic, label, val], i) => g(`priv-item-${i}`, [
      i > 0 ? line(PAD + 14, 558 + i * 56, PAD + CW - 14, 558 + i * 56, { stroke: colors.line }) : '',
      rect(PAD + 16, 558 + i * 56 + 12, 32, 32, { r: 10, fill: colors.blueSoft }),
      icon(ic, PAD + 24, 558 + i * 56 + 20, 16, colors.blue),
      txt(PAD + 62, 558 + i * 56 + 34, label, { f: 'semibold', size: 16 }),
      val ? txt(PAD + CW - 30, 558 + i * 56 + 34, val, { size: 14, color: colors.muted, anchor: 'end' }) : '',
      icon('chevronRight', PAD + CW - 26, 558 + i * 56 + 22, 16, colors.faint),
    ])),
  ]),
  g('signout', [
    rect(PAD, 748, CW, 64, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, name: 'signout-bg' }),
    icon('arrowLeft', PAD + 24, 768, 18, colors.coralDeep),
    txt(PAD + 60, 782, 'Sign out', { f: 'semibold', size: 16, color: colors.coralDeep }),
    icon('chevronRight', PAD + CW - 26, 768, 16, colors.faint),
  ]),
]);

S['13-03-my-posts'] = () => screen('my-posts', [
  K.headerBar({ title: 'My offers & my requests' }),
  chipRow(PAD, 104, ['All', 'Active', 'Paused', 'Completed'], 0),
  g('post-card', [
    rect(PAD, 168, CW, 168, { r: 20, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-card', name: 'card-bg' }),
    pillBadge(PAD + 16, 186, 'OFFER', colors.tealSoft, colors.tealDeep, { size: 11 }).node,
    pillBadge(PAD + 82, 186, 'Active', colors.greenSoft, colors.green, { size: 11 }).node,
    txt(W - PAD - 16, 200, '1d ago', { size: 13, color: colors.muted, anchor: 'end' }),
    txt(PAD + 16, 236, 'Part-time barista shift — Tunisian café in', { f: 'semibold', size: 17 }),
    txt(PAD + 16, 260, 'the Marais', { f: 'semibold', size: 17 }),
    txt(PAD + 16, 284, 'Paris 4e — Le Marais', { size: 13.5, color: colors.muted }),
    ...[['edit', 'Edit', colors.blue], ['edit', 'Pause', colors.muted], ['trash', 'Delete', colors.coralDeep]].map(([ic, label, fg], i) => {
      const w0 = K.tw(label, 14, 'semibold') + 46;
      const xs = [PAD + 16, PAD + 16 + (K.tw('Edit', 14, 'semibold') + 46) + 10];
      const x = i === 0 ? PAD + 16 : i === 1 ? PAD + 16 + (K.tw('Edit', 14, 'semibold') + 46) + 10 : PAD + 16 + (K.tw('Edit', 14, 'semibold') + 46) + 10 + (K.tw('Pause', 14, 'semibold') + 46) + 10;
      return g(`action-${label}`, [
        rect(x, 310, w0, 38, { r: 19, fill: colors.sand, name: 'action-bg' }),
        icon(ic === 'edit' && label === 'Pause' ? 'clock' : ic, x + 12, 320, 15, fg),
        txt(x + 32, 334, label, { f: 'semibold', size: 13.5, color: fg }),
      ]);
    }),
  ]),
]);

S['13-04-saved'] = () => {
  const parts = [K.headerBar({ title: 'Saved' })];
  parts.push(chipRow(PAD, 104, ['All', 'Listings', 'Events', 'Products', 'Moments'], 0));
  parts.push(g('saved-1', [
    rect(PAD, 158, CW, 250, { r: 22, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-card', name: 'card-bg' }),
    `<clipPath id="sv-clip1"><rect x="${PAD}" y="158" width="${CW}" height="180" rx="22"/></clipPath>`,
    `<g clip-path="url(#sv-clip1)">`, K.motif('archDoor', PAD, 158, CW, 180, colors.tealSoft), `</g>`,
    pillBadge(PAD + 16, 174, 'OFFER', colors.tealSoft, colors.tealDeep, { size: 11 }).node,
    circle(PAD + CW - 34, 190, 18, { fill: colors.white }),
    icon('heart', PAD + CW - 44, 180, 16, colors.coral),
    txt(PAD + 16, 366, 'Bright room in a 2-bed colocation near', { f: 'semibold', size: 16.5 }),
    txt(PAD + 16, 388, 'Bastille', { f: 'semibold', size: 16.5 }),
  ]));
  const c = Pt.eventCard(PAD, 434, { id: 'saved-e1', title: 'Tunisian community picnic — Tempelhof', day: '16', month: 'MAR', time: '12:00 – 18:00', city: 'Berlin', org: Pt.P.karim, going: 48, motif: 'bunting', tint: colors.coralSoft });
  parts.push(c.node);
  return screen('saved', parts);
};

// ============================================================ 08 · TRAVELERS

S['08-01-travelers'] = () => {
  function tripRow(y, kind, kindColor, priceLabel, from, to, person, date, note) {
    return g(`trip-${K.idSafe(from + to)}`, [
      rect(PAD, y, CW, 172, { r: 20, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-card', name: 'card-bg' }),
      pillBadge(PAD + 16, y + 16, kind, kindColor.bg, kindColor.fg, { size: 11.5 }).node,
      priceLabel ? pillBadge(PAD + 16 + K.tw(kind, 11.5, 'semibold') + 30, y + 16, priceLabel, colors.amberSoft, '#8F6400', { size: 11.5 }).node : '',
      txt(PAD + 16, y + 66, from, { f: 'serif', size: 21, name: 'from' }),
      circle(PAD + 16 + K.tw(from, 21, 'serif') + 16, y + 60, 5, { fill: colors.teal }),
      icon('plane', PAD + CW / 2 - 8, y + 50, 16, colors.coral),
      circle(PAD + CW - 16 - K.tw(to, 21, 'serif') - 16, y + 60, 5, { fill: colors.coral }),
      txt(PAD + CW - 16, y + 66, to, { f: 'serif', size: 21, anchor: 'end' }),
      line(PAD + 16 + K.tw(from, 21, 'serif') + 26, y + 60, PAD + CW / 2 - 20, y + 60, { stroke: colors.lineStrong, sw: 1.6, dash: '2 5' }),
      line(PAD + CW / 2 + 20, y + 60, PAD + CW - 26 - K.tw(to, 21, 'serif'), y + 60, { stroke: colors.lineStrong, sw: 1.6, dash: '2 5' }),
      avatar(PAD + 16, y + 90, 26, person.initial, person.color, { verified: true }),
      txt(PAD + 50, y + 108, person.name, { size: 14.5 }),
      icon('calendar', PAD + CW - 130, y + 96, 14, colors.faint),
      txt(PAD + CW - 108, y + 108, date, { size: 13, color: colors.muted }),
      icon('gift', PAD + 16, y + 132, 14, colors.faint),
      txt(PAD + 36, y + 144, note, { size: 13, color: colors.muted }),
    ]);
  }
  return screen('travelers', [
    K.backButton(),
    txt(PAD, 130, 'PARCELS & RIDES, COMMUNITY-POWERED', { f: 'semibold', size: 11.5, color: colors.teal, ls: 0.6, name: 'overline' }),
    txt(PAD, 176, 'Travelers', { f: 'serif', size: 40, name: 'page-title' }),
    button(PAD, 204, (CW - 12) / 2, 'I need transport', { variant: 'dark', iconName: 'search', size: 15, h: 56 }),
    button(PAD + (CW + 12) / 2, 204, (CW - 12) / 2, 'I offer transport', { variant: 'primary', iconName: 'plane', size: 15, h: 56 }),
    g('segmented', [
      rect(PAD, 276, CW, 52, { r: 26, fill: colors.sand, name: 'seg-bg' }),
      rect(PAD + 4, 280, 130, 44, { r: 22, fill: colors.navy, name: 'seg-all' }),
      txt(PAD + 69, 308, 'All', { f: 'semibold', size: 15, color: colors.white, anchor: 'middle' }),
      txt(PAD + 200, 308, 'Travelers', { f: 'medium', size: 15, color: colors.muted, anchor: 'middle' }),
      txt(PAD + 320, 308, 'Requests', { f: 'medium', size: 15, color: colors.muted, anchor: 'middle' }),
    ]),
    chipRow(PAD, 346, ['All routes', 'To Tunis', 'From Tunis', 'This month'], 0),
    tripRow(402, 'I OFFER TRANSPORT', { bg: colors.tealSoft, fg: colors.tealDeep }, 'Free', 'Paris', 'Tunis', Pt.P.yassine, 'Tue 18 March', 'up to 5 kg · Documents, Medicine, Small gifts'),
    tripRow(590, 'I OFFER TRANSPORT', { bg: colors.tealSoft, fg: colors.tealDeep }, '€5 / kg', 'Lyon', 'Tunis', Pt.P.leilaT, 'Fri 21 March', 'up to 8 kg · Documents, Clothes, Food (sealed)'),
    tripRow(778, 'I NEED TRANSPORT', { bg: colors.blueSoft, fg: colors.blue }, 'Offering €25', 'Milan', 'Sousse', Pt.P.nour, 'Before 30 March', '2 kg needed · Medicine for my grandmother'),
    navBar('explore'),
  ]);
};

// ==================================================== 09 · FUNDRAISERS =====

S['09-01-fundraisers'] = () => {
  function fCard(y, official, title, org, raised, goal, donors, left) {
    const pct = raised / goal;
    return g(`fund-${K.idSafe(title).slice(0, 20)}`, [
      rect(PAD, y, CW, 220, { r: 20, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-card', name: 'card-bg' }),
      pillBadge(PAD + 16, y + 16, official ? 'Official fundraiser' : 'Community', official ? colors.navy : colors.sand, official ? colors.white : colors.ink, { size: 12, iconName: official ? 'checkCircle' : undefined }).node,
      pillBadge(PAD + 16 + (official ? 172 : 116), y + 16, 'Verified', colors.greenSoft, colors.green, { size: 12, iconName: 'shield' }).node,
      txt(PAD + 16, y + 68, title.split('\n')[0], { f: 'semibold', size: 19 }),
      title.split('\n')[1] ? txt(PAD + 16, y + 96, title.split('\n')[1], { f: 'semibold', size: 19 }) : '',
      txt(PAD + 16, y + (title.split('\n')[1] ? 124 : 96), org, { size: 14, color: colors.muted }),
      rect(PAD + 16, y + (title.split('\n')[1] ? 148 : 120), CW - 32, 10, { r: 5, fill: colors.sand, name: 'progress-track' }),
      rect(PAD + 16, y + (title.split('\n')[1] ? 148 : 120), (CW - 32) * pct, 10, { r: 5, fill: colors.coral, name: 'progress-fill' }),
      txt(PAD + 16, y + (title.split('\n')[1] ? 184 : 156), `€${raised.toLocaleString()}`, { f: 'serif', size: 22, color: colors.coralDeep }),
      txt(PAD + 16 + K.tw(`€${raised.toLocaleString()}`, 22, 'serif') + 8, y + (title.split('\n')[1] ? 184 : 156), `of €${goal.toLocaleString()}`, { size: 14.5, color: colors.muted }),
      txt(PAD + CW - 16, y + (title.split('\n')[1] ? 155 : 127), `${donors} · ${left}d left`, { size: 13.5, color: colors.faint, anchor: 'end' }),
    ]);
  }
  return screen('fundraisers', [
    K.backButton(),
    txt(PAD, 130, 'SOLIDARITY', { f: 'semibold', size: 12, color: colors.coral, ls: 1.6, name: 'overline' }),
    txt(PAD, 176, 'Fundraisers', { f: 'serif', size: 40, name: 'page-title' }),
    txt(PAD, 204, 'Verified causes from the community and from', { size: 15, color: colors.muted }),
    txt(PAD, 226, 'Tounsya. Contributions happen on trusted', { size: 15, color: colors.muted }),
    txt(PAD, 248, 'external platforms.', { size: 15, color: colors.muted }),
    chipRow(PAD, 280, ['All', 'Official', 'Community'], 0),
    fCard(336, true, 'Support a Tunisian family affected by\nflooding', 'Tounsya Solidarity · Nabeul, Tunisia', 8420, 12000, 214, 12),
    fCard(566, true, 'Medical treatment for little Yosr', 'Tounsya Solidarity · Tunis → Lyon', 15200, 20000, 402, 8),
    fCard(768, false, 'Books for a village school library in Kef', 'Rim S. · Kef, Tunisia', 1240, 3000, 58, 21),
    navBar('explore'),
  ]);
};

// ===================================================== 10 · MATCHING =======

S['10-01-matching-optin'] = () => screen('matching-optin', [
  K.backButton(),
  g('flower-card', [
    rect(PAD, 390, CW, 400, { r: 28, fill: 'url(#grad-coral)', name: 'card-bg' }),
    ...[0, 1, 2, 3, 4, 5].map((i) => {
      const a = (i / 6) * Math.PI * 2;
      const px = W / 2 + Math.cos(a) * 74, py = 590 + Math.sin(a) * 74;
      return K.el('ellipse', { id: `petal-${i}`, cx: px, cy: py, rx: 38, ry: 58, transform: `rotate(${(a * 180) / Math.PI + 90} ${px} ${py})`, fill: colors.white });
    }),
    circle(W / 2, 590, 26, { fill: colors.amber }),
  ]),
  txt(W / 2, 828, 'OPT-IN · DISABLED UNTIL YOU ENABLE IT', { f: 'semibold', size: 12, color: colors.pink, ls: 0.4, anchor: 'middle', name: 'overline' }),
  txt(W / 2, 866, 'Rencontre', { f: 'serif', size: 36, anchor: 'middle', name: 'title' }),
  txt(W / 2, 900, 'Meet Tunisians near you. This space is', { size: 15.5, color: colors.muted, anchor: 'middle' }),
  txt(W / 2, 922, 'separate from the rest of the app, and it', { size: 15.5, color: colors.muted, anchor: 'middle' }),
  txt(W / 2, 944, 'stays off until you enable it.', { size: 15.5, color: colors.muted, anchor: 'middle' }),
]);

module.exports = S;
