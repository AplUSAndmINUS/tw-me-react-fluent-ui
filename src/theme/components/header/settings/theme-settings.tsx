// src/theme/components/navigation/settings/ThemeSettings.tsx
import React from 'react';

import { useAppTheme } from '../../../hooks/useAppTheme';
import { FluentToggle } from '../../form-elements/toggle/toggle';

interface ThemeSettingsProps {
  onThemeClick: () => void;
}

export const ThemeSettings: React.FC<ThemeSettingsProps> = ({
  onThemeClick,
}) => {
  const { theme, themeMode, setThemeMode } = useAppTheme();

  return (
    <div>
      <FluentToggle
        label='Enable Dark Mode'
        checked={theme.isInverted}
        onChange={onThemeClick}
        disabledTooltip='Dark mode is disabled when a colorblindness mode is enabled.'
        disabled={[
          'grayscale',
          'protanopia',
          'deuteranopia',
          'tritanopia',
          'high-contrast',
        ].includes(themeMode)}
      />
      <FluentToggle
        label='Enable High Contrast'
        checked={themeMode === 'high-contrast'}
        disabledTooltip='High contrast mode is disabled when colorblindness or dark mode are enabled.'
        onChange={(checked) => {
          if (checked) {
            setThemeMode('light');
            setThemeMode('high-contrast');
          } else {
            setThemeMode(theme.isInverted ? 'dark' : 'light');
          }
        }}
        disabled={[
          'grayscale',
          'protanopia',
          'deuteranopia',
          'tritanopia',
          'dark',
        ].includes(themeMode)}
      />
    </div>
  );
};
