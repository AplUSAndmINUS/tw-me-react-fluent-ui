import React from 'react';
import { Toggle, IToggleStyles } from '@fluentui/react';

import { useAppTheme } from '../../../ThemeProvider';
import { useThemeColor } from '../../../hooks/useThemeColor';

interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  variant?:
    | 'default'
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'danger'
    | 'warning'
    | 'success';
}

export const FluentToggle: React.FC<ToggleProps> = ({
  label,
  checked,
  onChange,
  disabled,
  className,
  style,
  variant = 'default',
}) => {
  const { theme } = useAppTheme();
  const { getThemedBackgroundColor, getThemedTextColor } = useThemeColor();

  const toggleStyles: Partial<IToggleStyles> = {
    root: {
      backgroundColor: 'transparent',
    },
    label: {
      color: theme.palette.neutralPrimary,
      textTransform: 'lowercase' as const,
      fontSize: theme.typography.fonts.medium.fontSize,
      fontWeight: theme.typography.fonts.medium.fontWeight,
      letterSpacing: theme.typography.fonts.medium.letterSpacing,
      fontFamily: theme.typography.fonts.medium.fontFamily,
    },
    pill: {
      backgroundColor: checked
        ? getThemedBackgroundColor()
        : theme.isInverted
          ? theme.palette.black
          : theme.palette.neutralLight,
      '&:hover': {
        cursor: disabled ? 'not-allowed' : 'pointer',
        backgroundColor:
          theme.themeMode === 'high-contrast'
            ? checked
              ? getThemedBackgroundColor()
              : theme.palette.neutralTertiaryAlt
            : theme.isInverted
              ? checked
                ? theme.palette.themeDark
                : theme.palette.neutralTertiary
              : checked
                ? theme.palette.themeLight
                : theme.palette.neutralLighter,
      },
      '&:disabled': {
        backgroundColor: theme.palette.neutralTertiary,
      },
    },
    thumb: {
      selectors: {
        ':hover': {
          backgroundColor:
            theme.themeMode === 'high-contrast'
              ? theme.palette.white
              : theme.palette.black,
        },
      },
    },
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <Toggle
        label={label}
        checked={checked}
        onChange={(ev, checked) => onChange(checked!)}
        disabled={disabled}
        className={className}
        color={getThemedTextColor()}
        styles={toggleStyles}
      ></Toggle>
    </div>
  );
};

export default FluentToggle;
