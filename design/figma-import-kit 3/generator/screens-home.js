/** 05 — Home & Community screens */
const K = require('./kit');
const Pt = require('./parts');
const { colors, W, H, PAD, g, txt, rect, circle, line, icon, button, screen, navBar, chipRow, sectionHeader, avatar, homeIndicator } = K;
const { CW, P, POST_TYPES } = Pt;

const S = {};

const posts = {
  leila: { type: 'moment', person: P.leila, location: 'Lyon, France', time: '2h', text: 'Brought back real Tunisian olive oil this weekend. It feels like a little piece of home.', media: 'jasmine', mediaTint: colors.tealSoft, likes: 34, comments: 2, liked: true },
  mehdi: { type: 'question', person: P.mehdi, location: 'Paris, France', time: '4h', text: 'Does anyone know a trusted lawyer who can help with a French work permit renewal?', likes: 12, comments: 2, best: true },
  amira: { type: 'info', person: P.amira, location: 'Milan, Italy', time: '6h', text: 'The Tunisian consulate will provide a mobile administrative service in Milan this Saturday.', likes: 58, comments: 1 },
  yassine: { type: 'recommendation', person: P.yassine, location: 'Berlin, Germany', time: '1d', text: 'I recommend this Tunisian bakery near Neukölln. Their mlawi tastes just like home.', media: 'sunsea', mediaTint: colors.amberSoft, likes: 41, comments: 3 },
};

// 01 · Home -----------------------------------------------------------------
S['01-home'] = () => {
  const parts = [];
  // header
  parts.push(g('home-header', [
    txt(PAD, 74, 'Ahla, Amina 👋', { f: 'serif', size: 24, name: 'greeting' }),
    icon('mapPin', PAD, 86, 13, colors.coral),
    txt(PAD + 18, 97, 'Paris, France · detected', { f: 'medium', size: 12.5, color: colors.muted, name: 'location' }),
    K.circleButton(W - PAD - 44, 52, 'bell'),
    circle(W - PAD - 10, 58, 4, { fill: colors.coral, name: 'notif-dot' }),
  ]));
  // AI assistant field
  parts.push(g('ai-assistant', [
    rect(PAD, 116, CW, 54, { r: 27, fill: colors.white, stroke: colors.line, sw: 1.2, shadow: 'shadow-card', name: 'ai-bg' }),
    icon('sparkle', PAD + 16, 132, 20, colors.coral),
    txt(PAD + 46, 149, 'Ask Tounsya AI — “find me a room in Paris”', { size: 13.5, color: colors.faint, name: 'ai-placeholder' }),
  ]));
  // OFFER / REQUEST
  parts.push(Pt.offerRequestTiles(190));
  // module shortcuts
  const mods = [['gift', 'Fundraisers', colors.coralSoft, colors.coralDeep], ['calendar', 'Events', colors.amberSoft, '#8F6400'], ['plane', 'Travelers', colors.blueSoft, colors.blue], ['heart', 'Matching', colors.pinkSoft, colors.pink]];
  parts.push(g('module-shortcuts', mods.map(([ic, label, bg, fg], i) => {
    const x = PAD + i * ((CW - 3 * 10) / 4 + 10);
    const bw = (CW - 3 * 10) / 4;
    return g(`module-${K.idSafe(label)}`, [
      rect(x, 318, bw, 64, { r: 16, fill: bg, name: 'module-bg' }),
      icon(ic, x + bw / 2 - 10, 330, 20, fg),
      txt(x + bw / 2, 372, label, { f: 'medium', size: 10.5, color: fg, anchor: 'middle' }),
    ]);
  })));
  // community section (before Recommended)
  parts.push(sectionHeader(PAD, 406, 'Community'));
  parts.push(chipRow(PAD, 436, ['All', 'Questions', 'Information', 'Moments'], 0, { size: 12.5, h: 32 }));
  const pc = Pt.communityPostCard(PAD, 482, CW, {
    type: 'info', person: P.amira, location: 'Milan, Italy', time: '6h',
    text: 'The consulate runs a mobile service in Milan this Saturday.', likes: 58, comments: 1,
  });
  parts.push(pc.node);
  // recommended
  const ry = 482 + pc.h + 18;
  parts.push(sectionHeader(PAD, ry, 'Recommended near you'));
  parts.push(Pt.listingRow(PAD, ry + 30, CW, { title: 'Bright room near Bastille', label: 'Housing · Offer', sub: '€480/mo · available 1 March', price: '€480', motif: 'arch', tint: colors.tealSoft }).node);
  parts.push(navBar('home'));
  return screen('home', parts);
};

// 02 · Create sheet -----------------------------------------------------------
S['02-create-sheet'] = () => {
  const sheetY = 330;
  const rows = [
    ['gift', 'Create an OFFER', 'Propose a service or opportunity', colors.tealSoft, colors.tealDeep],
    ['search', 'Create a REQUEST', 'Ask the community for help', colors.blueSoft, colors.blue],
    ['message', 'Community post', 'Moment, question, info or recommendation', colors.coralSoft, colors.coralDeep],
    ['calendar', 'Create an event', 'Bring Tunisians together near you', colors.amberSoft, '#8F6400'],
  ];
  return screen('create-sheet', [
    // dimmed home behind
    rect(0, 0, W, H, { fill: colors.cream, name: 'page-bg' }),
    rect(0, 0, W, H, { fill: 'rgba(16,26,38,0.5)', name: 'scrim' }),
    g('bottom-sheet', [
      rect(0, sheetY, W, H - sheetY, { r: 28, fill: colors.cream, name: 'sheet-bg' }),
      rect((W - 44) / 2, sheetY + 10, 44, 5, { r: 2.5, fill: colors.lineStrong, name: 'sheet-handle' }),
      txt(PAD, sheetY + 52, 'What would you like to create?', { f: 'serif', size: 21, name: 'sheet-title' }),
      ...rows.map(([ic, title, sub, bg, fg], i) => {
        const y = sheetY + 80 + i * 82;
        return g(`option-${K.idSafe(title)}`, [
          rect(PAD, y, CW, 70, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-card', name: 'option-bg' }),
          rect(PAD + 14, y + 13, 44, 44, { r: 14, fill: bg, name: 'option-icon-bg' }),
          icon(ic, PAD + 25, y + 24, 22, fg),
          txt(PAD + 72, y + 30, title, { f: 'semibold', size: 15.5, name: 'option-title' }),
          txt(PAD + 72, y + 50, sub, { size: 12.5, color: colors.muted, name: 'option-sub' }),
          icon('chevronRight', PAD + CW - 34, y + 25, 20, colors.faint),
        ]);
      }),
      homeIndicator(),
    ]),
  ]);
};

// 03 · Community feed ---------------------------------------------------------
S['03-community-feed'] = () => {
  const parts = [
    K.backButton(),
    K.circleButton(W - PAD - 44, 52, 'plus', { fill: colors.coral }),
    txt(PAD, 130, 'TOGETHER', { f: 'semibold', size: 11, color: colors.coral, ls: 1.6, name: 'overline' }),
    txt(PAD, 168, 'Community', { f: 'serif', size: 36, name: 'page-title' }),
    chipRow(PAD, 190, ['All', 'Questions', 'Information', 'Moments'], 0),
  ];
  let y = 246;
  for (const p of [posts.leila, posts.amira]) {
    const c = Pt.communityPostCard(PAD, y, CW, p);
    parts.push(c.node); y += c.h + 14;
  }
  parts.push(navBar('home'));
  return screen('community-feed', parts);
};

// 04 · Post type selector ------------------------------------------------------
S['04-post-type'] = () => {
  const order = ['moment', 'question', 'info', 'recommendation', 'general'];
  return screen('post-type', [
    K.headerBar({ title: 'Community post' }),
    txt(PAD, 140, 'What would you like to share?', { f: 'serif', size: 24, name: 'title' }),
    txt(PAD, 168, 'Community posts are separate from offers and requests.', { size: 13, color: colors.muted }),
    ...order.map((t, i) => {
      const m = POST_TYPES[t];
      const y = 196 + i * 88;
      const sel = t === 'question';
      return g(`type-${t}`, [
        rect(PAD, y, CW, 76, { r: 18, fill: sel ? '#FDFBF3' : colors.white, stroke: sel ? colors.teal : colors.line, sw: sel ? 1.6 : 1.2, name: 'type-bg' }),
        rect(PAD + 14, y + 16, 44, 44, { r: 15, fill: m.bg, name: 'type-icon-bg' }),
        icon(m.icon, PAD + 25, y + 27, 22, m.fg),
        txt(PAD + 72, y + 33, m.label, { f: 'semibold', size: 15.5, name: 'type-title' }),
        txt(PAD + 72, y + 53, m.hint, { size: 12.5, color: colors.muted, name: 'type-hint' }),
        circle(PAD + CW - 28, y + 38, 12, sel ? { fill: colors.teal } : { stroke: colors.lineStrong, sw: 1.6 }),
        sel ? icon('check', PAD + CW - 34.5, y + 31.5, 13, colors.white, 3) : '',
      ]);
    }),
    button(PAD, 660, CW, 'Continue', { variant: 'primary' }),
    homeIndicator(),
  ]);
};

// 05 · Composer ----------------------------------------------------------------
S['05-composer'] = () => {
  const m = POST_TYPES.question;
  return screen('composer', [
    K.headerBar({ title: 'Community post' }),
    // author row + type badge
    g('author-row', [
      avatar(PAD, 116, 42, 'A', colors.navy),
      txt(PAD + 52, 132, 'Amina', { f: 'semibold', size: 15 }),
      txt(PAD + 52, 150, 'visible to the community', { size: 12, color: colors.muted }),
      Pt.postTypeBadge(W - PAD - 116, 118, 'question').node,
      txt(W - PAD - 60, 156, 'Change', { f: 'medium', size: 12, color: colors.blue }),
    ]),
    // text area
    g('post-textarea', [
      rect(PAD, 184, CW, 130, { r: 14, fill: colors.field, stroke: colors.line, sw: 1.3, name: 'textarea-bg' }),
      txt(PAD + 16, 212, m.placeholder || 'What would you like to ask the community?', { size: 15, color: colors.faint, name: 'textarea-placeholder' }),
      txt(W - PAD - 8, 334, '0/500', { size: 12, color: colors.muted, anchor: 'end', name: 'char-counter' }),
    ]),
    // media buttons
    txt(PAD, 372, 'PHOTO OR GIF · OPTIONAL', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    g('media-row', ['image|Add Photo', 'sparkle|Add GIF', 'camera|Camera', 'grid|Gallery'].map((s, i) => {
      const [ic, label] = s.split('|');
      const bw = K.tw(label, 12.5, 'medium') + 46;
      // wraps onto two rows so nothing overflows at 390px
      const pos = [[PAD, 388], [PAD + 128, 388], [PAD + 232, 388], [PAD, 438]][i];
      const [x, y] = pos;
      return g(`media-${K.idSafe(label)}`, [
        rect(x, y, bw, 42, { r: 21, fill: colors.white, stroke: colors.line, sw: 1.2, name: 'media-btn' }),
        icon(ic, x + 13, y + 12, 17, colors.blue),
        txt(x + 36, y + 26, label, { f: 'medium', size: 12.5, name: 'media-label' }),
      ]);
    })),
    // location + anonymous
    g('location-chip', [
      rect(PAD, 502, 168, 44, { r: 22, fill: colors.blueSoft, stroke: colors.blue, sw: 1.2, name: 'loc-bg' }),
      icon('mapPin', PAD + 14, 516, 15, colors.blue),
      txt(PAD + 36, 530, 'Paris, France', { f: 'medium', size: 13, color: colors.blue }),
      icon('x', PAD + 142, 517, 13, colors.blue),
    ]),
    g('anonymous-row', [
      icon('eyeOff', PAD, 572, 18, colors.muted),
      txt(PAD + 28, 586, 'Post anonymously', { f: 'medium', size: 14 }),
      txt(PAD + 28, 606, 'Requires an alternate contact · no verified badge', { size: 11.5, color: colors.faint }),
      K.toggle(W - PAD - 52, 568, false),
    ]),
    button(PAD, 646, CW, 'Publish', { variant: 'primary' }),
    button(PAD, 706, CW, 'Cancel', { variant: 'ghost' }),
    homeIndicator(),
  ]);
};

// 06 · Post detail — question + best answer ------------------------------------
S['06-post-detail'] = () => {
  const parts = [K.headerBar({ title: 'Question' })];
  const pc = Pt.communityPostCard(PAD, 108, CW, posts.mehdi);
  parts.push(pc.node);
  let y = 108 + pc.h + 16;
  parts.push(txt(PAD, y, '2 ANSWERS', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2, name: 'answers-header' }));
  y += 14;
  const c1 = Pt.commentRow(PAD, y, CW, { person: P.sarah, time: '3h', text: 'Maître Ben Romdhane near République helped me twice with permit renewals — serious and fair prices.', likes: 9, best: true });
  parts.push(c1.node); y += c1.h + 6;
  const c1r = Pt.commentRow(PAD, y, CW, { person: P.mehdi, time: '2h', text: 'Thank you Sarah, I will call them tomorrow!', likes: 2, indent: true });
  parts.push(c1r.node); y += c1r.h + 6;
  const c2 = Pt.commentRow(PAD, y, CW, { person: P.rim, time: '1h', text: 'The prefecture also runs free legal help desks on Thursdays.', likes: 4, markBest: true });
  parts.push(c2.node);
  parts.push(Pt.composerBar(H - 92, 'Write an answer…'));
  parts.push(homeIndicator());
  return screen('post-detail', parts);
};

// 07 · Comments bottom sheet ---------------------------------------------------
S['07-comments-sheet'] = () => {
  const sheetY = 180;
  const parts = [
    rect(0, 0, W, H, { fill: colors.cream, name: 'page-bg' }),
    rect(0, 0, W, H, { fill: 'rgba(16,26,38,0.5)', name: 'scrim' }),
    g('comments-sheet', [
      rect(0, sheetY, W, H - sheetY, { r: 28, fill: colors.cream, name: 'sheet-bg' }),
      rect((W - 44) / 2, sheetY + 10, 44, 5, { r: 2.5, fill: colors.lineStrong, name: 'sheet-handle' }),
      // compact post preview
      g('post-preview', [
        avatar(PAD, sheetY + 32, 34, P.leila.initial, P.leila.color),
        txt(PAD + 44, sheetY + 46, 'Leïla B. · Moment', { f: 'semibold', size: 13.5 }),
        txt(PAD + 44, sheetY + 64, 'Brought back real Tunisian olive oil this weekend…', { size: 12.5, color: colors.muted }),
        txt(W - PAD, sheetY + 46, 'Open full post →', { f: 'medium', size: 12, color: colors.blue, anchor: 'end' }),
        line(PAD, sheetY + 82, W - PAD, sheetY + 82),
      ]),
    ]),
  ];
  let y = sheetY + 100;
  const c1 = Pt.commentRow(PAD, y, CW, { person: P.nour, time: '1h', text: 'Nothing beats the real thing! Which region is it from?', likes: 3 });
  parts.push(c1.node); y += c1.h + 6;
  const c2 = Pt.commentRow(PAD, y, CW, { person: P.leila, time: '40m', text: 'Sfax of course — my uncle presses it himself.', likes: 5, indent: true });
  parts.push(c2.node);
  parts.push(Pt.composerBar(H - 92, 'Write a comment…'));
  parts.push(homeIndicator());
  return screen('comments-sheet', parts, { chrome: false });
};

module.exports = S;
