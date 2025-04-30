import { CSSProperties } from 'react';

import { IExtendedTheme } from '../theme';

export const createTypographyStyles = (theme: IExtendedTheme) => ({
  pageTitle: {
    color: theme.isInverted
      ? theme.palette.white
      : theme.palette.black,
    fontFamily: theme.typography.fonts.h2.fontFamily,
    fontSize: window.innerWidth < theme.breakpoints.xxs ? 'clamp(2rem, 3vh, 3rem)' : 'clamp(4rem, 3vh, 5rem)',
    fontWeight: theme.typography.fontWeights.thin,
    fontVariationSettings: "'wght' 300, 'wdth' 100, 'slnt' 0",
    letterSpacing: theme.typography.fonts.h2.letterSpacing,
    lineHeight: theme.typography.lineHeights.tight,
    textTransform: 'lowercase' as const,
    textShadow: theme.isInverted
      ? theme.typography.textShadows.cardImage
      : '1px 2px 3px rgba(0, 0, 0, 0.5)',
  } as CSSProperties,

  modalTitle: {
    color: theme.palette.neutralPrimary,
    fontFamily: theme.typography.fonts.h2.fontFamily,
    fontSize: window.innerWidth < theme.breakpoints.xxs ? 'clamp(2rem, 3vh, 3rem)' : 'clamp(3rem, 3vh, 4.5rem)',
    fontWeight: theme.typography.fontWeights.thin,
    letterSpacing: theme.typography.fonts.h2.letterSpacing,
    lineHeight: theme.typography.lineHeights.tight,
    textTransform: 'lowercase' as const,
  } as CSSProperties,

  cardImageText: {
    fontSize: window.innerWidth < theme.breakpoints.xxs ? 'clamp(2rem, 4cqi, 3rem)' : 'clamp(4rem, 4cqi, 6rem)',
    fontWeight: theme.typography.fontWeights.thin,
    textTransform: 'lowercase' as const,
    fontVariationSettings: "'wght' 200, 'wdth' 100, 'slnt' 0",
    textShadow: theme.typography.textShadows.cardImage,
    fontFamily: theme.typography.fonts.h2.fontFamily,
    letterSpacing: theme.typography.fonts.h2.letterSpacing,
    lineHeight: theme.typography.lineHeights.tight,
  } as CSSProperties,

  menuText: {
    fontSize: '0.875rem',
    letterSpacing: theme.typography.letterSpacing.tight,
    fontWeight: theme.typography.fontWeights.semiBold,
    margin: '0',
    textTransform: 'lowercase' as const,
  } as CSSProperties,
});
