import { createTheme, ITheme, ISpacing } from '@fluentui/react';

export interface IExtendedTheme extends ITheme {
  spacing: IExtendedSpacing;
  animations: typeof animations;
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
    heading: 'proxima-nova, sans-serif',
    headingH3:
      '-apple-system, BlinkMacSystemFont, roboto, Helvetica, "Helvetica Neue", Arial, sans-serif',
    headingLight: 'roboto, "Helvetica Neue Light", "Arial Light", sans-serif',
    h1: 'proxima-nova, sans-serif',
    h2: 'roboto, "Helvetica Neue Light", "Arial Light", sans-serif',
    h3: '-apple-system, BlinkMacSystemFont, roboto, Helvetica, "Helvetica Neue", Arial, sans-serif',
    h4: '-apple-system, BlinkMacSystemFont, roboto, Helvetica, "Helvetica Neue", Arial, sans-serif',
    h5: '-apple-system, BlinkMacSystemFont, roboto, Helvetica, "Helvetica Neue", Arial, sans-serif',
    h6: 'roboto, "Helvetica Neue", Arial, sans-serif',
    p: 'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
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
      letterSpacing: '0.1px',
    },
    small: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(0.75rem, 1.5cqi, 0.75rem)',
      fontWeight: '400' as '400',
      fontVariationSettings: '"wght" 400, "wdth" 125, "slnt" 0',
      letterSpacing: '0.1px',
    },
    medium: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(1rem, 2cqi, 1rem)',
      fontWeight: '400' as '400',
      fontVariationSettings: '"wght" 400, "wdth" 125, "slnt" 0',
      letterSpacing: '0.1px',
    },
    mediumPlus: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(1.5rem, 3cqi, 1.5rem)',
      fontWeight: '500' as '500',
      fontVariationSettings: '"wght" 500, "wdth" 125, "slnt" 0',
      letterSpacing: '0.1px',
    },
    large: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(2rem, 4cqi, 2rem)',
      fontWeight: '600' as '600',
      fontVariationSettings: '"wght" 600, "wdth" 125, "slnt" 0',
      letterSpacing: '0.1px',
    },
    xLarge: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(3rem, 6cqi, 3rem)',
      fontWeight: '700' as '700',
      fontVariationSettings: '"wght" 700, "wdth" 125, "slnt" 0',
      letterSpacing: '0.1px',
    },
    xxLarge: {
      fontFamily:
        'Roboto Flex, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
      fontSize: 'clamp(4rem, 8cqi, 4rem)',
      fontWeight: '800' as '800',
      fontVariationSettings: '"wght" 800, "wdth" 125, "slnt" 0',
      letterSpacing: '0.1px',
    },
    h1: {
      fontFamily: 'proxima-nova, sans-serif',
      fontSize: 'clamp(4rem, 8cqi, 4rem)',
      fontWeight: '700' as '700',
      fontVariationSettings: '"wght" 700, "wdth" 125, "slnt" 0',
      letterSpacing: '0.1px',
      textShadow: 'var(--text-shadow-h1)',
      textTransform: 'uppercase',
    },
    h2: {
      fontFamily: 'roboto, "Helvetica Neue Light", "Arial Light", sans-serif',
      fontSize: 'clamp(2rem, 4cqi, 2rem)',
      fontWeight: '600' as '600',
      fontVariationSettings: '"wght" 600, "wdth" 125, "slnt" 0',
      letterSpacing: '0.1px',
      textShadow: 'var(--text-shadow-h2)',
      textTransform: 'lowercase',
    },
    h3: {
      fontFamily:
        '-apple-system, BlinkMacSystemFont, roboto, Helvetica, "Helvetica Neue", Arial, sans-serif',
      fontSize: 'clamp(1.5rem, 3cqi, 1.5rem)',
      fontWeight: '500' as '500',
      fontVariationSettings: '"wght" 500, "wdth" 125, "slnt" 0',
      letterSpacing: '0.1px',
      textShadow: 'var(--text-shadow-h3)',
      textTransform: 'lowercase',
    },
    h4: {
      fontFamily:
        '-apple-system, BlinkMacSystemFont, roboto, Helvetica, "Helvetica Neue", Arial, sans-serif',
      fontSize: 'clamp(1.25rem, 2.5cqi, 1.25rem)',
      fontWeight: '500' as '500',
      fontVariationSettings: '"wght" 500, "wdth" 125, "slnt" 0',
      letterSpacing: '0.1px',
      textShadow: 'var(--text-shadow-h4)',
      textTransform: 'lowercase',
    },
    h5: {
      fontFamily:
        '-apple-system, BlinkMacSystemFont, roboto, Helvetica, "Helvetica Neue", Arial, sans-serif',
      fontSize: 'clamp(1rem, 2cqi, 1rem)',
      fontWeight: '500' as '500',
      fontVariationSettings: '"wght" 500, "wdth" 125, "slnt" 0',
      letterSpacing: '0.1px',
      textShadow: 'var(--text-shadow-h5)',
      textTransform: 'lowercase',
    },
    h6: {
      fontFamily: 'roboto, "Helvetica Neue", Arial, sans-serif',
      fontSize: 'clamp(1rem, 2cqi, 1rem)',
      fontWeight: '500' as '500',
      fontVariationSettings: '"wght" 500, "wdth" 125, "slnt" 0',
      letterSpacing: '0.1px',
      textShadow: 'var(--text-shadow-h6)',
      textTransform: 'uppercase',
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
  textShadows: {
    h1: 'var(--text-shadow-h1)',
    h2: '1px 2px 3px rgba(0, 0, 0, 0.5)',
    h3: '1px 2px 2px rgba(0, 0, 0, 0.4)',
    h4: '1px 1px 2px rgba(0, 0, 0, 0.3)',
    h5: '1px 1px 1px rgba(0, 0, 0, 0.2)',
    h6: '0px 1px 1px rgba(0, 0, 0, 0.1)',
    light: '0px 3px 6px rgba(0, 0, 0, 0.5)',
    dark: '0px 3px 6px rgba(243, 243, 243, 0.5)',
    textLight: '1px 2px 3px rgba(0, 0, 0, 0.5)',
    text: '1px 2px 3px rgba(0, 0, 0, 0.9)',
    textBig: '2px 4px 4px rgba(0, 0, 0, 0.5)',
    card: '0px 3px 3px 0px rgba(0, 0, 0, 0.5)',
  },
  getFontVariationSettings: (
    weight: number = 400,
    width: number = 125,
    slant: number = 0
  ) => {
    return {
      fontVariationSettings: `'wght' ${weight}, 'wdth' ${width}, 'slnt' ${slant}`,
    };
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
    responsive?: ResponsiveTypographyProps;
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
    ...(options?.responsive && getResponsiveTypography(options.responsive)),
  };
};

// Light Theme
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
      messageText: '#f9a825',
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

// Dark Theme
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
      messageText: '#ffb74d',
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

// High Contrast Theme
export const highContrastTheme = {
  ...createTheme({
    palette: {
      themePrimary: '#0000FF', // Bright blue for primary actions
      themeSecondary: '#FF0000', // Bright red for secondary actions
      themeTertiary: '#00FF00', // Bright green for tertiary actions
      themeLight: '#FFFF00', // Bright yellow for light elements
      themeDark: '#000000', // Pure black for dark elements
      themeDarker: '#000000',
      themeLighter: '#FFFFFF', // Pure white for light elements
      themeLighterAlt: '#FFFFFF',
      neutralPrimary: '#FFFFFF', // White text on dark backgrounds
      neutralSecondary: '#00FFFF', // Cyan for secondary text
      neutralTertiary: '#FF00FF', // Magenta for tertiary text
      neutralTertiaryAlt: '#FFFFFF',
      neutralQuaternary: '#00FF00', // Bright green for quaternary elements
      neutralQuaternaryAlt: '#FF00FF', // Magenta for alt quaternary
      accent: '#FF0000', // Bright red for accents

      black: '#000000',
      white: '#FFFFFF',
      neutralLight: '#00FFFF', // Cyan for light neutral
      neutralLighter: '#FF00FF', // Magenta for lighter neutral
      neutralLighterAlt: '#FFFFFF',
    },
    semanticColors: {
      bodyText: '#FFFFFF',
      bodyBackground: '#000000',
      errorText: '#FF0000',
      errorBackground: '#000000',
      successText: '#00FF00',
      successBackground: '#000000',
      messageText: '#FFFF00',
      warningText: '#FFFF00',
      warningBackground: '#000000',
      link: '#0000FF',
      linkHovered: '#00FFFF',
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

// Color blind optimized themes
// Protanopia (Red-blind) Theme
export const protanopiaTheme = {
  ...createTheme({
    palette: {
      themePrimary: '#0044FF', // Blue shifted for red-blind
      themeSecondary: '#00AA00', // Green for secondary
      themeTertiary: '#FFAA00', // Yellow for tertiary
      themeLight: '#00FFFF', // Cyan for light elements
      themeDark: '#000000',
      themeDarker: '#000000',
      themeLighter: '#FFFFFF',
      themeLighterAlt: '#FFFFFF',
      neutralPrimary: '#FFFFFF',
      neutralSecondary: '#00FFFF', // Cyan for secondary text
      neutralTertiary: '#00AA00', // Green for tertiary text
      neutralTertiaryAlt: '#FFFFFF',
      neutralQuaternary: '#FFAA00', // Yellow for quaternary
      neutralQuaternaryAlt: '#00AA00', // Green for alt quaternary
      accent: '#0044FF', // Blue for accents

      black: '#000000',
      white: '#FFFFFF',
      neutralLight: '#00FFFF', // Cyan for light neutral
      neutralLighter: '#00AA00', // Green for lighter neutral
      neutralLighterAlt: '#FFFFFF',
    },
    semanticColors: {
      bodyText: '#FFFFFF',
      bodyBackground: '#000000',
      errorText: '#00AA00', // Green for errors
      errorBackground: '#000000',
      successText: '#00FFFF', // Cyan for success
      successBackground: '#000000',
      messageText: '#FFFF00', // Yellow for messages
      warningText: '#FFAA00', // Yellow for warnings
      warningBackground: '#000000',
      link: '#0044FF', // Blue for links
      linkHovered: '#00FFFF', // Cyan for hover
    },
    isInverted: true,
  }),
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

// Deuteranopia (Green-blind) Theme
export const deuteranopiaTheme = {
  ...createTheme({
    palette: {
      themePrimary: '#FF0000', // Red for primary
      themeSecondary: '#0000FF', // Blue for secondary
      themeTertiary: '#FF00FF', // Magenta for tertiary
      themeLight: '#00FFFF', // Cyan for light elements
      themeDark: '#000000',
      themeDarker: '#000000',
      themeLighter: '#FFFFFF',
      themeLighterAlt: '#FFFFFF',
      neutralPrimary: '#FFFFFF',
      neutralSecondary: '#00FFFF', // Cyan for secondary text
      neutralTertiary: '#0000FF', // Blue for tertiary text
      neutralTertiaryAlt: '#FFFFFF',
      neutralQuaternary: '#FF00FF', // Magenta for quaternary
      neutralQuaternaryAlt: '#0000FF', // Blue for alt quaternary
      accent: '#FF0000', // Red for accents

      black: '#000000',
      white: '#FFFFFF',
      neutralLight: '#00FFFF', // Cyan for light neutral
      neutralLighter: '#0000FF', // Blue for lighter neutral
      neutralLighterAlt: '#FFFFFF',
    },
    semanticColors: {
      bodyText: '#FFFFFF',
      bodyBackground: '#000000',
      errorText: '#FF0000', // Red for errors
      errorBackground: '#000000',
      successText: '#00FFFF', // Cyan for success
      successBackground: '#000000',
      messageText: '#FF00FF', // Magenta for warnings
      warningText: '#FF00FF', // Magenta for warnings
      warningBackground: '#000000',
      link: '#0000FF', // Blue for links
      linkHovered: '#00FFFF', // Cyan for hover
    },
    isInverted: true,
  }),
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

// Tritanopia (Blue-blind) Theme
export const tritanopiaTheme = {
  ...createTheme({
  palette: {
      themePrimary: '#FF0000', // Red for primary
      themeSecondary: '#00FF00', // Green for secondary
      themeTertiary: '#FF00FF', // Magenta for tertiary
      themeLight: '#FFFF00', // Yellow for light elements
      themeDark: '#000000',
      themeDarker: '#000000',
      themeLighter: '#FFFFFF',
      themeLighterAlt: '#FFFFFF',
      neutralPrimary: '#FFFFFF',
      neutralSecondary: '#00FF00', // Green for secondary text
      neutralTertiary: '#FF0000', // Red for tertiary text
      neutralTertiaryAlt: '#FFFFFF',
      neutralQuaternary: '#FF00FF', // Magenta for quaternary
      neutralQuaternaryAlt: '#FF0000', // Red for alt quaternary
      accent: '#00FF00', // Green for accents

      black: '#000000',
      white: '#FFFFFF',
      neutralLight: '#FFFF00', // Yellow for light neutral
      neutralLighter: '#FF0000', // Red for lighter neutral
      neutralLighterAlt: '#FFFFFF',
    },
    semanticColors: {
      bodyText: '#FFFFFF',
      bodyBackground: '#000000',
      errorText: '#FF0000', // Red for errors
      errorBackground: '#000000',
      successText: '#00FF00', // Green for success
      successBackground: '#000000',
      messageText: '#FFFF00', // Yellow for messages
      warningText: '#FFFF00', // Yellow for warnings
      warningBackground: '#000000',
      link: '#FF00FF', // Magenta for links
      linkHovered: '#FF0000', // Red for hover
    },
    isInverted: true,
  }),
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

// Theme validation type
export type ThemeValidation = {
  isValid: boolean;
  missingProperties: string[];
  invalidProperties: string[];
};

// Theme validation function
export const validateTheme = (theme: IExtendedTheme): ThemeValidation => {
  const requiredProperties = [
    'palette',
    'semanticColors',
    'spacing',
    'typography',
    'animations',
    'shadows',
    'gradients',
    'breakpoints',
    'mediaQueries',
  ];

  const missingProperties = requiredProperties.filter(
    (prop) => !(prop in theme)
  );

  const invalidProperties = requiredProperties.filter(
    (prop) => prop in theme && !theme[prop as keyof IExtendedTheme]
  );

  return {
    isValid: missingProperties.length === 0 && invalidProperties.length === 0,
    missingProperties,
    invalidProperties,
  };
};

// Theme switching utility
export const switchTheme = (
  currentTheme: IExtendedTheme,
  newTheme: IExtendedTheme
): IExtendedTheme => {
  const validation = validateTheme(newTheme);
  if (!validation.isValid) {
    console.warn('Invalid theme:', validation);
    return currentTheme;
  }
  return newTheme;
};

// Additional semantic color mappings for UI components
export const componentColors = {
  button: {
    primary: {
      background: 'var(--primary)',
      text: 'var(--neutral-primary)',
      hover: 'var(--neutral-light)',
      active: 'var(--neutral-lighter)',
    },
    secondary: {
      background: 'var(--secondary)',
      text: 'var(--neutral-primary)',
      hover: 'var(--neutral-light)',
      active: 'var(--neutral-lighter)',
    },
  },
  input: {
    background: 'var(--neutral-light)',
    text: 'var(--neutral-primary)',
    border: 'var(--neutral-tertiary)',
    focus: 'var(--primary)',
    placeholder: 'var(--neutral-tertiary)',
  },
  card: {
    background: 'var(--neutral-light)',
    border: 'var(--neutral-tertiary)',
    shadow: 'var(--shadow)',
  },
  modal: {
    background: 'var(--neutral-light)',
    overlay: 'var(--neutral-dark)',
    border: 'var(--neutral-tertiary)',
  },
  toast: {
    success: {
      background: 'var(--success)',
      text: 'var(--neutral-primary)',
    },
    error: {
      background: 'var(--error)',
      text: 'var(--neutral-primary)',
    },
    warning: {
      background: 'var(--warning)',
      text: 'var(--neutral-primary)',
    },
  },
};

// Example usage in styles
// export const getResponsiveStyles = (theme: IExtendedTheme, styles: any) => {
//   root: {
//     padding: responsiveValue(theme, {
//       padding: theme.spacing.m
//     }),
//   },
// };

// Theme types
export type ThemeMode =
  | 'light'
  | 'dark'
  | 'high-contrast'
  | 'protanopia'
  | 'deuteranopia'
  | 'tritanopia';

export type ReadingDirection = 'ltr' | 'rtl';
export type LayoutPreference = 'right-handed' | 'left-handed';

export type ThemeContextType = {
  theme: IExtendedTheme;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  setAccessibilityTheme: (mode: ThemeMode) => void;
  // New reading direction and layout preferences
  readingDirection: ReadingDirection;
  layoutPreference: LayoutPreference;
  setReadingDirection: (direction: ReadingDirection) => void;
  setLayoutPreference: (preference: LayoutPreference) => void;
  toggleReadingDirection: () => void;
  toggleLayoutPreference: () => void;
};

// Theme mapping
export const themeMap: Record<ThemeMode, IExtendedTheme> = {
  light: lightTheme,
  dark: darkTheme,
  'high-contrast': highContrastTheme,
  protanopia: protanopiaTheme,
  deuteranopia: deuteranopiaTheme,
  tritanopia: tritanopiaTheme,
};

// Theme persistence key
export const THEME_STORAGE_KEY = 'app-theme-mode';

// Theme utility functions
export const getInitialThemeMode = (): ThemeMode => {
  if (typeof window === 'undefined') return 'light';

  // Check localStorage
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode;
  if (savedTheme && themeMap[savedTheme]) return savedTheme;

  // Check system preference
  if (
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }

  return 'light';
};

export const applyThemeToDocument = (themeMode: ThemeMode) => {
  const root = document.documentElement;
  const theme = themeMap[themeMode];

  // Apply CSS variables
  Object.entries(theme.palette).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value);
  });

  // Apply semantic colors
  Object.entries(theme.semanticColors).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value);
  });

  // Store theme preference
  localStorage.setItem(THEME_STORAGE_KEY, themeMode);
};

export type ResponsiveTypographyProps = {
  xs?:
    | 'clamp'
    | 'clamp2'
    | 'clamp3'
    | 'clamp4'
    | 'clamp5'
    | 'clamp6'
    | 'clamp7'
    | 'clamp8';
  sm?:
    | 'clamp'
    | 'clamp2'
    | 'clamp3'
    | 'clamp4'
    | 'clamp5'
    | 'clamp6'
    | 'clamp7'
    | 'clamp8';
  md?:
    | 'clamp'
    | 'clamp2'
    | 'clamp3'
    | 'clamp4'
    | 'clamp5'
    | 'clamp6'
    | 'clamp7'
    | 'clamp8';
  lg?:
    | 'clamp'
    | 'clamp2'
    | 'clamp3'
    | 'clamp4'
    | 'clamp5'
    | 'clamp6'
    | 'clamp7'
    | 'clamp8';
  xl?:
    | 'clamp'
    | 'clamp2'
    | 'clamp3'
    | 'clamp4'
    | 'clamp5'
    | 'clamp6'
    | 'clamp7'
    | 'clamp8';
  xxl?:
    | 'clamp'
    | 'clamp2'
    | 'clamp3'
    | 'clamp4'
    | 'clamp5'
    | 'clamp6'
    | 'clamp7'
    | 'clamp8';
};

export const getResponsiveTypography = ({
  xs,
  sm,
  md,
  lg,
  xl,
  xxl,
}: ResponsiveTypographyProps) => {
  const styles: { [key: string]: any } = {};

  if (xs) {
    styles['@media (min-width: 0)'] = {
      fontSize: typography.fontSizes[xs],
    };
  }
  if (sm) {
    styles['@media (min-width: 576px)'] = {
      fontSize: typography.fontSizes[sm],
    };
  }
  if (md) {
    styles['@media (min-width: 768px)'] = {
      fontSize: typography.fontSizes[md],
    };
  }
  if (lg) {
    styles['@media (min-width: 1024px)'] = {
      fontSize: typography.fontSizes[lg],
    };
  }
  if (xl) {
    styles['@media (min-width: 1366px)'] = {
      fontSize: typography.fontSizes[xl],
    };
  }
  if (xxl) {
    styles['@media (min-width: 1920px)'] = {
      fontSize: typography.fontSizes[xxl],
    };
  }

  return styles;
};
