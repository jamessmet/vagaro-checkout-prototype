// Vagaro Pro Checkout Prototype — Design Tokens

export const colors = {
  brand: '#7B2FBE',
  brandDark: '#5A1F9A',
  brandLight: '#E8D5F7',
  background: '#F2F2F7',
  surface: '#FFFFFF',
  textPrimary: '#1C1C1E',
  textSecondary: '#3C3C43',
  textTertiary: '#8E8E93',
  textInverse: '#FFFFFF',
  separator: '#C6C6C8',
  border: '#E5E5EA',
  success: '#34C759',
  successLight: '#E9F9EE',
  destructive: '#FF3B30',
  pillBackground: '#EFEFEF',
  pillActiveBg: '#7B2FBE',
  pillActiveText: '#FFFFFF',
  sheetHandle: '#D1D1D6',
  backdrop: '#000000',
  nfcRing: '#7B2FBE',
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
  title2: { fontSize: 22, fontWeight: '700' },
  headline: { fontSize: 17, fontWeight: '600' },
  body: { fontSize: 17, fontWeight: '400' },
  subheadline: { fontSize: 15, fontWeight: '400' },
  footnote: { fontSize: 13, fontWeight: '400' },
  caption1: { fontSize: 12, fontWeight: '400' },
  // fontFamily intentionally undefined → forces system font (SF Pro on iOS)
};

export const touchTargets = {
  minimum: 44,
  standard: 48,
  primaryCTA: 56,
  customerCTA: 80,
};

export const radii = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 100,
  full: 9999,
};

export const sheetConfig = {
  handleWidth: 36,
  handleHeight: 4,
  borderRadius: 20,
  animationDuration: 300,
  closeDuration: 255,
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
