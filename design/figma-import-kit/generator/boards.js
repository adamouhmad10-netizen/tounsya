/** 01 — Cover · 02 — Foundations · 03 — Components · 14 — Prototype flows */
const K = require('./kit');
const Pt = require('./parts');
const { colors, g, txt, rect, circle, line, icon, logo, logoTile, button, board, chip, avatar, pillBadge, field, toggle } = K;

const S = {};

// -- Cover --------------------------------------------------------------------

S['01-cover/cover'] = () => board('cover', 1440, 810, [
  rect(0, 0, 1440, 810, { fill: colors.navyDeep, name: 'cover-bg' }),
  logoTile(120, 230, 150),
  txt(320, 320, 'Tounsya', { f: 'serif', size: 88, color: colors.onDark, name: 'cover-title' }),
  txt(322, 372, 'Mobile app · UI/UX design file', { size: 26, color: colors.onDarkMuted, name: 'cover-sub' }),
  txt(120, 500, 'The Tunisian community, wherever you are.', { f: 'serif', size: 30, color: colors.onDark }),
  txt(120, 560, 'Offers & requests · housing · events · travelers · fundraisers · matching · community posts', { size: 18, color: colors.onDarkMuted }),
  g('swatch-strip', [colors.cream, colors.sand, colors.teal, colors.coral, colors.amber, colors.navy].map((c, i) =>
    rect(120 + i * 76, 620, 64, 64, { r: 18, fill: c, name: `swatch-${i}` }))),
  txt(120, 740, 'Designed July 2026 · imported from the shipped Expo prototype · EN/FR content', { size: 15, color: colors.onDarkMuted }),
], { bg: colors.navyDeep });

// -- Foundations --------------------------------------------------------------

S['02-foundations/foundations'] = () => {
  const swatches = [
    ['cream', colors.cream], ['sand', colors.sand], ['sandDeep', colors.sandDeep], ['white', colors.white],
    ['navy', colors.navy], ['navyDeep', colors.navyDeep], ['blue', colors.blue], ['blueSoft', colors.blueSoft],
    ['teal', colors.teal], ['tealDeep', colors.tealDeep], ['tealSoft', colors.tealSoft], ['coral', colors.coral],
    ['coralDeep', colors.coralDeep], ['coralSoft', colors.coralSoft], ['pink', colors.pink], ['pinkSoft', colors.pinkSoft],
    ['amber', colors.amber], ['amberSoft', colors.amberSoft], ['green', colors.green], ['greenSoft', colors.greenSoft],
    ['ink', colors.ink], ['muted', colors.muted], ['faint', colors.faint], ['line', colors.line],
  ];
  const typeScale = [
    ['Display · Fraunces 600 · 32/38', 'serif', 32], ['Title · Fraunces 600 · 26/32', 'serif', 26],
    ['Heading · Fraunces 600 · 21/27', 'serif', 21], ['Subheading · Inter 600 · 16/22', 'semibold', 16],
    ['Body · Inter 400 · 15/22', 'regular', 15], ['Small · Inter 400 · 13/18', 'regular', 13],
    ['Caption · Inter 500 · 12/16', 'medium', 12], ['OVERLINE · INTER 600 · 11 · +1.2', 'semibold', 11],
  ];
  return board('foundations', 1200, 1500, [
    txt(60, 90, 'Foundations', { f: 'serif', size: 44, name: 'page-title' }),
    txt(60, 130, 'Every value mirrors src/theme/tokens.ts in the shipped prototype — import tokens/tounsya.tokens.json as Figma Variables.', { size: 15, color: colors.muted }),
    // colors
    txt(60, 200, 'COLOR', { f: 'semibold', size: 13, color: colors.coral, ls: 2 }),
    g('color-swatches', swatches.map(([name, c], i) => {
      const x = 60 + (i % 8) * 140, y = 230 + Math.floor(i / 8) * 130;
      return g(`swatch-${name}`, [
        rect(x, y, 120, 76, { r: 16, fill: c, stroke: colors.line, sw: 1, name: 'swatch' }),
        txt(x, y + 98, name, { f: 'semibold', size: 13, name: 'swatch-name' }),
        txt(x, y + 116, c.toUpperCase(), { size: 11.5, color: colors.muted, name: 'swatch-hex' }),
      ]);
    })),
    // typography
    txt(60, 700, 'TYPOGRAPHY', { f: 'semibold', size: 13, color: colors.coral, ls: 2 }),
    txt(60, 730, 'Headings: Fraunces (Google Fonts) · UI: Inter (Google Fonts)', { size: 14, color: colors.muted }),
    g('type-scale', typeScale.map(([label, f, size], i) =>
      txt(60, 785 + i * (size + 34), label, { f, size, name: `type-${i}` }))),
    // spacing & radius
    txt(660, 700, 'SPACING', { f: 'semibold', size: 13, color: colors.coral, ls: 2 }),
    g('spacing-scale', [4, 8, 12, 16, 20, 24, 32, 40].map((s, i) => g(`space-${s}`, [
      rect(660, 730 + i * 48, s * 3, 24, { r: 6, fill: colors.tealSoft, stroke: colors.teal, sw: 1, name: 'space-bar' }),
      txt(800, 748 + i * 48, `${['xs', 'sm', 'md', 'lg', 'xl', 'xxl', 'xxxl', 'huge'][i]} · ${s}px`, { f: 'medium', size: 13 }),
    ]))),
    txt(940, 700, 'RADIUS', { f: 'semibold', size: 13, color: colors.coral, ls: 2 }),
    g('radius-scale', [['sm', 10], ['md', 14], ['lg', 18], ['xl', 22], ['pill', 32]].map(([n, r], i) => g(`radius-${n}`, [
      rect(940, 730 + i * 84, 64, 64, { r, fill: colors.white, stroke: colors.lineStrong, sw: 1.4, name: 'radius-box' }),
      txt(1020, 768 + i * 84, `${n} · ${n === 'pill' ? '999' : r}px`, { f: 'medium', size: 13 }),
    ]))),
    // logo
    txt(60, 1180, 'LOGO', { f: 'semibold', size: 13, color: colors.coral, ls: 2 }),
    txt(60, 1210, 'Traced vector from the approved tounsya.png (handshake + Tunisia). Do not redesign. Cream tile on dark surfaces.', { size: 14, color: colors.muted }),
    logo(60, 1240, 200),
    rect(320, 1240, 180, 180, { r: 32, fill: colors.navyDeep, name: 'dark-demo' }),
    logoTile(350, 1270, 120),
  ]);
};

// -- Components ---------------------------------------------------------------

S['03-components/components'] = () => {
  const parts = [
    txt(60, 90, 'Components', { f: 'serif', size: 44, name: 'page-title' }),
    txt(60, 130, 'Recreate each as a Figma component with Auto Layout; variants are laid out side by side.', { size: 15, color: colors.muted }),
    // buttons
    txt(60, 190, 'BUTTONS', { f: 'semibold', size: 13, color: colors.coral, ls: 2 }),
    button(60, 210, 220, 'Primary · teal', { variant: 'primary' }),
    button(300, 210, 220, 'Coral CTA', { variant: 'coral' }),
    button(540, 210, 220, 'Dark', { variant: 'dark' }),
    button(780, 210, 220, 'Secondary', { variant: 'secondary' }),
    button(60, 280, 220, 'Success', { variant: 'success' }),
    button(300, 280, 220, 'Gradient', { variant: 'gradient' }),
    button(540, 280, 220, 'Ghost / text', { variant: 'ghost' }),
    // chips
    txt(60, 380, 'CHIPS & FILTERS', { f: 'semibold', size: 13, color: colors.coral, ls: 2 }),
    chip(60, 400, 'Selected', { selected: true }).node,
    chip(170, 400, 'Default').node,
    chip(280, 400, 'Culture').node,
    chip(380, 400, 'Near me').node,
    // badges
    txt(60, 490, 'POST-TYPE BADGES', { f: 'semibold', size: 13, color: colors.coral, ls: 2 }),
    ...Object.keys(Pt.POST_TYPES).map((t, i) => Pt.postTypeBadge(60 + i * 150, 510, t).node),
    pillBadge(60, 550, 'Best Answer', colors.green, colors.white, { iconName: 'check' }).node,
    pillBadge(190, 550, 'Official', colors.tealSoft, colors.tealDeep, { iconName: 'shield' }).node,
    pillBadge(300, 550, 'Urgent', colors.coralSoft, colors.coralDeep).node,
    // avatars
    txt(60, 640, 'AVATARS', { f: 'semibold', size: 13, color: colors.coral, ls: 2 }),
    avatar(60, 660, 56, 'S', colors.teal, { verified: true }),
    avatar(140, 660, 44, 'M', colors.tealDeep),
    avatar(210, 660, 36, 'L', colors.blue),
    avatar(270, 660, 28, 'A', colors.navy),
    // inputs
    txt(60, 780, 'INPUTS', { f: 'semibold', size: 13, color: colors.coral, ls: 2 }),
    field(60, 800, 320, { label: 'Label', placeholder: 'Placeholder text' }).node,
    field(420, 800, 320, { label: 'Filled', value: 'Paris, France' }).node,
    field(780, 800, 320, { label: 'Multiline', placeholder: 'Longer text area…', multiline: true }).node,
    // toggles
    txt(60, 940, 'TOGGLES', { f: 'semibold', size: 13, color: colors.coral, ls: 2 }),
    toggle(60, 960, true), toggle(130, 960, false),
    // cards
    txt(60, 1050, 'CARDS', { f: 'semibold', size: 13, color: colors.coral, ls: 2 }),
    Pt.communityPostCard(60, 1070, 350, { type: 'question', person: Pt.P.mehdi, location: 'Paris, France', time: '4h', text: 'Does anyone know a trusted lawyer for a work permit renewal?', likes: 12, comments: 2, best: true }).node,
    Pt.listingRow(460, 1070, 350, { title: 'Bright room near Bastille', label: 'Housing · Offer', sub: '€480/mo · 1.2 km', price: '€480', motif: 'arch', tint: colors.tealSoft }).node,
    // eventCard lays out against the 390px phone frame — translate it into place
    K.el('g', { id: 'event-card-demo', transform: 'translate(440 1200)' }, [
      Pt.eventCard(K.PAD, 0, { id: 'demo', title: 'Tunisian community picnic — Tempelhof', day: '16', month: 'MAR', time: 'Sun 12:00', city: 'Berlin', org: Pt.P.karim, going: 48, motif: 'bunting', tint: colors.coralSoft }).node,
    ]),
  ];
  // nav bar demo (positioned via nested svg offset trick: draw manually)
  return board('components', 1200, 1700, parts);
};

// -- Prototype flows ----------------------------------------------------------

S['14-prototype-flows/flow-map'] = () => {
  const flows = [
    ['1 · Onboarding', ['Welcome', 'Phone login', 'OTP', 'Location', 'Home']],
    ['2 · Offer', ['Home', 'Create sheet', 'Offer form', 'Publish ✓']],
    ['3 · Request', ['Home', 'Create sheet', 'Request form', 'Publish ✓']],
    ['4 · Community', ['Home', 'Community', 'Post type', 'Composer', 'Post detail', 'Answer + Best Answer']],
    ['5 · Events', ['Home', 'Events list', 'Event detail', 'Participate ✓']],
    ['6 · Travelers', ['Home', 'Travelers', 'Trip detail', 'Contact']],
    ['7 · Fundraisers', ['Home', 'Fundraisers', 'Detail', 'Donate ↗ external']],
    ['8 · Matching', ['Home', 'Opt-in', 'Deck', 'Match!', 'Message']],
    ['9 · Profile', ['Home', 'Profile', 'My posts / Saved / Settings']],
  ];
  const nodes = [
    txt(60, 90, 'Prototype flows', { f: 'serif', size: 44, name: 'page-title' }),
    txt(60, 130, 'Wire these connections in Figma prototype mode — see docs/prototype-flows.md for per-screen triggers.', { size: 15, color: colors.muted }),
  ];
  flows.forEach(([name, steps], fi) => {
    const y = 190 + fi * 120;
    nodes.push(txt(60, y + 18, name, { f: 'semibold', size: 16, name: `flow-${fi}` }));
    let x = 230;
    steps.forEach((s, si) => {
      const w = K.tw(s, 13, 'medium') + 32;
      nodes.push(g(`flow-${fi}-step-${si}`, [
        rect(x, y - 6, w, 40, { r: 20, fill: si === steps.length - 1 ? colors.greenSoft : colors.white, stroke: si === steps.length - 1 ? colors.green : colors.line, sw: 1.2, name: 'step-bg' }),
        txt(x + w / 2, y + 19, s, { f: 'medium', size: 13, anchor: 'middle', name: 'step-label' }),
      ]));
      if (si < steps.length - 1) {
        nodes.push(icon('chevronRight', x + w + 8, y + 4, 16, colors.faint));
      }
      x += w + 32;
    });
  });
  return board('prototype-flows', 1400, 1320, nodes);
};

module.exports = S;
