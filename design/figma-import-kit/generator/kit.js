/**
 * Tounsya Figma-import kit — SVG primitives & shared components.
 * Every value mirrors src/theme/tokens.ts so the kit matches the shipped app.
 * SVG output rules for clean Figma import:
 *  - <text> stays real text (editable in Figma when Inter/Fraunces are installed)
 *  - every logical unit is a <g id="..."> so Figma layer names are meaningful
 *  - no raster images, no flattening
 */

const colors = {
  cream: '#FFF7E8', sand: '#F3E5CF', sandDeep: '#EAD9BC', white: '#FFFFFF',
  navy: '#102A43', navyDeep: '#0B1F33', blue: '#215F88', blueSoft: '#DCEAF2',
  teal: '#1FA6AE', tealDeep: '#15828A', tealSoft: '#D9F0F1',
  coral: '#EF5B4C', coralDeep: '#D94A3C', coralSoft: '#FCE3DF',
  pink: '#F2436B', pinkSoft: '#FBDDE5', amber: '#F2A93B', amberSoft: '#FBEBD1',
  green: '#2EAD67', greenSoft: '#DDF2E6',
  ink: '#17232E', muted: '#6B737B', faint: '#9AA1A8',
  onDark: '#FFF7E8', onDarkMuted: 'rgba(255,247,232,0.68)',
  line: '#EADFC9', lineStrong: '#DCCDAF', field: '#FFFDF7', danger: '#D7402F',
};

const W = 390, H = 844, PAD = 20;

// ---------------------------------------------------------------------------
// low-level
// ---------------------------------------------------------------------------

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const idSafe = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

let idCounter = 0;
const uid = (base) => `${idSafe(base)}-${++idCounter}`;

function attrs(o) {
  return Object.entries(o)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => ` ${k}="${esc(v)}"`).join('');
}

function el(tag, a = {}, children = []) {
  const inner = Array.isArray(children) ? children.join('') : children;
  return inner ? `<${tag}${attrs(a)}>${inner}</${tag}>` : `<${tag}${attrs(a)}/>`;
}

function g(name, children, extra = {}) {
  return el('g', { id: uid(name), ...extra }, children);
}

// fonts ---------------------------------------------------------------------

const FONTS = {
  serif:        { family: 'Fraunces, Georgia, serif', weight: 600, factor: 0.52 },
  serifBold:    { family: 'Fraunces, Georgia, serif', weight: 700, factor: 0.54 },
  serifItalic:  { family: 'Fraunces, Georgia, serif', weight: 600, factor: 0.52, italic: true },
  regular:      { family: 'Inter, -apple-system, sans-serif', weight: 400, factor: 0.545 },
  medium:       { family: 'Inter, -apple-system, sans-serif', weight: 500, factor: 0.555 },
  semibold:     { family: 'Inter, -apple-system, sans-serif', weight: 600, factor: 0.575 },
  bold:         { family: 'Inter, -apple-system, sans-serif', weight: 700, factor: 0.60 },
};

/** rough text width estimate — good enough to size pills & center labels */
const tw = (s, size, f = 'regular') => String(s).length * size * FONTS[f].factor;

/** y is the BASELINE. */
function txt(x, y, s, { f = 'regular', size = 15, color = colors.ink, anchor = 'start', ls, name = 'text' } = {}) {
  const fo = FONTS[f];
  return el('text', {
    id: uid(name), x, y, fill: color, 'font-family': fo.family, 'font-weight': fo.weight,
    'font-style': fo.italic ? 'italic' : undefined,
    'font-size': size, 'text-anchor': anchor, 'letter-spacing': ls,
  }, esc(s));
}

/** multi-line paragraph, returns { node, h } */
function para(x, y, lines, opt = {}) {
  const lh = opt.lh || Math.round((opt.size || 15) * 1.45);
  const node = g(opt.name || 'paragraph', lines.map((l, i) => txt(x, y + (opt.size || 15) * 0.78 + i * lh, l, opt)));
  return { node, h: lines.length * lh };
}

/** naive word wrap by estimated width */
function wrap(s, size, f, maxW) {
  const words = String(s).split(' ');
  const lines = []; let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (tw(t, size, f) <= maxW || !cur) cur = t;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

// shapes --------------------------------------------------------------------

function rect(x, y, w, h, { r = 0, fill, stroke, sw = 1, opacity, name = 'rect', shadow, dash } = {}) {
  return el('rect', {
    id: uid(name), x, y, width: w, height: h, rx: r, fill: fill || 'none',
    stroke, 'stroke-width': stroke ? sw : undefined, opacity,
    filter: shadow ? `url(#${shadow})` : undefined,
    'stroke-dasharray': dash,
  });
}

function circle(cx, cy, r, { fill, stroke, sw = 1, name = 'circle', opacity } = {}) {
  return el('circle', { id: uid(name), cx, cy, r, fill: fill || 'none', stroke, 'stroke-width': stroke ? sw : undefined, opacity });
}

function line(x1, y1, x2, y2, { stroke = colors.line, sw = 1, name = 'line', dash } = {}) {
  return el('line', { id: uid(name), x1, y1, x2, y2, stroke, 'stroke-width': sw, 'stroke-dasharray': dash, 'stroke-linecap': 'round' });
}

// ---------------------------------------------------------------------------
// icons — feather-style 24×24 stroke paths, scaled to `size`
// ---------------------------------------------------------------------------

const ICON_PATHS = {
  home: ['M3 10.5l9-7 9 7V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M9 22V12h6v10'],
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'M21 21l-4.35-4.35'],
  plus: ['M12 5v14', 'M5 12h14'],
  message: ['M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z'],
  user: ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
  users: ['M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M23 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
  gift: ['M20 12v10H4V12', 'M2 7h20v5H2z', 'M12 22V7', 'M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z', 'M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z'],
  calendar: ['M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M16 2v4', 'M8 2v4', 'M3 10h18'],
  mapPin: ['M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z', 'M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
  clock: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M12 6v6l4 2'],
  heart: ['M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'],
  share: ['M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M8.59 13.51l6.83 3.98', 'M15.41 6.51l-6.82 3.98'],
  bookmark: ['M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'],
  bell: ['M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9', 'M13.73 21a2 2 0 0 1-3.46 0'],
  camera: ['M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z', 'M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
  chevronRight: ['M9 18l6-6-6-6'],
  chevronLeft: ['M15 18l-6-6 6-6'],
  chevronDown: ['M6 9l6 6 6-6'],
  check: ['M20 6L9 17l-5-5'],
  x: ['M18 6L6 18', 'M6 6l12 12'],
  send: ['M22 2L11 13', 'M22 2l-7 20-4-9-9-4 22-7z'],
  helpCircle: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3', 'M12 17h.01'],
  info: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M12 16v-4', 'M12 8h.01'],
  star: ['M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z'],
  edit: ['M12 20h9', 'M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z'],
  plane: ['M3 11l19-9-9 19-2-8-8-2z'],
  shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'],
  filter: ['M22 3H2l8 9.46V19l4 2v-8.54L22 3z'],
  more: ['M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z', 'M19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z', 'M5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z'],
  image: ['M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z', 'M8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z', 'M21 15l-5-5L5 21'],
  smile: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M8 14s1.5 2 4 2 4-2 4-2', 'M9 9h.01', 'M15 9h.01'],
  paperclip: ['M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48'],
  lock: ['M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z', 'M7 11V7a5 5 0 0 1 10 0v4'],
  briefcase: ['M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z', 'M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16'],
  phone: ['M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z'],
  trash: ['M3 6h18', 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2', 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6'],
  flag: ['M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z', 'M4 22v-7'],
  eyeOff: ['M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94', 'M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19', 'M1 1l22 22'],
  sparkle: ['M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2L12 3z'],
  compass: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z'],
  grid: ['M3 3h7v7H3z', 'M14 3h7v7h-7z', 'M14 14h7v7h-7z', 'M3 14h7v7H3z'],
  sliders: ['M4 21v-7', 'M4 10V3', 'M12 21v-9', 'M12 8V3', 'M20 21v-5', 'M20 12V3', 'M1 14h6', 'M9 8h6', 'M17 16h6'],
  arrowLeft: ['M19 12H5', 'M12 19l-7-7 7-7'],
  checkCircle: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M8 12l3 3 5-6'],
  settings: ['M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z'],
};

function icon(name, x, y, size = 20, color = colors.ink, sw = 2) {
  const paths = ICON_PATHS[name];
  if (!paths) throw new Error(`unknown icon ${name}`);
  const k = size / 24;
  return el('g', {
    id: uid(`icon-${name}`),
    transform: `translate(${x} ${y}) scale(${k})`,
    fill: 'none', stroke: color, 'stroke-width': sw / k > 3.2 ? 3.2 : sw / Math.max(k, 0.72), 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
  }, paths.map((d) => el('path', { d })));
}

// ---------------------------------------------------------------------------
// logo — real traced vectors from src/components/logoPaths.ts
// ---------------------------------------------------------------------------

const LOGO_VB = { x: 104, y: 132, w: 394, h: 310 };
const LOGO_COLORS = { navy: '#0B3866', red: '#CE1126', gray: '#7D7D82' };
const LOGO_GROUPS = {
  leftPerson: [['navy', 'M179 151.5L170 155.5L160.5 165L156.5 174L156.5 190L162.5 201L170 207.5L179 211.5L193 211.5L207 204.5L213.5 196L216.5 188L216.5 175L211.5 164L201 154.5L194 151.5L179 151.5Z']],
  centerPerson: [
    ['gray', 'M287 202.5L264 210.5L246.5 226L236.5 245L233.5 276L259 276.5L262.5 256L275 238.5L293 230.5L311 231.5L324 238.5L332.5 248L340 276.5L363 277.5L365.5 273L363.5 250L358.5 236L350.5 224L336 211.5L321 204.5L287 202.5Z'],
    ['gray', 'M296 141.5L285 145.5L277.5 152L271.5 163L270.5 175L273.5 185L283 195.5L294 200.5L303 200.5L315 196.5L322.5 190L328.5 178L328.5 165L324.5 155L316 146.5L307 142.5L296 141.5Z']],
  rightPerson: [
    ['red', 'M405 151.5L393 157.5L384.5 168L381.5 178L382.5 190L387.5 200L397 208.5L410 212.5L418 211.5L430 206.5L438.5 197L442.5 186L441.5 173L435.5 162L428 155.5L419 151.5L405 151.5Z'],
    ['red', 'M407 215.5L383 220.5L362.5 231L369.5 249L369.5 255L378 250.5L394 243.5L409.5 241L406.5 235L424.5 217L407 215.5Z']],
  tunisiaMap: [['red', 'M441 212.5L431 215.5L409.5 235L411.5 237L408.5 251L411.5 286L408.5 293L396.5 304L394.5 310L399.5 328L407.5 333L410.5 345L427.5 357L438.5 416L447 413.5L449.5 407L457.5 400L460.5 394L458.5 379L457.5 374L459.5 371L465 368.5L474 357.5L487.5 350L485.5 343L486.5 331L479.5 329L477.5 320L474.5 318L476.5 313L469 311.5L467.5 316L462 318.5L451.5 308L452.5 302L472.5 285L477.5 275L475.5 263L468 258.5L461.5 250L463.5 243L470.5 240L477.5 230L477.5 226L474 221.5L459 231.5L458.5 226L455.5 223L456.5 218L446 212.5L441 212.5Z']],
  leftHand: [['navy', 'M175 215.5L158 219.5L140 229.5L126.5 243L117.5 259L113.5 274L114.5 292L119.5 305L129 316.5L213 362.5L223 354.5L232 353.5L242.5 361L244 366.5L250 363.5L261 364.5L267.5 371L270 379.5L280 380.5L285.5 385L289 396.5L296 396.5L302.5 401L305.5 406L305.5 415L301.5 424L313 431.5L323 429.5L325.5 426L325.5 419L309.5 406L311 403.5L335 418.5L341 417.5L345.5 413L346.5 407L341 399.5L314 380.5L312.5 376L319 377.5L354 402.5L362 400.5L366.5 395L365.5 386L358 379.5L332 360.5L331 356.5L334 356.5L373 383.5L379 382.5L383.5 378L384.5 370L382.5 366L312 314.5L305 313.5L274 333.5L264 333.5L256.5 328L253.5 320L256.5 310L288 280.5L270 279.5L249 286.5L229 286.5L167 255.5L165.5 252L172 246.5L189 241.5L211 245.5L229 255.5L236.5 233L229 226.5L210 218.5L194 215.5L175 215.5Z']],
  rightHand: [
    ['red', 'M405 272.5L383 282.5L364 287.5L349 286.5L326 279.5L302 280.5L292 285.5L264 308.5L259.5 315L259.5 323L265 328.5L273 328.5L307 307.5L315 310.5L387 362.5L410.5 350L406.5 337L398.5 331L392.5 315L394.5 303L406.5 291L408.5 286L408.5 273L405 272.5Z'],
    ['red', 'M251 368.5L243.5 374L229.5 391L230.5 398L234 401.5L242.5 403L262.5 385L264.5 380L259 369.5L251 368.5Z'],
    ['red', 'M271 384.5L251.5 402L249.5 407L250.5 413L255 417.5L261 418.5L268 415.5L283.5 397L281.5 388L271 384.5Z'],
    ['red', 'M288 401.5L270.5 419L271.5 428L275 431.5L282.5 432L300.5 415L299.5 406L294 401.5L288 401.5Z'],
    ['red', 'M227 358.5L212.5 372L214.5 382L223.5 385L227 384.5L238.5 373L237.5 363L227 358.5Z']],
};

/** Tounsya logo mark at (x, y) with target width w. */
function logo(x, y, w, { name = 'logo-tounsya' } = {}) {
  const k = w / LOGO_VB.w;
  const groups = Object.entries(LOGO_GROUPS).map(([gname, paths]) =>
    el('g', { id: uid(`logo-${gname}`) },
      paths.map(([c, d]) => el('path', { d, fill: LOGO_COLORS[c] }))));
  return el('g', { id: uid(name), transform: `translate(${x} ${y}) scale(${k}) translate(${-LOGO_VB.x} ${-LOGO_VB.y})` }, groups);
}

/** logo inside a rounded cream tile (used on dark surfaces) */
function logoTile(x, y, size, { name = 'logo-tile' } = {}) {
  const pad = size * 0.14;
  const lw = size - pad * 2;
  const lh = lw * (LOGO_VB.h / LOGO_VB.w);
  return g(name, [
    rect(x, y, size, size, { r: size * 0.24, fill: colors.cream, name: 'tile-bg' }),
    logo(x + pad, y + (size - lh) / 2, lw),
  ]);
}

// ---------------------------------------------------------------------------
// device chrome
// ---------------------------------------------------------------------------

function statusBar(dark = false) {
  const c = dark ? colors.onDark : colors.ink;
  return g('status-bar', [
    txt(32, 26, '9:41', { f: 'semibold', size: 15, color: c, name: 'status-time' }),
    // signal
    g('status-signal', [0, 1, 2, 3].map((i) => rect(300 + i * 5, 22 - i * 2.4, 3, 4 + i * 2.4, { r: 1, fill: c }))),
    // wifi
    el('g', { id: uid('status-wifi'), transform: 'translate(324 12)', fill: 'none', stroke: c, 'stroke-width': 1.8, 'stroke-linecap': 'round' }, [
      el('path', { d: 'M1 4.5a11 11 0 0 1 14 0' }), el('path', { d: 'M3.5 7.5a7.5 7.5 0 0 1 9 0' }), el('path', { d: 'M6 10.3a4 4 0 0 1 4 0' }),
      el('circle', { cx: 8, cy: 12.4, r: 1, fill: c, stroke: 'none' }),
    ]),
    // battery
    g('status-battery', [
      rect(346, 14, 22, 11, { r: 3.5, stroke: c, sw: 1.2, name: 'battery-outline' }),
      rect(348, 16, 14, 7, { r: 2, fill: c, name: 'battery-fill' }),
      rect(369.5, 17.5, 2, 4, { r: 1, fill: c, name: 'battery-cap' }),
    ]),
  ]);
}

function homeIndicator(dark = false) {
  return rect((W - 134) / 2, H - 12, 134, 5, { r: 2.5, fill: dark ? colors.onDark : colors.ink, opacity: 0.8, name: 'home-indicator' });
}

// ---------------------------------------------------------------------------
// shared UI components
// ---------------------------------------------------------------------------

function backButton(x = PAD, y = 52, dark = false) {
  return g('btn-back', [
    circle(x + 22, y + 22, 22, { fill: dark ? 'rgba(255,247,232,0.14)' : colors.white, stroke: dark ? undefined : colors.line, name: 'btn-back-bg' }),
    icon('chevronLeft', x + 12, y + 12, 20, dark ? colors.onDark : colors.ink),
  ]);
}

function circleButton(x, y, iconName, { dark = false, fill } = {}) {
  return g(`btn-circle-${iconName}`, [
    circle(x + 22, y + 22, 22, { fill: fill || (dark ? 'rgba(255,247,232,0.14)' : colors.white), stroke: fill || dark ? undefined : colors.line, name: 'btn-circle-bg' }),
    icon(iconName, x + 12, y + 12, 20, fill ? colors.white : dark ? colors.onDark : colors.ink),
  ]);
}

function headerBar({ title, dark = false, right } = {}) {
  return g('header-bar', [
    backButton(PAD, 52, dark),
    title ? txt(W / 2, 80, title, { f: 'semibold', size: 16, color: dark ? colors.onDark : colors.ink, anchor: 'middle', name: 'header-title' }) : '',
    right || '',
  ]);
}

function chip(x, y, label, { selected = false, size = 14, h = 38 } = {}) {
  const w = Math.round(tw(label, size, 'medium')) + 32;
  const node = g(`chip-${label}`, [
    rect(x, y, w, h, {
      r: h / 2, fill: selected ? colors.coral : colors.white,
      stroke: selected ? colors.coral : colors.line, sw: 1.2, name: 'chip-bg',
    }),
    txt(x + w / 2, y + h / 2 + size * 0.36, label, {
      f: 'medium', size, color: selected ? colors.white : colors.ink, anchor: 'middle', name: 'chip-label',
    }),
  ]);
  return { node, w };
}

function chipRow(x, y, labels, selectedIdx = 0, opt = {}) {
  let cx = x; const nodes = [];
  labels.forEach((l, i) => {
    const c = chip(cx, y, l, { selected: i === selectedIdx, ...opt });
    nodes.push(c.node); cx += c.w + 8;
  });
  return g('chip-row', nodes);
}

function button(x, y, w, label, { variant = 'primary', h = 52, iconName, size = 15 } = {}) {
  const V = {
    primary: { bg: colors.teal, fg: colors.white },
    coral: { bg: colors.coral, fg: colors.white },
    dark: { bg: colors.navy, fg: colors.onDark },
    secondary: { bg: colors.white, fg: colors.ink, stroke: colors.lineStrong },
    ghost: { bg: 'none', fg: colors.blue },
    success: { bg: colors.green, fg: colors.white },
    gradient: { bg: 'url(#grad-coral)', fg: colors.white },
  }[variant];
  const iw = iconName ? 26 : 0;
  const labelW = tw(label, size, 'semibold');
  const startX = x + w / 2 - (labelW + iw) / 2;
  return g(`btn-${idSafe(label)}`, [
    variant === 'ghost' ? '' : rect(x, y, w, h, { r: h / 2, fill: V.bg, stroke: V.stroke, sw: 1.2, name: 'btn-bg' }),
    iconName ? icon(iconName, startX, y + h / 2 - 9, 18, V.fg) : '',
    txt(x + w / 2 + iw / 2, y + h / 2 + size * 0.36, label, { f: 'semibold', size, color: V.fg, anchor: 'middle', name: 'btn-label' }),
  ]);
}

function avatar(x, y, size, initial, color, { verified = false } = {}) {
  const parts = [
    circle(x + size / 2, y + size / 2, size / 2, { fill: color, name: 'avatar-bg' }),
    txt(x + size / 2, y + size / 2 + size * 0.16, initial, { f: 'serif', size: size * 0.44, color: colors.white, anchor: 'middle', name: 'avatar-initial' }),
  ];
  if (verified) {
    const bs = size * 0.38;
    parts.push(g('verified-badge', [
      circle(x + size - bs / 2, y + size - bs / 2, bs / 2 + 1.5, { fill: colors.white, name: 'verified-ring' }),
      circle(x + size - bs / 2, y + size - bs / 2, bs / 2, { fill: colors.green, name: 'verified-bg' }),
      icon('check', x + size - bs + bs * 0.22, y + size - bs + bs * 0.22, bs * 0.56, colors.white, 3),
    ]));
  }
  return g('avatar', parts);
}

function pillBadge(x, y, label, bg, fg, { size = 11, h = 22, iconName } = {}) {
  const iw = iconName ? 16 : 0;
  const w = Math.round(tw(label, size, 'semibold')) + 20 + iw;
  const node = g(`badge-${idSafe(label)}`, [
    rect(x, y, w, h, { r: h / 2, fill: bg, name: 'badge-bg' }),
    iconName ? icon(iconName, x + 8, y + (h - 12) / 2, 12, fg) : '',
    txt(x + 10 + iw, y + h / 2 + size * 0.36, label, { f: 'semibold', size, color: fg, name: 'badge-label' }),
  ]);
  return { node, w };
}

function field(x, y, w, { label, placeholder, h = 52, multiline = false, value } = {}) {
  const fh = multiline ? 108 : h;
  const parts = [];
  let ty = y;
  if (label) { parts.push(txt(x + 2, ty + 11, label.toUpperCase(), { f: 'semibold', size: 11, color: colors.muted, ls: 1.2, name: 'field-label' })); ty += 22; }
  parts.push(rect(x, ty, w, fh, { r: 14, fill: colors.field, stroke: colors.line, sw: 1.3, name: 'field-bg' }));
  const t = value || placeholder;
  if (t) parts.push(txt(x + 16, ty + (multiline ? 26 : fh / 2 + 5), t, { size: 15, color: value ? colors.ink : colors.faint, name: value ? 'field-value' : 'field-placeholder' }));
  return { node: g(`field-${idSafe(label || placeholder || 'input')}`, parts), h: (label ? 22 : 0) + fh };
}

function sectionHeader(x, y, title, { action = 'View all' } = {}) {
  return g(`section-${idSafe(title)}`, [
    txt(x, y + 16, title, { f: 'serif', size: 21, name: 'section-title' }),
    action ? txt(W - PAD, y + 14, action, { f: 'medium', size: 13, color: colors.blue, anchor: 'end', name: 'section-action' }) : '',
  ]);
}

function toggle(x, y, on = true) {
  return g('toggle', [
    rect(x, y, 52, 30, { r: 15, fill: on ? colors.teal : colors.lineStrong, name: 'toggle-track' }),
    circle(on ? x + 37 : x + 15, y + 15, 12, { fill: colors.white, name: 'toggle-knob' }),
  ]);
}

// tab bar -------------------------------------------------------------------

function navBar(active = 'home') {
  const items = [
    { id: 'home', icon: 'home', label: 'Home', x: 32 },
    { id: 'explore', icon: 'compass', label: 'Explore', x: 105 },
    { id: 'messages', icon: 'message', label: 'Messages', x: 247 },
    { id: 'profile', icon: 'user', label: 'Profile', x: 322 },
  ];
  const barY = H - 88;
  return g('nav-tab-bar', [
    rect(0, barY, W, 88, { fill: colors.white, name: 'tabbar-bg' }),
    line(0, barY, W, barY, { stroke: colors.line, sw: 1 }),
    ...items.map((it) => {
      const c = active === it.id ? colors.coral : colors.faint;
      return g(`tab-${it.id}`, [
        icon(it.icon, it.x, barY + 14, 24, c),
        txt(it.x + 12, barY + 56, it.label, { f: active === it.id ? 'semibold' : 'medium', size: 10.5, color: c, anchor: 'middle', name: 'tab-label' }),
      ]);
    }),
    // central create button
    g('tab-create', [
      circle(W / 2, barY + 12, 30, { fill: colors.coral, name: 'create-bg' }),
      circle(W / 2, barY + 12, 30, { stroke: colors.white, sw: 4, name: 'create-ring' }),
      icon('plus', W / 2 - 13, barY - 1, 26, colors.white, 2.4),
    ]),
    homeIndicator(),
  ]);
}

// document ------------------------------------------------------------------

function defs() {
  return el('defs', {}, [
    el('filter', { id: 'shadow-card', x: '-30%', y: '-30%', width: '160%', height: '160%' }, [
      el('feDropShadow', { dx: 0, dy: 6, stdDeviation: 7, 'flood-color': '#3A2E1A', 'flood-opacity': 0.07 }),
    ]),
    el('filter', { id: 'shadow-float', x: '-40%', y: '-40%', width: '180%', height: '180%' }, [
      el('feDropShadow', { dx: 0, dy: 10, stdDeviation: 11, 'flood-color': '#3A2E1A', 'flood-opacity': 0.16 }),
    ]),
    el('linearGradient', { id: 'grad-coral', x1: 0, y1: 0, x2: 1, y2: 1 }, [
      el('stop', { offset: '0%', 'stop-color': colors.coral }),
      el('stop', { offset: '100%', 'stop-color': colors.pink }),
    ]),
  ]);
}

/** full 390×844 phone frame document */
function screen(name, children, { bg = colors.cream, dark = false, chrome = true } = {}) {
  idCounter = 0;
  return [
    `<svg id="${idSafe(name)}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none" xmlns="http://www.w3.org/2000/svg">`,
    defs(),
    rect(0, 0, W, H, { fill: bg, name: 'screen-bg' }),
    ...children,
    chrome ? statusBar(dark) : '',
    '</svg>',
  ].join('\n');
}

/** free-size document (cover, foundations, flows) */
function board(name, w, h, children, { bg = colors.cream } = {}) {
  idCounter = 0;
  return [
    `<svg id="${idSafe(name)}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">`,
    defs(),
    rect(0, 0, w, h, { fill: bg, name: 'board-bg' }),
    ...children,
    '</svg>',
  ].join('\n');
}

// decorative illustration placeholders — traced from the live app's real
// <Illustration> component renders (screenshotted at localhost:8081), not invented.

function motif(kind, x, y, w, h, tint) {
  const parts = [rect(x, y, w, h, { fill: tint, name: `illustration-${kind}` })];
  const cx = x + w / 2, cy = y + h / 2;
  if (kind === 'arch' || kind === 'archDoor') {
    // teal/coral arch doorway with cross-mullions, a corner sun, and a green sprig — housing/offer illustration
    const archW = w * 0.34, archX = cx - archW / 2, archTop = y + h * 0.06, archBot = y + h;
    const frameColor = tint === colors.coralSoft ? colors.coral : colors.teal;
    parts.push(el('path', { id: uid('motif-arch-frame'), d: `M${archX} ${archBot} V${archTop + archW / 2} a${archW / 2} ${archW / 2} 0 0 1 ${archW} 0 V${archBot} Z`, fill: frameColor }));
    const innerPad = archW * 0.16;
    parts.push(el('path', { id: uid('motif-arch-door'), d: `M${archX + innerPad} ${archBot} V${archTop + archW / 2} a${archW / 2 - innerPad} ${archW / 2 - innerPad} 0 0 1 ${archW - innerPad * 2} 0 V${archBot} Z`, fill: colors.navy }));
    parts.push(line(cx, archTop + archW * 0.42, cx, archBot, { stroke: frameColor, sw: 3 }));
    parts.push(line(archX + innerPad, y + h * 0.62, archX + archW - innerPad, y + h * 0.62, { stroke: frameColor, sw: 3 }));
    parts.push(circle(cx - archW * 0.12, y + h * 0.8, w * 0.014, { fill: colors.amber, name: 'motif-handle' }));
    parts.push(circle(x + w * 0.86, y + h * 0.12, h * 0.13, { fill: colors.amber, name: 'motif-sun' }));
    parts.push(el('path', { id: uid('motif-leaf1'), d: `M${x + w * 0.1} ${y + h * 0.86} q ${-w * 0.03} -${h * 0.12} ${w * 0.02} -${h * 0.16}`, stroke: colors.green, 'stroke-width': w * 0.05, 'stroke-linecap': 'round', fill: 'none' }));
    parts.push(el('path', { id: uid('motif-leaf2'), d: `M${x + w * 0.13} ${y + h * 0.86} q ${w * 0.01} -${h * 0.1} ${w * 0.05} -${h * 0.1}`, stroke: colors.green, 'stroke-width': w * 0.045, 'stroke-linecap': 'round', fill: 'none' }));
  } else if (kind === 'sunsea') {
    // onboarding hero: sun with a coral dotted flight arc + navy plane, sat above teal/blue/navy wave bands
    const waveTop = y + h * 0.42;
    parts.push(circle(x + w * 0.42, y + h * 0.24, h * 0.14, { fill: colors.amber, name: 'motif-sun' }));
    parts.push(el('path', { id: uid('motif-flight-arc'), d: `M${x + w * 0.28} ${y + h * 0.28} q ${w * 0.24} -${h * 0.14} ${w * 0.46} -${h * 0.04}`, stroke: colors.coral, 'stroke-width': 2.5, fill: 'none', 'stroke-dasharray': '1 7', 'stroke-linecap': 'round' }));
    parts.push(el('path', { id: uid('motif-plane'), d: `M${x + w * 0.74} ${y + h * 0.22} l${w * 0.05} -${h * 0.02} l-${w * 0.02} ${h * 0.035} Z`, fill: colors.navy }));
    [colors.teal, colors.blue, colors.navy].forEach((c, i) => {
      const wy = waveTop + i * h * 0.19;
      parts.push(el('path', { id: uid('motif-wave-band'), d: `M${x} ${wy} q ${w * 0.25} -${h * 0.05} ${w * 0.5} 0 t ${w * 0.5} 0 V${y + h} H${x} Z`, fill: c }));
    });
  } else if (kind === 'jasmine') {
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i / 5) * Math.PI * 2 * 0.72 - Math.PI * 0.36;
      const px = cx + Math.cos(a) * h * 0.2, py = cy + Math.sin(a) * h * 0.2;
      parts.push(el('ellipse', { id: uid('motif-petal'), cx: px, cy: py, rx: h * 0.1, ry: h * 0.15, transform: `rotate(${(a * 180) / Math.PI + 90} ${px} ${py})`, fill: colors.white }));
    }
    parts.push(el('path', { id: uid('motif-stem'), d: `M${cx} ${cy + h * 0.14} V${y + h}`, stroke: colors.green, 'stroke-width': 3 }));
    parts.push(circle(cx, cy, h * 0.06, { fill: colors.amber, name: 'motif-center' }));
  } else if (kind === 'bunting' || kind === 'picnic') {
    // event hero: concentric dotted rings around a sun, a dark bunting string with 3 flags, faint green hill + 2 dots
    parts.push(el('path', { id: uid('motif-bunting-string'), d: `M${x + w * 0.06} ${y + h * 0.14} q ${w * 0.44} ${h * 0.16} ${w * 0.88} 0`, stroke: colors.navy, 'stroke-width': 2.5, fill: 'none' }));
    [0.22, 0.5, 0.82].forEach((fx, i) => {
      const flagX = x + w * fx;
      parts.push(el('path', { id: uid('motif-flag'), d: `M${flagX - w * 0.025} ${y + h * 0.17} h${w * 0.05} l-${w * 0.025} ${h * 0.12} Z`, fill: [colors.coral, colors.teal, colors.pink][i] }));
    });
    parts.push(circle(cx, y + h * 0.46, h * 0.24, { fill: 'none', stroke: colors.coral, sw: 1, dash: '1 6', opacity: 0.7, name: 'motif-ring-outer' }));
    parts.push(circle(cx, y + h * 0.46, h * 0.16, { fill: colors.amber, name: 'motif-sun' }));
    parts.push(el('path', { id: uid('motif-hill'), d: `M${x} ${y + h * 0.82} q ${w * 0.5} -${h * 0.1} ${w} 0 V${y + h} H${x} Z`, fill: colors.green, opacity: 0.55 }));
    parts.push(circle(x + w * 0.4, y + h * 0.86, 4, { fill: colors.coral }));
    parts.push(circle(x + w * 0.55, y + h * 0.87, 4, { fill: colors.teal }));
  } else if (kind === 'rings' || kind === 'concert') {
    // dark navy event card: concentric orange rings + scattered white dots (stars)
    parts.push(rect(x, y, w, h, { fill: colors.navy, name: 'illustration-rings-bg' }));
    [0.3, 0.21, 0.12].forEach((r) => parts.push(circle(cx, cy, h * r, { fill: 'none', stroke: colors.amber, sw: 1.3, opacity: 0.7 })));
    parts.push(circle(cx, cy, h * 0.06, { fill: colors.amber }));
    [[0.18, 0.16], [0.82, 0.1], [0.14, 0.82], [0.86, 0.86]].forEach(([fx, fy]) => parts.push(circle(x + w * fx, y + h * fy, 2.4, { fill: colors.white, opacity: 0.8 })));
  } else if (kind === 'hands') {
    parts.push(el('path', { id: uid('motif-hand-l'), d: `M${x + w * 0.14} ${cy + h * 0.1} q ${w * 0.18} -${h * 0.26} ${w * 0.36} -${h * 0.06}`, stroke: colors.navy, 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none' }));
    parts.push(el('path', { id: uid('motif-hand-r'), d: `M${x + w * 0.86} ${cy + h * 0.1} q -${w * 0.18} -${h * 0.26} -${w * 0.36} -${h * 0.06}`, stroke: colors.coral, 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none' }));
    parts.push(circle(cx, cy - h * 0.02, h * 0.06, { fill: colors.amber, name: 'motif-spark' }));
  } else if (kind === 'oliveBranch') {
    // community "Moment" post media: a diagonal green olive branch with 3 dots (Tunisia-flag-coded)
    parts.push(el('path', { id: uid('motif-branch'), d: `M${x + w * 0.14} ${y + h * 0.86} L${x + w * 0.86} ${y + h * 0.16}`, stroke: colors.green, 'stroke-width': 3.5, 'stroke-linecap': 'round', fill: 'none' }));
    for (let i = 0; i < 5; i++) {
      const t = 0.22 + i * 0.14;
      const lx = x + w * (0.14 + t * 0.72), ly = y + h * (0.86 - t * 0.7);
      parts.push(el('ellipse', { id: uid('motif-olive-leaf'), cx: lx, cy: ly, rx: w * 0.045, ry: h * 0.075, transform: `rotate(-45 ${lx} ${ly})`, fill: colors.green }));
    }
    parts.push(circle(x + w * 0.42, y + h * 0.38, 6, { fill: colors.navy }));
    parts.push(circle(x + w * 0.58, y + h * 0.5, 6, { fill: colors.navy }));
    parts.push(circle(x + w * 0.66, y + h * 0.22, 6, { fill: colors.teal }));
  } else if (kind === 'couscous' || kind === 'food') {
    parts.push(el('path', { id: uid('motif-bowl'), d: `M${x + w * 0.18} ${y + h * 0.52} a${w * 0.32} ${w * 0.32} 0 0 0 ${w * 0.64} 0 Z`, fill: colors.coral }));
    [0.32, 0.48, 0.64].forEach((fx, i) => parts.push(circle(x + w * fx, y + h * 0.42, 5, { fill: [colors.amber, colors.green, colors.coralDeep][i] })));
    [0.4, 0.55].forEach((fx) => parts.push(line(x + w * fx, y + h * 0.18, x + w * fx - w * 0.03, y + h * 0.3, { stroke: colors.faint, sw: 2 })));
  } else if (kind === 'teapot') {
    parts.push(el('path', { id: uid('motif-teapot'), d: `M${x + w * 0.2} ${y + h * 0.5} q 0 ${h * 0.22} ${w * 0.3} ${h * 0.22} q ${w * 0.3} 0 ${w * 0.3} -${h * 0.22} Z`, fill: colors.blue }));
    parts.push(el('path', { id: uid('motif-spout'), d: `M${x + w * 0.16} ${y + h * 0.5} q -${w * 0.08} 0 -${w * 0.1} ${h * 0.06}`, stroke: colors.blue, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }));
    parts.push(circle(x + w * 0.5, y + h * 0.42, 5, { fill: colors.amber }));
    line(x + w * 0.45, y + h * 0.2, x + w * 0.42, y + h * 0.32, { stroke: colors.faint, sw: 2 });
  } else if (kind === 'ceramic') {
    [0.36, 0.6].forEach((fx, i) => {
      parts.push(el('path', { id: uid('motif-bowl2'), d: `M${x + w * (fx - 0.14)} ${y + h * 0.55} a${w * 0.14} ${w * 0.14} 0 0 0 ${w * 0.28} 0 Z`, fill: i === 0 ? colors.blue : colors.coral }));
      parts.push(el('path', { id: uid('motif-bowl-rim'), d: `M${x + w * (fx - 0.16)} ${y + h * 0.53} q ${w * 0.16} -${h * 0.04} ${w * 0.32} 0`, stroke: i === 0 ? colors.teal : colors.amber, 'stroke-width': 2.5, fill: 'none' }));
    });
  }
  return g(`media-${kind}`, parts);
}

module.exports = {
  colors, W, H, PAD, esc, idSafe, el, g, txt, para, wrap, tw, rect, circle, line,
  icon, logo, logoTile, statusBar, homeIndicator, backButton, circleButton, headerBar,
  chip, chipRow, button, avatar, pillBadge, field, sectionHeader, toggle, navBar,
  screen, board, motif, ICON_PATHS,
};
