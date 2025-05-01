// src/theme/components/navigation/NavigationButtons.tsx
import React from 'react';

import { useAppTheme } from '../../ThemeProvider';
import { useNavigationStore } from '../../../store/store-specs/navigationStore';
import { useHoverState } from '../../hooks/useHoverState';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { createTypographyStyles } from './settings/fontsize-settings';

export const NavigationButtons: React.FC = () => {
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
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>
      {/* Theme Button */}
      {themeMode !== 'high-contrast' && (
        <button
          type='button'
          style={menuStyles.menuButtonWithText}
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
            }}
          />
          {/* Theme button tooltip */}
        </button>
      )}

      {/* Settings Button */}
      <button
        type='button'
        style={menuStyles.menuButtonWithText}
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
        {/* Settings button tooltip */}
      </button>

      {/* Menu Button */}
      <button
        type='button'
        style={menuStyles.menuButtonWithText}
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
        {/* Menu button tooltip */}
      </button>
    </div>
  );
};
