// src/theme/components/navigation/NavigationBar.tsx
import React from 'react';

import { useAppTheme } from '../../ThemeProvider';
import { useMobileScroll } from '../../hooks/useMobileScroll';
import { NavigationButtons } from './navigation-buttons';
import { createTypographyStyles } from '../../styles/typography-styles';
import { LayoutGrid } from '../../layouts/LayoutGrid';

interface NavigationBarProps {
  onSettingsClick: () => void;
  onMenuClick: () => void;
  onThemeClick: () => void;
  isMenuOpen?: boolean;
  isSettingsOpen?: boolean;
}

export const NavigationBar: React.FC<NavigationBarProps> = ({
  onSettingsClick,
  onMenuClick,
  onThemeClick,
  isMenuOpen = false,
  isSettingsOpen = false,
}) => {
  const { theme, readingDirection, layoutPreference } = useAppTheme();
  const isLeftHanded = layoutPreference === 'left-handed';
  const isScrolledPast = useMobileScroll();
  const typographyStyles = createTypographyStyles(theme);

  const pageTitleStyles = {
    ...typographyStyles.pageTitle,
    textAlign: readingDirection === 'rtl' ? 'right' : 'left',
    transform: `translateY(${isScrolledPast ? '0' : '20px'})`,
    opacity: isScrolledPast ? 1 : 0,
    transition: 'transform 0.3s ease-in-out, opacity 0.3s ease-in-out',
    visibility: isScrolledPast ? 'visible' : 'hidden',
    pointerEvents: 'auto',
  } as React.CSSProperties;

  return (
    <LayoutGrid
      display='flex'
      flexDirection={isLeftHanded ? 'row-reverse' : 'row'}
      justifyContent={isScrolledPast ? 'space-between' : 'flex-end'}
      alignItems='center'
      position='fixed'
      gap='1rem'
      top={0}
      right={isLeftHanded ? 'auto' : 0}
      left={isLeftHanded ? 0 : 'auto'}
      padding='2.5rem 1.5rem 1.5rem 1.5rem'
      width='100%'
      style={{
        zIndex: theme.zIndices.menu + 1,
        backgroundColor:
          isScrolledPast && !isMenuOpen && !isSettingsOpen
            ? theme.isInverted
              ? 'rgba(37, 37, 37, 0.9)'
              : 'rgba(255, 255, 255, 0.8)'
            : 'transparent',
        backdropFilter:
          isScrolledPast && !isMenuOpen && !isSettingsOpen
            ? 'blur(10px)'
            : 'none',
        transition: 'all 0.2s ease-in-out',
        boxSizing: 'border-box',
        pointerEvents: 'none',
      }}
    >
      <h2 style={pageTitleStyles}>terence</h2>
      <NavigationButtons
        onSettingsClick={onSettingsClick}
        onMenuClick={onMenuClick}
        onThemeClick={onThemeClick}
        isMenuOpen={isMenuOpen}
        isSettingsOpen={isSettingsOpen}
        style={{ pointerEvents: 'auto' }}
      />
    </LayoutGrid>
  );
};
