// src/theme/components/navigation/settings/ColorblindSettings.tsx
import React from 'react';
import { IDropdownOption } from '@fluentui/react';

import { useAppTheme } from '../../../ThemeProvider';
import FluentDropdown from '../../form-elements/dropdown/dropdown';
import { ThemeMode } from '../../../theme';

export const ColorblindSettings: React.FC = () => {
  const { theme, setAccessibilityTheme, themeMode, setThemeMode } =
    useAppTheme();

  const colorblindOptions: IDropdownOption[] = [
    { key: 'none', text: 'None' },
    { key: 'grayscale', text: 'Grayscale' },
    { key: 'protanopia', text: 'Protanopia (Red-Colorblind)' },
    { key: 'deuteranopia', text: 'Deuteranopia (Green-Colorblind)' },
    { key: 'tritanopia', text: 'Tritanopia (Blue-Colorblind)' },
  ];

  const handleColorblindChange = (
    event: React.FormEvent<HTMLDivElement>,
    option?: IDropdownOption
  ): void => {
    if (!option) return;
    const mode = option.key as ThemeMode | 'none';
    setAccessibilityTheme(mode === 'none' ? 'light' : mode);
    setThemeMode(mode === 'none' ? 'light' : mode);
  };

  return (
    <FluentDropdown
      label='Colorblindness Mode'
      options={colorblindOptions}
      disabledTooltip='Colorblindness mode is only available in light mode at this time.'
      defaultSelectedKey={
        themeMode === 'light' || themeMode === 'dark' ? 'none' : themeMode
      }
      onChange={handleColorblindChange}
      disabled={theme.themeMode === 'high-contrast'}
    />
  );
};
