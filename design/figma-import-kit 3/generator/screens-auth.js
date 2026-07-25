/** 04 — Onboarding & Authentication screens */
const K = require('./kit');
const { colors, W, H, PAD, g, txt, rect, circle, line, icon, logo, logoTile, button, field, screen, homeIndicator } = K;
const CW = W - PAD * 2;

const S = {};

// 01 · Splash ---------------------------------------------------------------
S['01-splash'] = () => screen('splash', [
  rect(0, 0, W, H, { fill: colors.navyDeep, name: 'splash-bg' }),
  logoTile((W - 120) / 2, 300, 120),
  txt(W / 2, 470, 'Tounsya', { f: 'serif', size: 40, color: colors.onDark, anchor: 'middle', name: 'wordmark' }),
  txt(W / 2, 500, 'The Tunisian community, wherever you are', { size: 14, color: colors.onDarkMuted, anchor: 'middle', name: 'tagline' }),
  homeIndicator(true),
], { bg: colors.navyDeep, dark: true });

// 02 · Welcome --------------------------------------------------------------
S['02-welcome'] = () => screen('welcome', [
  rect(0, 0, W, H, { fill: colors.navyDeep, name: 'welcome-bg' }),
  logoTile((W - 88) / 2, 150, 88),
  txt(W / 2, 320, 'Ahla bik!', { f: 'serif', size: 34, color: colors.onDark, anchor: 'middle', name: 'welcome-title' }),
  txt(W / 2, 352, 'Offer a hand, or find one —', { size: 15, color: colors.onDarkMuted, anchor: 'middle' }),
  txt(W / 2, 374, 'Tunisians helping Tunisians, worldwide.', { size: 15, color: colors.onDarkMuted, anchor: 'middle' }),
  // route illustration: Tunisia → world
  g('routes-illustration', [
    circle(W / 2, 480, 7, { fill: '#CE1126', name: 'tunisia-dot' }),
    ...[[-120, -46], [-70, -84], [66, -70], [120, -30]].map(([dx, dy], i) => [
      K.el('path', { id: `route-${i}`, d: `M${W / 2} 480 q ${dx / 2} ${dy - 30} ${dx} ${dy}`, stroke: '#CE1126', 'stroke-width': 2, fill: 'none', opacity: 0.7, 'stroke-dasharray': '1 7', 'stroke-linecap': 'round' }),
      circle(W / 2 + dx, 480 + dy, 4, { fill: colors.onDark, opacity: 0.9, name: 'city-dot' }),
    ].join('')),
  ]),
  button(PAD, 660, CW, 'Get started', { variant: 'coral' }),
  button(PAD, 724, CW, 'I already have an account', { variant: 'ghost' }),
  homeIndicator(true),
], { bg: colors.navyDeep, dark: true });

// 03 · Onboarding -----------------------------------------------------------
S['03-onboarding'] = () => screen('onboarding', [
  g('skip', [txt(W - PAD, 80, 'Skip', { f: 'medium', size: 14, color: colors.muted, anchor: 'end' })]),
  K.motif('hands', PAD, 150, CW, 210, colors.sand),
  txt(W / 2, 430, 'Offer a hand', { f: 'serif', size: 30, anchor: 'middle', name: 'onboarding-title' }),
  txt(W / 2, 464, 'Post an OFFER when you can help, a REQUEST', { size: 15, color: colors.muted, anchor: 'middle' }),
  txt(W / 2, 486, 'when you need one. The community answers.', { size: 15, color: colors.muted, anchor: 'middle' }),
  g('page-dots', [0, 1, 2].map((i) => circle(W / 2 - 20 + i * 20, 540, i === 0 ? 5 : 4, { fill: i === 0 ? colors.coral : colors.lineStrong }))),
  button(PAD, 700, CW, 'Next', { variant: 'primary' }),
  homeIndicator(),
]);

// 04 · Phone sign in ---------------------------------------------------------
S['04-signin'] = () => screen('signin', [
  K.backButton(),
  logo(PAD, 130, 84),
  txt(PAD, 240, 'Ahla! Sign in to continue', { f: 'serif', size: 28, name: 'signin-title' }),
  txt(PAD, 270, 'We use your phone number so the community', { size: 14, color: colors.muted }),
  txt(PAD, 290, 'stays real — and to find help near you.', { size: 14, color: colors.muted }),
  // phone field with country code
  g('phone-field', [
    txt(PAD + 2, 340, 'PHONE NUMBER', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    rect(PAD, 352, 92, 52, { r: 14, fill: colors.field, stroke: colors.line, sw: 1.3, name: 'country-code' }),
    txt(PAD + 16, 384, '🇫🇷 +33', { size: 15 }),
    rect(PAD + 100, 352, CW - 100, 52, { r: 14, fill: colors.field, stroke: colors.line, sw: 1.3, name: 'phone-input' }),
    txt(PAD + 116, 384, '6 12 34 56 78', { size: 15, color: colors.faint }),
  ]),
  button(PAD, 430, CW, 'Send verification code', { variant: 'coral' }),
  g('divider', [
    line(PAD, 520, W / 2 - 24, 520), line(W / 2 + 24, 520, W - PAD, 520),
    txt(W / 2, 525, 'or', { size: 13, color: colors.faint, anchor: 'middle' }),
  ]),
  button(PAD, 548, CW, 'Continue with WhatsApp', { variant: 'secondary', iconName: 'message' }),
  txt(W / 2, 780, 'By continuing you accept our Terms & Privacy Policy.', { size: 12, color: colors.faint, anchor: 'middle' }),
  homeIndicator(),
]);

// 05 · Register -------------------------------------------------------------
S['05-register'] = () => screen('register', [
  K.backButton(),
  txt(PAD, 160, 'Create your account', { f: 'serif', size: 28, name: 'register-title' }),
  txt(PAD, 190, 'Phone-first — your number is your key.', { size: 14, color: colors.muted }),
  field(PAD, 220, CW, { label: 'Full name', placeholder: 'e.g. Amina Trabelsi' }).node,
  g('phone-field', [
    txt(PAD + 2, 320, 'PHONE NUMBER', { f: 'semibold', size: 11, color: colors.muted, ls: 1.2 }),
    rect(PAD, 332, 92, 52, { r: 14, fill: colors.field, stroke: colors.line, sw: 1.3 }),
    txt(PAD + 16, 364, '🇫🇷 +33', { size: 15 }),
    rect(PAD + 100, 332, CW - 100, 52, { r: 14, fill: colors.field, stroke: colors.line, sw: 1.3 }),
    txt(PAD + 116, 364, '6 12 34 56 78', { size: 15, color: colors.faint }),
  ]),
  g('why-phone', [
    rect(PAD, 410, CW, 64, { r: 14, fill: colors.tealSoft, name: 'note-bg' }),
    icon('shield', PAD + 14, 428, 18, colors.tealDeep),
    txt(PAD + 44, 434, 'Why phone? It keeps profiles real and lets us', { size: 12.5, color: colors.tealDeep }),
    txt(PAD + 44, 452, 'detect your location for nearby help.', { size: 12.5, color: colors.tealDeep }),
  ]),
  button(PAD, 510, CW, 'Continue', { variant: 'coral' }),
  txt(W / 2, 600, 'Already a member?  Sign in', { f: 'medium', size: 14, color: colors.blue, anchor: 'middle' }),
  homeIndicator(),
]);

// 06 · OTP ------------------------------------------------------------------
S['06-otp'] = () => screen('otp', [
  K.backButton(),
  txt(PAD, 160, 'Enter the code', { f: 'serif', size: 28, name: 'otp-title' }),
  txt(PAD, 190, 'We sent a 4-digit code to +33 6 12 34 56 78', { size: 14, color: colors.muted }),
  g('otp-boxes', [0, 1, 2, 3].map((i) => {
    const bw = 72, gap = (CW - bw * 4) / 3;
    const x = PAD + i * (bw + gap);
    return g(`otp-${i}`, [
      rect(x, 230, bw, 76, { r: 16, fill: colors.field, stroke: i === 2 ? colors.teal : colors.line, sw: i === 2 ? 2 : 1.3, name: 'otp-box' }),
      i < 2 ? txt(x + bw / 2, 280, String([7, 3][i]), { f: 'serif', size: 30, anchor: 'middle' }) : '',
      i === 2 ? rect(x + bw / 2 - 1, 250, 2, 36, { fill: colors.teal, name: 'caret' }) : '',
    ]);
  })),
  txt(W / 2, 360, 'Resend code in 0:24', { f: 'medium', size: 14, color: colors.muted, anchor: 'middle' }),
  button(PAD, 410, CW, 'Verify', { variant: 'coral' }),
  homeIndicator(),
]);

// 07 · Location -------------------------------------------------------------
S['07-location'] = () => screen('location', [
  K.backButton(),
  g('map-illustration', [
    rect(PAD, 140, CW, 220, { r: 22, fill: colors.blueSoft, name: 'map-bg' }),
    line(PAD, 200, W - PAD, 214, { stroke: colors.white, sw: 3 }),
    line(PAD + 60, 140, PAD + 90, 360, { stroke: colors.white, sw: 3 }),
    line(PAD + 200, 140, PAD + 170, 360, { stroke: colors.white, sw: 3 }),
    circle(W / 2, 250, 34, { fill: 'rgba(239,91,76,0.2)', name: 'pin-halo' }),
    icon('mapPin', W / 2 - 14, 222, 28, colors.coral, 2),
  ]),
  txt(PAD, 430, 'Where are you right now?', { f: 'serif', size: 26, name: 'location-title' }),
  txt(PAD, 462, 'Tounsya shows offers, events and travelers near', { size: 14.5, color: colors.muted }),
  txt(PAD, 484, 'you first. You can change city anytime.', { size: 14.5, color: colors.muted }),
  button(PAD, 530, CW, 'Use my current location', { variant: 'primary', iconName: 'mapPin' }),
  button(PAD, 594, CW, 'Choose a city manually', { variant: 'secondary' }),
  homeIndicator(),
]);

// 08 · Profile setup ---------------------------------------------------------
S['08-profile-setup'] = () => {
  const f1 = field(PAD, 320, CW, { label: 'First name', value: 'Amina' });
  const f2 = field(PAD, 410, CW, { label: 'City', value: 'Paris, France' });
  return screen('profile-setup', [
    K.backButton(),
    txt(PAD, 160, 'Almost there!', { f: 'serif', size: 28, name: 'setup-title' }),
    txt(PAD, 190, 'A friendly profile helps neighbours trust you.', { size: 14, color: colors.muted }),
    g('avatar-picker', [
      circle(W / 2, 260, 44, { fill: colors.navy, name: 'avatar-bg' }),
      txt(W / 2, 274, 'A', { f: 'serif', size: 36, color: colors.white, anchor: 'middle' }),
      circle(W / 2 + 32, 292, 15, { fill: colors.coral, name: 'avatar-edit-bg' }),
      icon('camera', W / 2 + 24, 284, 16, colors.white),
    ]),
    f1.node, f2.node,
    button(PAD, 520, CW, 'Start exploring', { variant: 'coral' }),
    txt(W / 2, 596, 'You can verify your identity later for a badge.', { size: 12.5, color: colors.faint, anchor: 'middle' }),
    homeIndicator(),
  ]);
};

module.exports = S;
