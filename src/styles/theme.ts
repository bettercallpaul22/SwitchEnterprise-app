import { Dimensions } from 'react-native';

// Screen dimensions
const { width, height } = Dimensions.get('window');

// Spacing scale
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  xxxxl: 40,
};

// Typography scale
export const typography = {
  // Font sizes
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    xxxxl: 40,
  },
  
  // Font weights
  weights: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  
  // Line heights
  lineHeights: {
    xs: 16,
    sm: 20,
    md: 22,
    lg: 24,
    xl: 28,
    xxl: 32,
    xxxl: 40,
    xxxxl: 48,
  },
  
  // Letter spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },
};

// Colors
export const colors = {
  // Primary colors
  primary: {
    50: '#eef7ff',
    100: '#d9eaff',
    200: '#b8d6ff',
    300: '#8bbcff',
    400: '#5aa1ff',
    500: '#3b8cff', // Main primary
    600: '#2a77e6',
    700: '#1f5db3',
    800: '#184a8a',
    900: '#143c6b',
  },
  
  // Secondary colors
  secondary: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b', // Main secondary
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  
  // Accent colors
  accent: {
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b8cff',
  },
  
  // Neutral colors
  neutral: {
    white: '#ffffff',
    black: '#000000',
    transparent: 'transparent',
  },
  
  // Semantic colors
  semantic: {
    background: '#000000', // Dark blue background
    surface: '#ffffff',    // White cards/surfaces
    text: {
      primary: '#0f172a',    // Dark text
      secondary: '#64748b',  // Medium gray text
      muted: '#94a3b8',      // Light gray text
      inverse: '#ffffff',    // White text on dark backgrounds
    },
    border: '#e2e8f0',
    overlay: 'rgba(0, 0, 0, 0.5)',
  },
};

// Shadows
export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 6,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 12,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 20,
  },
};

// Border radius
export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  full: 9999,
};

// Breakpoints
export const breakpoints = {
  xs: 0,
  sm: 375,
  md: 768,
  lg: 1024,
  xl: 1280,
  xxl: 1536,
};

// Screen dimensions
export const screen = {
  width,
  height,
  isSmallDevice: width < breakpoints.md,
  isMediumDevice: width >= breakpoints.md && width < breakpoints.lg,
  isLargeDevice: width >= breakpoints.lg,
};

// Z-index values
export const zIndex = {
  base: 0,
  floating: 100,
  modal: 1000,
  overlay: 2000,
  toast: 3000,
};

// Animation durations
export const animations = {
  fast: 150,
  normal: 300,
  slow: 500,
};

// Theme export
export const theme = {
  spacing,
  typography,
  colors,
  shadows,
  borderRadius,
  breakpoints,
  screen,
  zIndex,
  animations,
};

export type Theme = typeof theme;