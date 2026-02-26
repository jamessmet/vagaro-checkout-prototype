// Vagaro Pro Checkout Prototype — Design Tokens (Redesign)

export const colors = {
  // Primary navy (replaces purple)
  brand: '#1A3F6F',
  brandDark: '#142F54',
  brandLight: '#EAF0F8',

  // Semantic
  background: '#F8F9FA',
  surface: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#374151',
  textTertiary: '#6B7280',
  textInverse: '#FFFFFF',
  separator: '#E5E7EB',
  border: '#E5E7EB',

  // States
  success: '#0F5132',
  successLight: '#D1FAE5',
  warning: '#C05621',
  warningLight: '#FEF3C7',
  danger: '#DC2626',
  dangerLight: '#FEE2E2',

  // Gold (loyalty/points)
  gold: '#D97706',
  goldLight: '#FEF3C7',

  // Special
  dark: '#0D1117',      // TapToPay screen bg
  backdrop: '#000000',
  sheetHandle: '#D1D1D6',

  // Pills
  pillBackground: '#F3F4F6',
  pillActiveBg: '#1A3F6F',
  pillActiveText: '#FFFFFF',
};

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
};

export const typography = {
  largeTitle: { fontSize: 34, fontWeight: '700' },
  title2:     { fontSize: 22, fontWeight: '700' },
  headline:   { fontSize: 17, fontWeight: '600' },
  body:       { fontSize: 17, fontWeight: '400' },
  subheadline:{ fontSize: 15, fontWeight: '400' },
  footnote:   { fontSize: 13, fontWeight: '400' },
  caption1:   { fontSize: 12, fontWeight: '400' },
};

export const touchTargets = {
  minimum:    44,
  standard:   48,
  primaryCTA: 56,
  customerCTA:80,
};

export const radii = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  pill: 100,
  full: 9999,
};

export const sheetConfig = {
  handleWidth:    36,
  handleHeight:   4,
  borderRadius:   20,
  closeDuration:  255,
};

export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 8,
  },
};
