import { IExtendedTheme } from '../theme';

/**
 * Blog-specific typography utilities for the unified content page
 * These styles enhance readability without modifying the main theme.ts file
 */

export interface BlogTypographyStyles {
  h1: React.CSSProperties;
  h2: React.CSSProperties;
  h3: React.CSSProperties;
  h4: React.CSSProperties;
  h5: React.CSSProperties;
  h6: React.CSSProperties;
  paragraph: React.CSSProperties;
  blockquote: React.CSSProperties;
  code: React.CSSProperties;
  pre: React.CSSProperties;
  list: React.CSSProperties;
  listItem: React.CSSProperties;
  link: React.CSSProperties;
  strong: React.CSSProperties;
  em: React.CSSProperties;
}

/**
 * Creates blog-specific typography styles that enhance readability
 * while maintaining consistency with the existing theme
 */
export const createBlogTypographyStyles = (
  theme: IExtendedTheme
): BlogTypographyStyles => {
  const isMobile = window.innerWidth <= theme.breakpoints.md;

  return {
    h1: {
      fontFamily: theme.typography.fontFamilies.h1,
      fontSize: isMobile
        ? 'clamp(1.75rem, 5cqi, 2.25rem)'
        : 'clamp(2.25rem, 6cqi, 3rem)',
      fontWeight: theme.typography.fontWeights.bold,
      lineHeight: theme.typography.lineHeights.tight,
      color: theme.palette.themePrimary,
      marginTop: isMobile ? theme.spacing.xl : theme.spacing.xxl,
      marginBottom: isMobile ? theme.spacing.m : theme.spacing.l,
      fontVariationSettings: '"wght" 700, "wdth" 100, "slnt" 0',
      letterSpacing: theme.typography.letterSpacing.normal,
    },
    h2: {
      fontFamily: theme.typography.fontFamilies.h2,
      fontSize: isMobile
        ? 'clamp(1.5rem, 4cqi, 1.875rem)'
        : 'clamp(1.875rem, 5cqi, 2.5rem)',
      fontWeight: theme.typography.fontWeights.semiBold,
      lineHeight: theme.typography.lineHeights.tight,
      color: theme.palette.themePrimary,
      marginTop: isMobile ? theme.spacing.l : theme.spacing.xl,
      marginBottom: isMobile ? theme.spacing.s : theme.spacing.m,
      fontVariationSettings: '"wght" 600, "wdth" 100, "slnt" 0',
      letterSpacing: theme.typography.letterSpacing.normal,
    },
    h3: {
      fontFamily: theme.typography.fontFamilies.h3,
      fontSize: isMobile
        ? 'clamp(1.25rem, 3.5cqi, 1.5rem)'
        : 'clamp(1.5rem, 4cqi, 2rem)',
      fontWeight: theme.typography.fontWeights.medium,
      lineHeight: theme.typography.lineHeights.tight,
      color: theme.palette.neutralPrimary,
      marginTop: isMobile ? theme.spacing.m : theme.spacing.l,
      marginBottom: isMobile ? theme.spacing.xs : theme.spacing.s,
      fontVariationSettings: '"wght" 500, "wdth" 100, "slnt" 0',
      letterSpacing: theme.typography.letterSpacing.normal,
    },
    h4: {
      fontFamily: theme.typography.fontFamilies.h4,
      fontSize: isMobile
        ? 'clamp(1.125rem, 3cqi, 1.25rem)'
        : 'clamp(1.25rem, 3.5cqi, 1.5rem)',
      fontWeight: theme.typography.fontWeights.medium,
      lineHeight: theme.typography.lineHeights.normal,
      color: theme.palette.neutralPrimary,
      marginTop: isMobile ? theme.spacing.s : theme.spacing.m,
      marginBottom: isMobile ? theme.spacing.xs : theme.spacing.s,
      fontVariationSettings: '"wght" 500, "wdth" 100, "slnt" 0',
      letterSpacing: theme.typography.letterSpacing.normal,
    },
    h5: {
      fontFamily: theme.typography.fontFamilies.h5,
      fontSize: isMobile
        ? 'clamp(1rem, 2.5cqi, 1.125rem)'
        : 'clamp(1.125rem, 3cqi, 1.25rem)',
      fontWeight: theme.typography.fontWeights.medium,
      lineHeight: theme.typography.lineHeights.normal,
      color: theme.palette.neutralSecondary,
      marginTop: isMobile ? theme.spacing.s : theme.spacing.m,
      marginBottom: isMobile ? theme.spacing.xxs : theme.spacing.xs,
      fontVariationSettings: '"wght" 500, "wdth" 100, "slnt" 0',
      letterSpacing: theme.typography.letterSpacing.normal,
    },
    h6: {
      fontFamily: theme.typography.fontFamilies.h6,
      fontSize: isMobile
        ? 'clamp(0.875rem, 2cqi, 1rem)'
        : 'clamp(1rem, 2.5cqi, 1.125rem)',
      fontWeight: theme.typography.fontWeights.semiBold,
      lineHeight: theme.typography.lineHeights.normal,
      color: theme.palette.neutralSecondary,
      marginTop: isMobile ? theme.spacing.s : theme.spacing.m,
      marginBottom: isMobile ? theme.spacing.xxs : theme.spacing.xs,
      fontVariationSettings: '"wght" 600, "wdth" 100, "slnt" 0',
      letterSpacing: theme.typography.letterSpacing.wide,
      textTransform: 'uppercase' as const,
    },
    paragraph: {
      fontFamily: theme.typography.fontFamilies.p,
      fontSize: isMobile
        ? 'clamp(1rem, 2.5cqi, 1.125rem)'
        : 'clamp(1.125rem, 2.75cqi, 1.25rem)',
      fontWeight: theme.typography.fontWeights.regular,
      lineHeight: theme.typography.lineHeights.relaxed,
      color: theme.palette.neutralPrimary,
      marginBottom: isMobile ? theme.spacing.m : theme.spacing.l,
      fontVariationSettings: '"wght" 400, "wdth" 100, "slnt" 0',
      letterSpacing: theme.typography.letterSpacing.normal,
    },
    blockquote: {
      fontFamily: theme.typography.fontFamilies.p,
      fontSize: isMobile
        ? 'clamp(1.125rem, 2.75cqi, 1.25rem)'
        : 'clamp(1.25rem, 3cqi, 1.375rem)',
      fontWeight: theme.typography.fontWeights.regular,
      lineHeight: theme.typography.lineHeights.relaxed,
      color: theme.palette.neutralSecondary,
      marginTop: isMobile ? theme.spacing.m : theme.spacing.l,
      marginBottom: isMobile ? theme.spacing.m : theme.spacing.l,
      marginLeft: isMobile ? theme.spacing.m : theme.spacing.xl,
      paddingLeft: isMobile ? theme.spacing.m : theme.spacing.l,
      borderLeft: `4px solid ${theme.palette.themeTertiary}`,
      fontStyle: 'italic',
      fontVariationSettings: '"wght" 400, "wdth" 100, "slnt" -5',
    },
    code: {
      fontFamily: theme.typography.fontFamilies.mono,
      fontSize: isMobile
        ? 'clamp(0.875rem, 2cqi, 0.9375rem)'
        : 'clamp(0.9375rem, 2.25cqi, 1rem)',
      fontWeight: theme.typography.fontWeights.regular,
      lineHeight: theme.typography.lineHeights.normal,
      color: theme.palette.neutralPrimary,
      backgroundColor: theme.palette.neutralLighter,
      padding: '0.125rem 0.25rem',
      borderRadius: theme.borderRadius.s,
      border: `1px solid ${theme.palette.neutralTertiaryAlt}`,
    },
    pre: {
      fontFamily: theme.typography.fontFamilies.mono,
      fontSize: isMobile
        ? 'clamp(0.875rem, 2cqi, 0.9375rem)'
        : 'clamp(0.9375rem, 2.25cqi, 1rem)',
      fontWeight: theme.typography.fontWeights.regular,
      lineHeight: theme.typography.lineHeights.normal,
      color: theme.palette.neutralPrimary,
      backgroundColor: theme.palette.neutralLighter,
      padding: isMobile ? theme.spacing.s : theme.spacing.m,
      borderRadius: theme.borderRadius.m,
      border: `1px solid ${theme.palette.neutralTertiaryAlt}`,
      overflow: 'auto',
      marginTop: isMobile ? theme.spacing.s : theme.spacing.m,
      marginBottom: isMobile ? theme.spacing.m : theme.spacing.l,
    },
    list: {
      fontFamily: theme.typography.fontFamilies.p,
      fontSize: isMobile
        ? 'clamp(1rem, 2.5cqi, 1.125rem)'
        : 'clamp(1.125rem, 2.75cqi, 1.25rem)',
      fontWeight: theme.typography.fontWeights.regular,
      lineHeight: theme.typography.lineHeights.relaxed,
      color: theme.palette.neutralPrimary,
      marginBottom: isMobile ? theme.spacing.m : theme.spacing.l,
      paddingLeft: isMobile ? theme.spacing.l : theme.spacing.xl,
      fontVariationSettings: '"wght" 400, "wdth" 100, "slnt" 0',
    },
    listItem: {
      marginBottom: isMobile ? theme.spacing.xs : theme.spacing.s,
    },
    link: {
      color: theme.semanticColors.link,
      textDecoration: 'underline',
      fontWeight: theme.typography.fontWeights.medium,
      transition: 'color 0.2s ease-in-out',
    },
    strong: {
      fontWeight: theme.typography.fontWeights.semiBold,
      fontVariationSettings: '"wght" 600, "wdth" 100, "slnt" 0',
    },
    em: {
      fontStyle: 'italic',
      fontVariationSettings: '"wght" 400, "wdth" 100, "slnt" -5',
    },
  };
};

/**
 * Gets responsive spacing based on device type
 */
export const getResponsiveContentSpacing = (theme: IExtendedTheme) => {
  const isMobile = window.innerWidth <= 768;

  return {
    articlePadding: isMobile ? theme.spacing.m : theme.spacing.xl,
    sectionSpacing: isMobile ? theme.spacing.l : theme.spacing.xxl,
    paragraphSpacing: isMobile ? theme.spacing.m : theme.spacing.l,
    headingSpacing: isMobile ? theme.spacing.s : theme.spacing.m,
  };
};

/**
 * Content container styles for better typography presentation
 */
export const createContentContainerStyles = (
  theme: IExtendedTheme
): React.CSSProperties => {
  const isMobile = window.innerWidth <= 768;
  const isTablet = window.innerWidth <= 1024;

  return {
    maxWidth: isMobile ? '100%' : isTablet ? '700px' : '900px',
    margin: '0 auto',
    padding: isMobile ? theme.spacing.m : `${theme.spacing.xl} 0`,
    lineHeight: theme.typography.lineHeights.relaxed,

    // Better text rendering
    textRendering: 'optimizeLegibility',
    WebkitFontSmoothing: 'antialiased',
    MozOsxFontSmoothing: 'grayscale',

    // Improved readability - prevent word breaks and hyphens
    wordBreak: 'normal',
    overflowWrap: 'anywhere', // Ensures text wraps only between words when possible
    wordWrap: 'normal', // Legacy property for compatibility
    hyphens: 'none', // Ensures no hyphenation
    WebkitHyphens: 'none', // Safari/WebKit support
    msHyphens: 'none', // IE/Edge support
  };
};
