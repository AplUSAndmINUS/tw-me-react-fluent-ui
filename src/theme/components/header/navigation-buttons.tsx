import React from 'react';
import { useLocation } from 'react-router-dom';

import { useAppTheme } from '../../hooks/useAppTheme';
import { useHoverState } from '../../hooks/useHoverState';
import { ROUTES } from '../../../routing/constants';
import { useDeviceType, useDeviceOrientation } from '../../hooks/useMediaQuery';
import { NavigationButton } from '../navigation-button/navigation-button';
interface NavigationButtonsProps {
  onSettingsClick: () => void;
  onMenuClick: () => void;
  onThemeClick: () => void;
  isMenuOpen?: boolean;
  isSettingsOpen?: boolean;
  isMobileLandscape?: boolean;
  isHomePage?: boolean;
  isScrolledPast?: boolean;
  pendingLayout?: 'left-handed' | 'right-handed';
  style?: React.CSSProperties;
  fadeStage?: 'in' | 'out';
}

export const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  onSettingsClick,
  onMenuClick,
  onThemeClick,
  isMenuOpen = false,
  isSettingsOpen = false,
  isMobileLandscape = false,
  isHomePage = false,
  isScrolledPast = false,
  pendingLayout = 'right-handed',
  style,
  fadeStage = 'in',
}) => {
  const { theme, themeMode } = useAppTheme();
  const location = useLocation().pathname;
  const [isThemeHovered, themeHoverProps] = useHoverState();
  const [isSettingsHovered, settingsHoverProps] = useHoverState();
  const [isMenuHovered, menuHoverProps] = useHoverState();

  const homePath = ROUTES.find((route) => route.name === 'home')?.path;
  const normalizedHomePath = homePath === '' ? '/' : `/${homePath}`;
  const { isMobile, isTablet, isDesktop, isLargeDesktop } = useDeviceType();
  const orientation = useDeviceOrientation();

  const isColorblindMode = !['light', 'dark', 'high-contrast'].includes(
    themeMode
  );

  const isNotMobile =
    !isMobile ||
    isTablet ||
    orientation === 'square' ||
    orientation === 'landscape' ||
    orientation === 'tablet-portrait' ||
    orientation === 'large-portrait';

  // this is a complicated algorithm, but it must be done in this order
  // and with these specific conditions for the buttons to show up correctly on all the views
  // and to avoid any bugs or unexpected behavior
  const getThemeButtonColor = () => {
    // 1. If mobile-landscape and not home page with menu not open, show white
    if (
      orientation === 'mobile-landscape' &&
      !isHomePage &&
      !isMenuOpen &&
      !isSettingsOpen
    ) {
      return theme.palette.white;
    }

    // 2. On the home page with no menu/settings open: always white
    if (isHomePage && !isMenuOpen && !isSettingsOpen) {
      return theme.palette.white;
    }

    // 3. Onboarding route: always themePrimary
    if (location.includes('onboarding')) {
      return theme.palette.themePrimary;
    }

    // 4. Not mobile, not home, and no menu/settings open: themePrimary
    if (isNotMobile && !isHomePage && !isMenuOpen && !isSettingsOpen) {
      return theme.palette.themePrimary;
    }

    // 5. Mobile, not home, no menu/settings open, and scrolled past: themePrimary
    if (
      !isNotMobile &&
      !isHomePage &&
      !isMenuOpen &&
      !isSettingsOpen &&
      isScrolledPast
    ) {
      return theme.palette.themePrimary;
    }

    // 6. Mobile, not home, no menu/settings open: white
    if (!isNotMobile && !isMenuOpen && !isSettingsOpen && !isHomePage) {
      return theme.palette.white;
    }

    // 7. Special theme modes: themePrimary
    if (themeMode !== 'light' && themeMode !== 'dark') {
      return theme.palette.themePrimary;
    }

    // 8. Dark mode (not home), colorblind, or menu open (not settings): themePrimary
    if (
      (themeMode === 'dark' && !isHomePage) ||
      isColorblindMode ||
      (isMenuOpen && !isSettingsOpen)
    ) {
      return theme.palette.themePrimary;
    }

    // 9. Fallback: themePrimary
    return theme.palette.themePrimary;
  };

  const getIconSize = () => {
    if (isDesktop) {
      return 'large';
    }
    if (isLargeDesktop || orientation === 'large-portrait') {
      return 'xLarge';
    }
    return 'medium';
  };

  const isLeftHanded = pendingLayout === 'left-handed';

  const menuStyles = {
    menuButtonWithText: {
      backgroundColor: 'transparent',
      border: 'none',
      position: 'relative' as const,
      width: '48px',
      height: '48px',
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem',
      padding: theme.spacing.s,
      color:
        theme.themeMode === 'high-contrast' ||
        location === normalizedHomePath ||
        isMobileLandscape
          ? theme.palette.white
          : theme.palette.neutralPrimary,
      margin: '0 4px',
      transition: 'all 0.3s ease-in-out',
      cursor: 'pointer',
      '&:focus': {
        outline: 'none',
      },
    },
    menuIcon: {
      fontSize: '24px',
      transition: 'all 0.3s ease-in-out',
      position: 'absolute' as const,
      transform: 'scale(0.8)',
    },
    menuIconVisible: {
      opacity: 1,
      transform: 'scale(1)',
    },
    tooltip: {
      position: 'absolute' as const,
      top: '100%',
      left: '50%',
      transform: 'translateX(-50%)',
      opacity: 0,
      visibility: 'hidden',
      transition: 'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
      fontSize: '0.9rem',
      lineHeight: '1.2',
      letterSpacing: theme.typography.letterSpacing.tight,
      fontWeight: theme.typography.fontWeights.semiBold,
      color:
        ((location === normalizedHomePath ||
          (isMobileLandscape && location !== normalizedHomePath)) &&
          !isMenuOpen &&
          !isSettingsOpen) ||
        theme.themeMode === 'high-contrast'
          ? theme.palette.white
          : theme.palette.themePrimary,
      textTransform: 'lowercase' as const,
      backgroundColor:
        theme.themeMode === 'high-contrast'
          ? theme.palette.black
          : 'transparent',
      padding: theme.themeMode === 'high-contrast' ? '4px 8px' : '0',
    },
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection:
          isMobileLandscape || isLeftHanded ? 'row-reverse' : 'row',
        gap: '1rem',
        pointerEvents: 'auto',
        opacity: fadeStage === 'in' ? 1 : 0,
        transition: 'opacity 0.3s',
        ...style,
      }}
    >
      {/* Theme Button */}
      {themeMode !== 'high-contrast' && (
        <NavigationButton
          iconName={theme.isInverted ? 'Contrast' : 'Light'}
          getThemeButtonColor={getThemeButtonColor}
          iconSize={getIconSize()}
          color={getThemeButtonColor()}
          onClick={onThemeClick}
          tooltip='Theme'
          isHovered={isThemeHovered}
          disabled={themeMode !== 'light' && themeMode !== 'dark'}
          style={menuStyles.menuButtonWithText}
          hoverProps={themeHoverProps}
          isHomePage={isHomePage}
          iconStyle={{
            ...menuStyles.menuIcon,
            ...menuStyles.menuIconVisible,
            transform: `${isThemeHovered ? 'rotate(180deg)' : 'rotate(0)'}`,
          }}
        />
      )}

      {/* Settings Button */}
      <NavigationButton
        iconName='Settings'
        getThemeButtonColor={getThemeButtonColor}
        altIconName='ChromeClose'
        iconSize={getIconSize()}
        color={getThemeButtonColor()}
        onClick={onSettingsClick}
        tooltip={isSettingsOpen ? 'Close' : 'Settings'}
        isHovered={isSettingsHovered}
        style={menuStyles.menuButtonWithText}
        hoverProps={settingsHoverProps}
        isHomePage={isHomePage}
        iconStyle={{
          ...menuStyles.menuIcon,
          ...menuStyles.menuIconVisible,
          opacity: isSettingsOpen ? 0 : 1,
          transform: `${isSettingsHovered ? 'rotate(90deg)' : 'rotate(0)'} ${isSettingsOpen ? 'rotate(180deg)' : 'rotate(0)'}`,
        }}
        altIconStyle={{
          ...menuStyles.menuIcon,
          ...menuStyles.menuIconVisible,
          opacity: isSettingsOpen ? 1 : 0,
          transform: `${isSettingsHovered ? 'rotate(90deg)' : 'rotate(0)'} ${isSettingsOpen ? 'rotate(0)' : 'rotate(-180deg)'}`,
        }}
      />

      {/* Menu Button */}
      <NavigationButton
        iconName='GlobalNavButton'
        getThemeButtonColor={getThemeButtonColor}
        altIconName='ChromeClose'
        iconSize={getIconSize()}
        color={getThemeButtonColor()}
        onClick={onMenuClick}
        tooltip={isMenuOpen ? 'Close' : 'Menu'}
        isHovered={isMenuHovered}
        style={menuStyles.menuButtonWithText}
        hoverProps={menuHoverProps}
        isMobile={isMobile}
        isHomePage={isHomePage}
        iconStyle={{
          ...menuStyles.menuIcon,
          ...menuStyles.menuIconVisible,
          opacity: isMenuOpen ? 0 : 1,
          transform: `${isMenuHovered ? 'scale(1.3)' : 'scale(1.15)'} ${isMenuOpen ? 'rotate(180deg)' : 'rotate(0)'}`,
        }}
        altIconStyle={{
          ...menuStyles.menuIcon,
          ...menuStyles.menuIconVisible,
          opacity: isMenuOpen ? 1 : 0,
          transform: `${isMenuHovered ? 'scale(1.15)' : 'scale(1)'} ${isMenuOpen ? 'rotate(0)' : 'rotate(-180deg)'}`,
        }}
      />
    </div>
  );
};
