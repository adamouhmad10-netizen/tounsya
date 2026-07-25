/** Composite Tounsya components shared across screens. */
const K = require('./kit');
const { colors, W, PAD, g, txt, rect, circle, line, icon, avatar, pillBadge, wrap, tw, motif } = K;

const CW = W - PAD * 2; // content width 350

// post types ----------------------------------------------------------------

const POST_TYPES = {
  moment: { label: 'Moment', icon: 'camera', bg: colors.tealSoft, fg: colors.tealDeep, hint: 'A photo or short update from your day' },
  question: { label: 'Question', icon: 'helpCircle', bg: colors.blueSoft, fg: colors.blue, hint: 'Ask the community for advice' },
  info: { label: 'Information', icon: 'info', bg: colors.amberSoft, fg: '#8F6400', hint: 'Share useful news or guidance' },
  recommendation: { label: 'Recommendation', icon: 'star', bg: colors.pinkSoft, fg: colors.pink, hint: 'Recommend a place, service or pro' },
  general: { label: 'General post', icon: 'edit', bg: colors.sand, fg: colors.ink, hint: 'Anything else you want to share' },
};

function postTypeBadge(x, y, type) {
  const m = POST_TYPES[type];
  return pillBadge(x, y, m.label, m.bg, m.fg, { iconName: m.icon });
}

// header row: avatar + name + meta + more ------------------------------------

function personHeader(x, y, w, p, meta) {
  return g(`person-${K.idSafe(p.name)}`, [
    avatar(x, y, 40, p.initial, p.color, { verified: p.verified }),
    txt(x + 50, y + 15, p.name, { f: 'semibold', size: 14.5, name: 'person-name' }),
    txt(x + 50, y + 33, meta, { size: 12.5, color: colors.muted, name: 'person-meta' }),
    icon('more', x + w - 24, y + 8, 20, colors.faint),
  ]);
}

// community post card --------------------------------------------------------

/** returns { node, h } */
function communityPostCard(x, y, w, post) {
  const inner = w - 32;
  const parts = [];
  let cy = y + 16;
  parts.push(personHeader(x + 16, cy, inner, post.person, `${post.location} · ${post.time}`));
  cy += 50;
  const b = postTypeBadge(x + 16, cy, post.type);
  parts.push(b.node);
  cy += 32;
  const lines = wrap(post.text, 14.5, 'regular', inner);
  lines.forEach((l, i) => parts.push(txt(x + 16, cy + 12 + i * 21, l, { size: 14.5, name: 'post-text' })));
  cy += lines.length * 21 + 8;
  if (post.media) {
    parts.push(g('post-media', [
      rect(x + 16, cy, inner, 120, { r: 14, fill: post.mediaTint || colors.tealSoft, name: 'media-clip' }),
      motif(post.media, x + 16, cy, inner, 120, post.mediaTint || colors.tealSoft),
    ]));
    cy += 132;
  }
  // actions
  parts.push(g('post-actions', [
    icon('heart', x + 16, cy + 4, 18, post.liked ? colors.coral : colors.muted),
    txt(x + 40, cy + 18, String(post.likes), { f: 'medium', size: 13, color: colors.muted, name: 'like-count' }),
    icon('message', x + 74, cy + 4, 18, colors.muted),
    txt(x + 98, cy + 18, `${post.comments} ${post.type === 'question' ? (post.comments === 1 ? 'answer' : 'answers') : (post.comments === 1 ? 'comment' : 'comments')}`, { f: 'medium', size: 13, color: colors.muted, name: 'comment-count' }),
    icon('share', x + inner - 12, cy + 4, 18, colors.muted),
  ]));
  cy += 30;
  if (post.best) {
    const bb = pillBadge(x + 16, cy, 'Best Answer', colors.greenSoft, colors.green, { iconName: 'check' });
    parts.push(bb.node);
    cy += 30;
  }
  const h = cy - y + 10;
  return {
    node: g(`post-card-${post.person.name.split(' ')[0]}`, [
      rect(x, y, w, h, { r: 20, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-card', name: 'card-bg' }),
      ...parts,
    ]),
    h,
  };
}

// event card (timeline) ------------------------------------------------------

/** returns { node, h } */
function eventCard(x, y, event) {
  const dateW = 56, gap = 12;
  const cardX = x + dateW + gap;
  const cardW = W - PAD - cardX; // fills remaining width, never exceeds viewport
  const inner = cardW - 32;
  const titleLines = wrap(event.title, 20, 'semibold', inner).slice(0, 2);
  const mediaH = 96;
  let cy = y + mediaH + 16;
  const parts = [];
  // media band
  parts.push(motif(event.motif, cardX, y, cardW, mediaH, event.tint));
  // title (wraps to max two lines, never clipped horizontally)
  titleLines.forEach((l, i) => parts.push(txt(cardX + 16, cy + 16 + i * 26, l, { f: 'semibold', size: 20, name: 'event-title' })));
  cy += titleLines.length * 26 + 6;
  // meta
  parts.push(g('event-meta', [
    icon('clock', cardX + 16, cy + 6, 14, colors.faint),
    txt(cardX + 36, cy + 17, event.time, { size: 14, color: colors.muted, name: 'event-time' }),
    icon('mapPin', cardX + 36 + tw(event.time, 14) + 14, cy + 6, 14, colors.faint),
    txt(cardX + 36 + tw(event.time, 14) + 34, cy + 17, event.city, { size: 14, color: colors.muted, name: 'event-city' }),
  ]));
  cy += 30;
  // organizer + attendees
  parts.push(g('event-organizer', [
    avatar(cardX + 16, cy, 26, event.org.initial, event.org.color),
    txt(cardX + 50, cy + 17, event.org.name, { size: 14, color: colors.muted, name: 'organizer-name' }),
    icon('users', cardX + inner - 60, cy + 4, 14, colors.faint),
    txt(cardX + inner - 40, cy + 17, `${event.going} going`, { size: 14, color: colors.muted, name: 'going-count' }),
  ]));
  cy += 38;
  // full-width participate button on its own row
  parts.push(K.button(cardX + 16, cy, inner, event.joined ? 'Going — tap to cancel' : 'Participate', {
    variant: event.joined ? 'success' : 'primary', h: 46, size: 14, iconName: event.joined ? 'check' : undefined,
  }));
  cy += 60;
  const cardH = cy - y;
  return {
    node: g(`event-${event.id || K.idSafe(event.title)}`, [
      // date column
      g('event-date', [
        circle(x + 24, y + 24, 24, { fill: colors.coral, name: 'date-bubble' }),
        txt(x + 24, y + 30, event.day, { f: 'serif', size: 17, color: colors.white, anchor: 'middle', name: 'date-day' }),
        txt(x + 24, y + 64, event.month, { f: 'semibold', size: 11.5, color: colors.coral, anchor: 'middle', name: 'date-month' }),
        line(x + 24, y + 76, x + 24, y + cardH - 8, { stroke: colors.lineStrong, sw: 1.5, dash: '1 6' }),
      ]),
      // card
      g('event-card', [
        rect(cardX, y, cardW, cardH, { r: 22, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-card', name: 'card-bg' }),
        el2ClipMedia(cardX, y, cardW, mediaH, event, parts),
      ]),
    ]),
    h: cardH,
  };
}

// clip helper so the media band respects the card radius
let clipN = 0;
function el2ClipMedia(x, y, w, mediaH, event, parts) {
  const id = `evclip-${++clipN}-${Math.round(x + y)}`;
  return [
    `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${mediaH + 300}" rx="22"/></clipPath>`,
    `<g clip-path="url(#${id})">`, parts[0], '</g>', ...parts.slice(1),
  ].join('');
}

// listing / result row -------------------------------------------------------

function listingRow(x, y, w, item) {
  const h = 96;
  return {
    node: g(`listing-${K.idSafe(item.title).slice(0, 24)}`, [
      rect(x, y, w, h, { r: 18, fill: colors.white, stroke: colors.line, sw: 1, shadow: 'shadow-card', name: 'card-bg' }),
      motifTile(x + 12, y + 12, 72, item.motif || 'arch', item.tint || colors.tealSoft),
      pillBadge(x + 96, y + 12, item.label, item.kind === 'request' ? colors.blueSoft : colors.tealSoft, item.kind === 'request' ? colors.blue : colors.tealDeep, { size: 10 }).node,
      txt(x + 96, y + 52, item.title.length > 30 ? item.title.slice(0, 29) + '…' : item.title, { f: 'semibold', size: 14.5, name: 'listing-title' }),
      txt(x + 96, y + 72, item.sub, { size: 12.5, color: colors.muted, name: 'listing-sub' }),
      item.price ? txt(x + w - 14, y + 26, item.price, { f: 'semibold', size: 14, color: item.price === 'Free' ? colors.green : colors.ink, anchor: 'end', name: 'listing-price' }) : '',
    ]),
    h,
  };
}

function motifTile(x, y, size, kind, tint) {
  const id = `tileclip-${++clipN}`;
  return [
    `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="14"/></clipPath>`,
    `<g id="tile-${kind}-${clipN}" clip-path="url(#${id})">`, motif(kind, x, y, size, size, tint), '</g>',
  ].join('');
}

// comment / answer row -------------------------------------------------------

function commentRow(x, y, w, c) {
  const ix = x + (c.indent ? 34 : 0);
  const iw = w - (c.indent ? 34 : 0);
  const lines = wrap(c.text, 13.5, 'regular', iw - 60);
  const bubbleH = 40 + lines.length * 19 + (c.best ? 26 : 0);
  const parts = [
    avatar(ix, y, 32, c.person.initial, c.person.color, { verified: c.person.verified }),
    rect(ix + 40, y, iw - 40, bubbleH, { r: 14, fill: c.best ? colors.greenSoft : colors.white, stroke: c.best ? colors.green : colors.line, sw: 1, name: 'comment-bubble' }),
    txt(ix + 54, y + 20, c.person.name, { f: 'semibold', size: 13, name: 'comment-author' }),
    txt(ix + 54 + tw(c.person.name, 13, 'semibold') + 8, y + 20, c.time, { size: 11.5, color: colors.faint, name: 'comment-time' }),
  ];
  let extra = 0;
  if (c.best) {
    parts.push(pillBadge(ix + iw - 118, y + 8, 'Best Answer', colors.green, colors.white, { size: 10, h: 20, iconName: 'check' }).node);
    extra = 4;
  }
  lines.forEach((l, i) => parts.push(txt(ix + 54, y + 40 + extra + i * 19, l, { size: 13.5, name: 'comment-text' })));
  // footer actions
  const fy = y + bubbleH + 16;
  parts.push(g('comment-actions', [
    icon('heart', ix + 40, fy - 10, 13, colors.faint),
    txt(ix + 58, fy, String(c.likes ?? 0), { f: 'medium', size: 12, color: colors.muted, name: 'comment-likes' }),
    txt(ix + 78, fy, 'Reply', { f: 'medium', size: 12, color: colors.blue, name: 'comment-reply' }),
    c.markBest ? txt(ix + 122, fy, 'Mark as Best Answer', { f: 'medium', size: 12, color: colors.green, name: 'mark-best' }) : '',
  ]));
  return { node: g(`comment-${K.idSafe(c.person.name)}`, parts), h: bubbleH + 26 };
}

// composer bar ---------------------------------------------------------------

function composerBar(y, placeholder) {
  return g('composer-bar', [
    line(0, y, W, y, { stroke: colors.line }),
    rect(0, y, W, 844 - y, { fill: colors.cream, name: 'composer-bg' }),
    line(0, y, W, y, { stroke: colors.line }),
    avatar(PAD, y + 14, 36, 'A', colors.navy),
    rect(PAD + 46, y + 12, W - PAD * 2 - 46 - 52, 40, { r: 20, fill: colors.field, stroke: colors.line, name: 'composer-input' }),
    txt(PAD + 62, y + 37, placeholder, { size: 14, color: colors.faint, name: 'composer-placeholder' }),
    circle(W - PAD - 20, y + 32, 20, { fill: colors.teal, name: 'composer-send-bg' }),
    icon('send', W - PAD - 29, y + 23, 17, colors.white),
  ]);
}

// OFFER / REQUEST tiles ------------------------------------------------------

function offerRequestTiles(y) {
  const tw2 = (CW - 12) / 2;
  const tile = (x, label, sub, ic, bg, fg) => g(`tile-${K.idSafe(label)}`, [
    rect(x, y, tw2, 108, { r: 20, fill: bg, shadow: 'shadow-card', name: 'tile-bg' }),
    circle(x + 34, y + 34, 18, { fill: 'rgba(255,255,255,0.35)', name: 'tile-icon-bg' }),
    icon(ic, x + 24, y + 24, 20, fg),
    txt(x + 16, y + 76, label, { f: 'serif', size: 20, color: fg, name: 'tile-label' }),
    txt(x + 16, y + 94, sub, { size: 11.5, color: fg, name: 'tile-sub' }),
  ]);
  return g('offer-request', [
    tile(PAD, 'OFFER', 'Propose a service', 'gift', colors.teal, colors.white),
    tile(PAD + tw2 + 12, 'REQUEST', 'Ask for help', 'search', colors.navy, colors.onDark),
  ]);
}

// people (mirrors src/data/mock.ts) -----------------------------------------

const P = {
  sarah: { name: 'Sarah M.', initial: 'S', color: colors.teal, verified: true },
  karim: { name: 'Karim & friends', initial: 'K', color: colors.coral, verified: true },
  yassine: { name: 'Yassine B.', initial: 'Y', color: colors.amber, verified: true },
  leila: { name: 'Leïla T.', initial: 'L', color: colors.navy, verified: false },
  leilaT: { name: 'Leïla T.', initial: 'L', color: colors.navy, verified: false },
  amine: { name: 'Amine Ben Salah', initial: 'A', color: colors.navy, verified: true },
  nour: { name: 'Nour H.', initial: 'N', color: colors.pink, verified: true },
  mehdi: { name: 'Mehdi K.', initial: 'M', color: colors.tealDeep, verified: false },
  rim: { name: 'Rim S.', initial: 'R', color: colors.coralDeep, verified: true },
  fatma: { name: 'Fatma Z.', initial: 'F', color: colors.green, verified: true },
  amira: { name: 'Amira S.', initial: 'A', color: colors.tealDeep, verified: true },
  me: { name: 'Amina', initial: 'A', color: colors.navy, verified: false },
};

module.exports = { CW, POST_TYPES, postTypeBadge, personHeader, communityPostCard, eventCard, listingRow, motifTile, commentRow, composerBar, offerRequestTiles, P };
