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

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 22,
  pill: 999,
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
} as const;

/** Consistent max content width so web preview reads as a phone. */
export const layout = {
  maxWidth: 430,
  touch: 44,
  buttonHeight: 52,
} as const;
