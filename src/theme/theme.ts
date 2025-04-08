import { createTheme, ITheme, ISpacing } from '@fluentui/react';

export interface IExtendedTheme extends ITheme {
  spacing: IExtendedSpacing;
  zIndices: typeof zIndices;
  shadows: typeof shadows;
  gradients: typeof gradients;
  breakpoints: typeof breakpoints;
  mediaQueries: typeof mediaQueries;
  typography: typeof typography;
}

export interface IExtendedSpacing extends ISpacing {
  none: string;
  xxs: string;
  xs: string;
  s: string;
  m: string;
  l: string;
  xl: string;
  xxl: string;
  xxxl: string;
  xxxxl: string;
}

// Base font size for rem calculations (16px)
export const BASE_FONT_SIZE = 16;

// Breakpoints in pixels
export const breakpoints = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 1024,
  xl: 1366,
  xxl: 1920,
};

// Media queries
export const mediaQueries = {
  xs: `(min-width: ${breakpoints.xs}px) and (max-width: ${breakpoints.sm - 1}px)`,
  sm: `(min-width: ${breakpoints.sm}px) and (max-width: ${breakpoints.md - 1}px)`,
  md: `(min-width: ${breakpoints.md}px) and (max-width: ${breakpoints.lg - 1}px)`,
  lg: `(min-width: ${breakpoints.lg}px) and (max-width: ${breakpoints.xl - 1}px)`,
  xl: `(min-width: ${breakpoints.xl}px) and (max-width: ${breakpoints.xxl - 1}px)`,
  xxl: `(min-width: ${breakpoints.xxl}px)`,
};

// Spacing System in rems
export const spacing: IExtendedSpacing = {
  // Required ISpacing properties
  s2: '0.125rem',
  s1: '0.25rem',
  m: '0.5rem',
  l1: '1.25rem',
  l2: '2rem',

  // Our custom spacing system
  none: '0',
  xxs: '0.25rem',
  xs: '0.5rem',
  s: '0.75rem',
  l: '1.5rem',
  xl: '2rem',
  xxl: '2.5rem',
  xxxl: '3rem',
  xxxxl: '4rem',
};

// Z-index system
export const zIndices = {
  hide: -1,
  auto: 0,
  base: 1,
  above: 2,
  dropdown: 3,
  menu: 4,
  tooltip: 5,
  popover: 6,
  modal: 10,
  overlay: 11,
  toast: 16,
  max: 999,
};

// Border radius system
export const borderRadius = {
  none: '0',
  s: '0.25rem',
  m: '0.5rem',
  l: '1rem',
  xl: '2rem',

  container: {
    tiny: 'clamp(0.25rem, 0.5cqi, 0.25rem',
    small: 'clamp(0.5rem, 1cqi, 0.5rem)',
    medium: 'clamp(0.75rem, 1.5cqi, 0.75rem)',
    large: 'clamp(1rem, 2cqi, 1rem)',
    xlarge: 'clamp(1.5rem, 3cqi, 1.5rem)',
    xxlarge: 'clamp(2rem, 4cqi, 2rem)',
    huge: 'clamp(3rem, 6cqi, 3rem)',
    xhuge: 'clamp(4rem, 8cqi, 4rem)',

    // Use-case specific
    card: 'clamp(0.5rem, 1cqi, 0.5rem)',
    button: 'clamp(0.25rem, 0.5cqi, 0.25rem)',
    input: 'clamp(0.5rem, 1cqi, 0.5rem)',
    tooltip: 'clamp(0.25rem, 0.5cqi, 0.25rem)',
    tooltipArrow: 'clamp(0.25rem, 0.5cqi, 0.25rem)',
    hero: 'clamp(1.5rem, 3cqi, 1.5rem)',
    modal: 'clamp(2rem, 4cqi, 2rem)',
    toast: 'clamp(0.5rem, 1cqi, 0.5rem)',
    toastArrow: 'clamp(0.25rem, 0.5cqi, 0.25rem)',
    overlay: 'clamp(1rem, 2cqi, 1rem)',
    searchBox: 'clamp(0.5rem, 1cqi, 0.5rem)',
    searchBoxIcon: 'clamp(0.25rem, 0.5cqi, 0.25rem)',
  },
};

// Shadows
export const shadows = {
  none: 'none',
  s: '0 1px 3px rgba(0, 0, 0, 0.12)',
  m: '0 2px 6px rgba(0, 0, 0, 0.15)',
  l: '0 4px 12px rgba(0, 0, 0, 0.18)',
  xl: '0 8px 24px rgba(0, 0, 0, 0.24)',

  // Use-case specific
  card: '0 1px 3px rgba(0, 0, 0, 0.12)',
  button: '0 2px 6px rgba(0, 0, 0, 0.15)',
  input: '0 4px 12px rgba(0, 0, 0, 0.18)',
  tooltip: '0 8px 24px rgba(0, 0, 0, 0.24)',
  hero: '0 16px 48px rgba(0, 0, 0, 0.32)',
  modal: '0 32px 96px rgba(0, 0, 0, 0.4)',
  toast: '0 16px 48px rgba(0, 0, 0, 0.32)',
};

// Gradients
export const gradients = {
  // Radial gradients
  dark: {
    solid: '#2d2d2d',
    radial:
      'radial-gradient(104.89% 141.42% at 0% 0%, #525252 0%, #383838 69%, #343434 100%)',
    vignette: 'radial-gradient(transparent, #151515 99%)',
    linear:
      'linear-gradient(90deg, rgba(31, 31, 31, 1) 0%, rgba(47, 47, 47, 1) 89%, rgba(40, 40, 40, 1) 100%) no-repeat center',
  },
  light: {
    solid: '#fcfcfc',
    radial:
      'radial-gradient(104.89% 141.42% at 0% 0%, #d6d6d6 0%, #fff 36%, #d5d5d5 100%)',
    vignette: 'radial-gradient(transparent, #fcfcfc 99%)',
    linear:
      'linear-gradient(90deg, rgba(240, 240, 240, 1) 0%, rgba(255, 255, 255, 1) 15%, rgba(225, 225, 225, 1) 70%, rgba(210, 210, 210, 1) 100%) no-repeat center',
  },

  // Component-specific gradients
  components: {
    card: {
      dark: 'linear-gradient(135deg, rgba(31, 31, 31, 1) 0%, rgba(47, 47, 47, 1) 100%)',
      light:
        'linear-gradient(135deg, rgba(240, 240, 240, 1) 0%, rgba(255, 255, 255, 1) 100%)',
    },
    button: {
      dark: 'linear-gradient(90deg, rgba(31, 31, 31, 1) 0%, rgba(47, 47, 47, 1) 100%)',
      light:
        'linear-gradient(90deg, rgba(240, 240, 240, 1) 0%, rgba(255, 255, 255, 1) 100%)',
    },
    modal: {
      dark: 'radial-gradient(104.89% 141.42% at 0% 0%, #525252 0%, #383838 69%, #343434 100%)',
      light:
        'radial-gradient(104.89% 141.42% at 0% 0%, #d6d6d6 0%, #fff 36%, #d5d5d5 100%)',
    },
  },
};

// Typography configuration
export const typography = {
  fontFamilies: {
    base: 'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
    mono: 'Roboto Mono, monospace',
  },
  fontSizes: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '0.75rem',
    base: '1rem',
    lg: '1.25rem',
    xl: '1.5rem',
    xxl: '2rem',
    xxxl: '4rem',
    clamp: 'clamp(0.25rem, 0.5cqi, 0.25rem)',
    clamp2: 'clamp(0.5rem, 1cqi, 0.5rem)',
    clamp3: 'clamp(0.75rem, 1.5cqi, 0.75rem)',
    clamp4: 'clamp(1rem, 2cqi, 1rem)',
    clamp5: 'clamp(1.5rem, 3cqi, 1.5rem)',
    clamp6: 'clamp(2rem, 4cqi, 2rem)',
    clamp7: 'clamp(3rem, 6cqi, 3rem)',
    clamp8: 'clamp(4rem, 8cqi, 4rem)',
  },
  fontWeights: {
    thin: 100,
    extraLight: 200,
    light: 300,
    regular: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
    extraBold: 800,
    black: 900,
  },
  fontWidths: {
    ultraCondensed: 25,
    extraCondensed: 50,
    condensed: 75,
    semiCondensed: 100,
    normal: 125,
    semiExpanded: 150,
    expanded: 151,
  },
  fontSlants: {
    normal: 0,
    italic: -10,
  },
  fontFeatures: {
    condensed: { fontFeatureSettings: 'wght 500,wdth 125,slnt 0' },
    expanded: { fontFeatureSettings: 'wght 500,wdth 151,slnt 0' },
    italic: { fontFeatureSettings: 'wght 500,wdth 125,slnt 10' },
  },
  fonts: {
    tiny: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(0.25rem, 0.5cqi, 0.25rem)',
      fontWeight: '400' as '400',
      fontVariationSettings: '"wght" 400, "wdth" 125, "slnt" 0',
    },
    xSmall: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(0.5rem, 1cqi, 0.5rem)',
      fontWeight: '400' as '400',
      fontVariationSettings: '"wght" 400, "wdth" 125, "slnt" 0',
    },
    small: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(0.75rem, 1.5cqi, 0.75rem)',
      fontWeight: '400' as '400',
      fontVariationSettings: '"wght" 400, "wdth" 125, "slnt" 0',
    },
    medium: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(1rem, 2cqi, 1rem)',
      fontWeight: '400' as '400',
      fontVariationSettings: '"wght" 400, "wdth" 125, "slnt" 0',
    },
    mediumPlus: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(1.5rem, 3cqi, 1.5rem)',
      fontWeight: '500' as '500',
      fontVariationSettings: '"wght" 500, "wdth" 125, "slnt" 0',
    },
    large: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(2rem, 4cqi, 2rem)',
      fontWeight: '600' as '600',
      fontVariationSettings: '"wght" 600, "wdth" 125, "slnt" 0',
    },
    xLarge: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(3rem, 6cqi, 3rem)',
      fontWeight: '700' as '700',
      fontVariationSettings: '"wght" 700, "wdth" 125, "slnt" 0',
    },
    xxLarge: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(4rem, 8cqi, 4rem)',
      fontWeight: '800' as '800',
      fontVariationSettings: '"wght" 800, "wdth" 125, "slnt" 0',
    },
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  letterSpacing: {
    tight: '-0.025em',
    normal: '0.1px',
    wide: '0.025em',
    wider: '2px',
    widest: '0.375rem',
  },
};

// Font widths
export const fontWidths = {
  ultraCondensed: 25,
  extraCondensed: 50,
  condensed: 75,
  semiCondensed: 100,
  normal: 125,
  semiExpanded: 150,
  expanded: 151,
};

// Animation system
export const animations = {
  // Easing functions
  easing: {
    linear: 'linear',
    easeInOut: 'ease',
    easeOut: 'ease-in',
    easeIn: 'ease-out',
    sharp: 'ease-in-out',

    // Custom easing functions
    smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    spring: 'cubic-bezier(0.175, 0.885, 0.,32, 1.275)',
  },

  // Durations
  durations: {
    instant: '0ms',
    faster: '100ms',
    fast: '200ms',
    normal: '300ms',
    slow: '400ms',
    slower: '500ms',
    slowest: '700ms',
  },

  // Timing functions
  timingFunctions: {
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
  },

  // Common animations
  transitions: {
    fade: {
      enter: 'opacity 300ms ease-in-out',
      exit: 'opacity 200ms ease-in-out',
    },
    slide: {
      enter: 'transform 300ms ease-in-out',
      exit: 'transform 200ms ease-in-out',
    },
    scale: {
      enter: 'transform 300ms ease-in-out',
      exit: 'transform 200ms ease-in-out',
    },
    rotate: {
      enter: 'transform 300ms ease-in-out',
      exit: 'transform 200ms ease-in-out',
    },

    // custom component transitions
    button: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
    card: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
    modal: 'all 400ms cubic-bezier(0.4, 0, 0.2, 1)',
    toast: 'all 500ms cubic-bezier(0.4, 0, 0.2, 1)',
    tooltip: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
  },

  // Keyframe animations
  keyframes: {
    spin: '@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }',
    pulse:
      '@keyframes pulse { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }',
    bounce:
      '@keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }',
    fadeIn: '@keyframes fadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }',
    fadeOut: '@keyframes fadeOut { 0% { opacity: 1; } 100% { opacity: 0; } }',
    slideUp:
      '@keyframes slideUp { 0% { transform: translateY(100%); } 100% { transform: translateY(0); } }',
    slideDown:
      '@keyframes slideDown { 0% { transform: translateY(0); } 100% { transform: translateY(100%); } }',
    slideLeft:
      '@keyframes slideLeft { 0% { transform: translateX(100%); } 100% { transform: translateX(0); } }',
    slideRight:
      '@keyframes slideRight { 0% { transform: translateX(0); } 100% { transform: translateX(-100%); } }',
    slideIn:
      '@keyframes slideIn { 0% { transform: translateX(100%); } 100% { transform: translateX(0); } }',
    slideOut:
      '@keyframes slideOut { 0% { transform: translateX(0); } 100% { transform: translateX(-100%); } }',
    slideInUp:
      '@keyframes slideInUp { 0% { transform: translateY(100%); } 100% { transform: translateY(0); } }',
  },
};

// Helper function to use spacing in styles
export const useSpacing = (size: keyof typeof spacing) => spacing[size];

// Utility function for responsive values
export const responsiveValue = (
  theme: IExtendedTheme,
  values: {
    xs?: keyof typeof spacing;
    sm?: keyof typeof spacing;
    md?: keyof typeof spacing;
    lg?: keyof typeof spacing;
    xl?: keyof typeof spacing;
    xxl?: keyof typeof spacing;
  }
) => {
  const styles: any = {};

  if (values.xs) styles.xs = theme.spacing[values.xs];
  if (values.sm) styles.sm = theme.spacing[values.sm];
  if (values.md) styles.md = theme.spacing[values.md];
  if (values.lg) styles.lg = theme.spacing[values.lg];
  if (values.xl) styles.xl = theme.spacing[values.xl];
  if (values.xxl) styles.xxl = theme.spacing[values.xxl];

  return styles;
};

// Helper function to create typography styles with variants
export const getTypographyStyle = (
  scale: keyof typeof typography.fonts,
  variant: keyof typeof typography.fonts,
  options?: {
    features?: Array<keyof typeof typography.fontFeatures>;
    width?: keyof typeof typography.fontWidths;
    weight?: keyof typeof typography.fontWeights;
  }
) => {
  const baseStyle = typography.fonts[scale];
  const selectedFeatures =
    options?.features
      ?.map((feature) => typography.fontFeatures[feature].fontFeatureSettings)
      .join(', ') || '';

  return {
    ...baseStyle,
    ...(options?.width && {
      fontStretch: typography.fontWidths[options.width],
    }),
    ...(options?.weight && {
      fontWeight: typography.fontWeights[options.weight],
    }),
    ...(selectedFeatures && { fontFeatureSettings: selectedFeatures }),
  };
};

export const lightTheme = {
  ...createTheme({
    palette: {
      themePrimary: '#445f7e',
      themeSecondary: '#333',
      themeTertiary: '#738ba4',
      themeLight: '#3381a9',
      themeDark: '#000',
      themeDarker: '#444',
      themeLighter: '#fff',
      themeLighterAlt: '#aaa',
      neutralPrimary: '#333',
      neutralSecondary: '#445f7e',
      neutralTertiary: '#ddd',
      neutralTertiaryAlt: '#fff',
      neutralQuaternary: '#f9a825',
      neutralQuaternaryAlt: '#2e7d32',
      neutralDark: '#3d6bb3',
      neutralLight: '#f3f2f1',
    },
    semanticColors: {
      bodyText: '#333',
      bodyBackground: '#fff',
      errorText: 'rgba(211, 47, 47, 0.8)',
      errorBackground: '#fff',
      successText: '#2e7d32',
      successBackground: '#fff',
      warningText: '#f9a825',
      warningBackground: '#fff',
      link: '#3d6bb3',
      linkHovered: '#3d6bb3',
    },
    isInverted: false,
  }),
  // Custom properties
  spacing,
  zIndices,
  shadows,
  gradients,
  breakpoints,
  mediaQueries,
  typography,
  animations,
  getTypographyStyle,
  responsiveValue,
} as IExtendedTheme;

export const darkTheme = {
  ...createTheme({
    palette: {
      themePrimary: '#8ba4c7',
      themeSecondary: '#e0e0e0',
      themeTertiary: '#90a4ae',
      themeLight: '#4fc3f7',
      themeDark: '#000',
      themeDarker: '#444',
      themeLighter: '#fff',
      themeLighterAlt: '#aaa',
      neutralPrimary: '#e0e0e0',
      neutralSecondary: '#b0bec5',
      neutralTertiary: '#ddd',
      neutralTertiaryAlt: '#fff',
      neutralQuaternary: '#ffb74d',
      neutralQuaternaryAlt: '#4caf50',
      neutralDark: '#64b5f6',
      neutralLight: '#ef5350',
    },
    semanticColors: {
      bodyText: '#e0e0e0',
      bodyBackground: '#1a1a1a',
      errorText: '#ef5350',
      errorBackground: '#1a1a1a',
      successText: '#4caf50',
      successBackground: '#1a1a1a',
      warningText: '#ffb74d',
      warningBackground: '#1a1a1a',
      link: '#64b5f6',
      linkHovered: '#64b5f6',
    },
    isInverted: true,
  }),
  // Custom properties
  spacing,
  zIndices,
  shadows,
  gradients,
  breakpoints,
  mediaQueries,
  typography,
  animations,
  getTypographyStyle,
  responsiveValue,
} as IExtendedTheme;

// Example usage in styles
// export const getResponsiveStyles = (theme: IExtendedTheme, styles: any) => {
//   root: {
//     padding: responsiveValue(theme, {
//       padding: theme.spacing.m
//     }),
//   },
// };
