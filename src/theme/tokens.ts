/**
 * Tounsya design tokens.
 * Warm Mediterranean palette derived from the primary reference boards.
 */

export const colors = {
  // Backgrounds
  cream: '#FFF7E8',
  sand: '#F3E5CF',
  sandDeep: '#EAD9BC',
  white: '#FFFFFF',

  // Brand
  navy: '#102A43',
  navyDeep: '#0B1F33',
  blue: '#215F88',
  blueSoft: '#DCEAF2',
  teal: '#1FA6AE',
  tealDeep: '#15828A',
  tealSoft: '#D9F0F1',

  // Accents
  coral: '#EF5B4C',
  coralDeep: '#D94A3C',
  coralSoft: '#FCE3DF',
  pink: '#F2436B',
  pinkSoft: '#FBDDE5',
  amber: '#F2A93B',
  amberSoft: '#FBEBD1',
  green: '#2EAD67',
  greenSoft: '#DDF2E6',

  // Text
  ink: '#17232E',
  muted: '#6B737B',
  faint: '#9AA1A8',
  onDark: '#FFF7E8',
  onDarkMuted: 'rgba(255, 247, 232, 0.68)',

  // Lines & fields
  line: '#EADFC9',
  lineStrong: '#DCCDAF',
  field: '#FFFDF7',

  danger: '#D7402F',

  // --- Values sampled directly from the approved Figma exports -------------
  /** Hairline used on every card, field, sheet and the bottom nav. */
  border: '#EADFC9',
  /** Slightly warmer hairline used inside sheets. */
  borderSoft: '#E8D9BC',
  /** Sheet grab handle. */
  handle: '#D8C7A1',
  /** Secondary ink for supporting copy on cream. */
  slate: '#485560',
  /** Inactive navigation + placeholder ink. */
  steel: '#9AA1A8',
  /** Eyebrow red (BIENVENUE). */
  crimson: '#D42E3E',
  /** Per-module inks used by shortcut tiles and category chips. */
  ochre: '#8F6400',
  coralInk: '#D94A3C',
  tealInk: '#15828A',
  blueInk: '#215F88',
  pinkInk: '#F2436B',
  greenInk: '#2EAD67',
  /** Confirm button + selected row on the city sheet. */
  tealAction: '#4AAEB5',
  tealSelected: '#26A8B2',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
} as const;

/**
 * Corner radii measured off the approved frames. `chip`..`card` map to the
 * shapes the design actually uses; the older sm..xl names are kept so existing
 * screens keep compiling.
 */
export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 22,
  pill: 999,

  /** Category chips, badges, small pills — 22 tall. */
  chip: 11,
  /** Card thumbnails — 72x72. */
  thumb: 14,
  /** Shortcut tiles — 80x64. */
  tile: 16,
  /** Listing row cards — 350x96. */
  row: 18,
  /** Feature cards and the Offer/Request tiles. */
  card: 20,
  /** Bottom sheets. */
  sheet: 28,
} as const;

export const shadow = {
  card: {
    shadowColor: '#3A2E1A',
    shadowOpacity: 0.07,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  float: {
    shadowColor: '#3A2E1A',
    shadowOpacity: 0.16,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
} as const;

export const font = {
  /** Editorial serif for large headings */
  serif: 'Fraunces_600SemiBold',
  serifBold: 'Fraunces_700Bold',
  serifItalic: 'Fraunces_600SemiBold_Italic',
  /** UI sans */
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

/**
 * Type scale.
 *
 * The Figma export carries no font metadata — SVG and PDF text is outlined and
 * the .fig payload is opaque — so families and sizes were identified by
 * reproducing the exact glyph advance widths the exports draw (see
 * visual-qa/probe-fonts.mjs): Fraunces for display, Inter for UI, matching
 * within 2.3px worst-case across 16 sampled strings.
 *
 * Both families ship with the app as local TTFs via @expo-google-fonts and are
 * registered in app/_layout.tsx — nothing is fetched at runtime and there is no
 * system-font fallback.
 */
export const type = {
  display: { fontFamily: font.serif, fontSize: 32, lineHeight: 38, color: colors.ink },
  title: { fontFamily: font.serif, fontSize: 26, lineHeight: 32, color: colors.ink },
  heading: { fontFamily: font.serif, fontSize: 21, lineHeight: 27, color: colors.ink },
  subheading: { fontFamily: font.semibold, fontSize: 16, lineHeight: 22, color: colors.ink },
  body: { fontFamily: font.regular, fontSize: 15, lineHeight: 22, color: colors.ink },
  bodyMedium: { fontFamily: font.medium, fontSize: 15, lineHeight: 22, color: colors.ink },
  small: { fontFamily: font.regular, fontSize: 13, lineHeight: 18, color: colors.muted },
  smallMedium: { fontFamily: font.medium, fontSize: 13, lineHeight: 18, color: colors.muted },
  caption: { fontFamily: font.medium, fontSize: 12, lineHeight: 16, color: colors.muted },
  overline: {
    fontFamily: font.semibold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.2,
    textTransform: 'uppercase' as const,
    color: colors.muted,
  },

  // --- Roles measured off the approved frames ------------------------------
  /** Section pages: "Explore", "Community", "Events". */
  pageTitle: { fontFamily: font.serifBold, fontSize: 30, lineHeight: 38, color: colors.ink },
  /** Flow screens: "Enter the code", "Almost there!", "Create your account". */
  screenTitle: { fontFamily: font.serifBold, fontSize: 27, lineHeight: 33, color: colors.ink },
  /** Home greeting. */
  greeting: { fontFamily: font.serifBold, fontSize: 26, lineHeight: 32, color: colors.ink },
  /** In-page section headings: "Community", "Recommended near you". */
  sectionTitle: { fontFamily: font.serif, fontSize: 21.5, lineHeight: 27, color: colors.ink },
  /** Card titles and list-row headlines. */
  rowTitle: { fontFamily: font.semibold, fontSize: 15, lineHeight: 20, color: colors.ink },
  /** Supporting copy under a heading. */
  lede: { fontFamily: font.regular, fontSize: 14.5, lineHeight: 20, color: colors.muted },
  /** Row metadata: author, distance, time. */
  meta: { fontFamily: font.regular, fontSize: 12.5, lineHeight: 17, color: colors.muted },
  /** Inline text links: "View all", "Change". */
  link: { fontFamily: font.medium, fontSize: 12.5, lineHeight: 17, color: colors.blue },
  /** Field labels above inputs. */
  fieldLabel: {
    fontFamily: font.semibold, fontSize: 11, lineHeight: 14,
    letterSpacing: 0.8, color: colors.muted,
  },
  /** Category chips and badges — 22 tall. */
  chip: { fontFamily: font.semibold, fontSize: 10, lineHeight: 13 },
  /** Bottom-navigation labels. */
  navLabel: { fontFamily: font.medium, fontSize: 10, lineHeight: 13, color: colors.steel },
  /** Primary button label. */
  button: { fontFamily: font.semibold, fontSize: 16, lineHeight: 21 },
} as const;

/**
 * Icon sizes used by the approved frames. Every icon draws a constant 2px
 * stroke — `Icon` handles that automatically, do not pass strokeWidth.
 */
export const icon = {
  /** Inline with caption/meta text. */
  xs: 13,
  /** Card actions, chips, list rows. */
  sm: 16,
  /** Buttons, field affordances. */
  md: 18,
  /** Bottom navigation. */
  nav: 20,
  /** Circle buttons (back, filter, bell). */
  lg: 22,
} as const;

/** Consistent max content width so web preview reads as a phone. */
export const layout = {
  maxWidth: 430,
  touch: 44,
  buttonHeight: 52,
} as const;
