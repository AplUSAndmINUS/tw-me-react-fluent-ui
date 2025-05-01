// src/theme/components/navigation/NavigationButtons.tsx
import React from 'react';

import { useAppTheme } from '../../ThemeProvider';
import { useNavigationStore } from '../../../store/store-specs/navigationStore';
import { useHoverState } from '../../hooks/useHoverState';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { createTypographyStyles } from './settings/fontsize-settings';

interface NavigationButtonsProps {
  onSettingsClick: () => void;
  onMenuClick: () => void;
  onThemeClick: () => void;
}

export const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  onSettingsClick,
  onMenuClick,
  onThemeClick,
}) => {
  const { theme, themeMode } = useAppTheme();
  const { currentView } = useNavigationStore();
  const typographyStyles = createTypographyStyles(theme);
  const [isThemeHovered, themeHoverProps] = useHoverState();
  const [isSettingsHovered, settingsHoverProps] = useHoverState();
  const [isMenuHovered, menuHoverProps] = useHoverState();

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
        theme.themeMode === 'high-contrast' || currentView === 'home'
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
      transition: theme.animations.transitions.button,
    },
    menuText: {
      ...typographyStyles.menuText,
      color:
        theme.themeMode === 'high-contrast' || currentView === 'home'
          ? theme.palette.white
          : theme.palette.themePrimary,
    },
    tooltip: {
      position: 'absolute' as const,
      top: '100%',
      left: '50%',
      transform: 'translateX(-50%)',
      opacity: 0,
      visibility: 'hidden',
      transition: 'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
      fontSize: theme.typography.fontSizes.clamp3,
      letterSpacing: theme.typography.letterSpacing.tight,
      fontWeight: theme.typography.fontWeights.semiBold,
      color: theme.palette.themePrimary,
      textTransform: 'lowercase' as const,
      backgroundColor:
        theme.themeMode === 'high-contrast'
          ? theme.palette.black
          : 'transparent',
      padding: theme.themeMode === 'high-contrast' ? '4px 8px' : '0',
    },
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>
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
            size='large'
            color={
              currentView === 'home'
                ? theme.palette.white
                : theme.palette.themePrimary
            }
            style={{
              ...menuStyles.menuIcon,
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
          size='large'
          color={
            currentView === 'home'
              ? theme.palette.white
              : theme.palette.themePrimary
          }
          style={{
            ...menuStyles.menuIcon,
            transform: `${isSettingsHovered ? 'rotate(90deg)' : 'rotate(0)'}`,
          }}
        />
        <span
          style={{
            ...menuStyles.tooltip,
            opacity: isSettingsHovered ? 1 : 0,
            visibility: isSettingsHovered ? 'visible' : 'hidden',
          }}
        >
          Settings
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
          size='large'
          color={
            currentView === 'home'
              ? theme.palette.white
              : theme.palette.themePrimary
          }
          style={{
            ...menuStyles.menuIcon,
            transform: `${isMenuHovered ? 'scale(1.3)' : 'scale(1.15)'}`,
          }}
        />
        <span
          style={{
            ...menuStyles.tooltip,
            opacity: isMenuHovered ? 1 : 0,
            visibility: isMenuHovered ? 'visible' : 'hidden',
          }}
        >
          Menu
        </span>
      </button>
    </div>
  );
};
