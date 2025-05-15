import React from 'react';
import { useLocation } from 'react-router-dom';

import { useAppTheme } from '../../hooks/useAppTheme';
import { useHoverState } from '../../hooks/useHoverState';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { ROUTES } from '../../../routing/constants';
import { useDeviceType, useDeviceOrientation } from '../../hooks/useMediaQuery';
interface NavigationButtonsProps {
  onSettingsClick: () => void;
  onMenuClick: () => void;
  onThemeClick: () => void;
  isMenuOpen?: boolean;
  isSettingsOpen?: boolean;
  isMobileLandscape?: boolean;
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
  style,
  fadeStage = 'in',
}) => {
  const { theme, themeMode, layoutPreference } = useAppTheme();
  const location = useLocation().pathname;
  const [isThemeHovered, themeHoverProps] = useHoverState();
  const [isSettingsHovered, settingsHoverProps] = useHoverState();
  const [isMenuHovered, menuHoverProps] = useHoverState();
  const [pendingLayout, setPendingLayout] = React.useState(layoutPreference);

  const homePath = ROUTES.find((route) => route.name === 'home')?.path;
  const normalizedHomePath = homePath === '' ? '/' : `/${homePath}`;
  const { isDesktop, isLargeDesktop } = useDeviceType();
  const orientation = useDeviceOrientation();

  const getButtonColor = () => {
    if (theme.themeMode === 'high-contrast') {
      return theme.palette.white;
    }
    if (
      (location === normalizedHomePath ||
        (isMobileLandscape && location !== normalizedHomePath)) &&
      !isMenuOpen &&
      !isSettingsOpen
    ) {
      return theme.palette.white;
    }
    return theme.palette.themePrimary;
  };

  const getThemeButtonColor = () => {
    if (themeMode !== 'light' && themeMode !== 'dark') {
      return theme.palette.themePrimary;
    }
    return getButtonColor();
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

  React.useEffect(() => {
    if (layoutPreference !== pendingLayout) {
      const timeout = setTimeout(() => {
        setPendingLayout(layoutPreference);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [layoutPreference, pendingLayout]);

  const menuStyles = {
    menuButtonWithText: {
      backgroundColor: 'transparent',
      border: 'none',
      position: 'relative' as const,
      width: '40px',
      height: '40px',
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
      opacity: 0,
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
        <button
          type='button'
          style={menuStyles.menuButtonWithText}
          onClick={onThemeClick}
          {...themeHoverProps}
          disabled={themeMode !== 'light' && themeMode !== 'dark'}
        >
          <FluentIcon
            iconName={theme.isInverted ? 'Contrast' : 'Light'}
            size={getIconSize()}
            color={getThemeButtonColor()}
            style={{
              ...menuStyles.menuIcon,
              ...menuStyles.menuIconVisible,
              transform: `${theme.isInverted ? 'scale(1)' : 'scale(1.15)'} ${isThemeHovered ? 'rotate(90deg)' : 'rotate(0)'}`,
              opacity: themeMode !== 'light' && themeMode !== 'dark' ? 0.5 : 1,
            }}
          />
          <span
            style={{
              ...menuStyles.tooltip,
              opacity: isThemeHovered ? 1 : 0,
              visibility: isThemeHovered ? 'visible' : 'hidden',
            }}
          >
            {themeMode !== 'light' && themeMode !== 'dark'
              ? 'Theme Locked'
              : 'Toggle Theme'}
          </span>
        </button>
      )}

      {/* Settings Button */}
      <button
        type='button'
        style={menuStyles.menuButtonWithText}
        onClick={onSettingsClick}
        {...settingsHoverProps}
      >
        <FluentIcon
          iconName='Settings'
          size={getIconSize()}
          color={getButtonColor()}
          style={{
            ...menuStyles.menuIcon,
            ...menuStyles.menuIconVisible,
            transform: `${isSettingsHovered ? 'rotate(90deg)' : 'rotate(0)'} ${isSettingsOpen ? 'rotate(180deg)' : 'rotate(0)'}`,
            opacity: isSettingsOpen ? 0 : 1,
          }}
        />
        <FluentIcon
          iconName='ChromeClose'
          size={getIconSize()}
          color={getButtonColor()}
          style={{
            ...menuStyles.menuIcon,
            ...menuStyles.menuIconVisible,
            transform: `${isSettingsHovered ? 'rotate(90deg)' : 'rotate(0)'} ${isSettingsOpen ? 'rotate(0)' : 'rotate(-180deg)'}`,
            opacity: isSettingsOpen ? 1 : 0,
          }}
        />
        <span
          style={{
            ...menuStyles.tooltip,
            opacity: isSettingsHovered ? 1 : 0,
            visibility: isSettingsHovered ? 'visible' : 'hidden',
          }}
        >
          {isSettingsOpen ? 'Close' : 'Settings'}
        </span>
      </button>

      {/* Menu Button */}
      <button
        type='button'
        style={menuStyles.menuButtonWithText}
        onClick={onMenuClick}
        {...menuHoverProps}
      >
        <FluentIcon
          iconName='GlobalNavButton'
          size={getIconSize()}
          color={getButtonColor()}
          style={{
            ...menuStyles.menuIcon,
            ...menuStyles.menuIconVisible,
            transform: `${isMenuHovered ? 'scale(1.3)' : 'scale(1.15)'} ${isMenuOpen ? 'rotate(180deg)' : 'rotate(0)'}`,
            opacity: isMenuOpen ? 0 : 1,
          }}
        />
        <FluentIcon
          iconName='ChromeClose'
          size={getIconSize()}
          color={getButtonColor()}
          style={{
            ...menuStyles.menuIcon,
            ...menuStyles.menuIconVisible,
            transform: `${isMenuHovered ? 'scale(1.15)' : 'scale(1)'} ${isMenuOpen ? 'rotate(0)' : 'rotate(-180deg)'}`,
            opacity: isMenuOpen ? 1 : 0,
          }}
        />
        <span
          style={{
            ...menuStyles.tooltip,
            opacity: isMenuHovered ? 1 : 0,
            visibility: isMenuHovered ? 'visible' : 'hidden',
          }}
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </span>
      </button>
    </div>
  );
};
