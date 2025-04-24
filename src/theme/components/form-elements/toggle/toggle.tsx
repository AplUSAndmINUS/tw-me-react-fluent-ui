import React from 'react';
import { Toggle } from '@fluentui/react';

import { useAppTheme } from '../../../ThemeProvider';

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

export const ToggleComponent: React.FC<ToggleProps> = ({
  label,
  checked,
  onChange,
  disabled,
  className,
  style,
  variant = 'default',
}) => {
  const { theme } = useAppTheme();

  const toggleStyles = {
    root: {
      backgroundColor: theme.palette.neutralLighter,
    },
    label: {
      color: theme.palette.neutralPrimary,
      textTransform: 'lowercase' as const,
      fontSize: theme.typography.fonts.medium.fontSize,
      fontWeight: theme.typography.fonts.medium.fontWeight,
      letterSpacing: theme.typography.fonts.medium.letterSpacing,
      fontFamily: theme.typography.fonts.medium.fontFamily,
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
        color={
          variant === 'primary'
            ? theme.palette.themePrimary
            : variant === 'secondary'
              ? theme.palette.themeSecondary
              : variant === 'tertiary'
                ? theme.palette.themeTertiary
                : variant === 'danger'
                  ? theme.semanticColors.errorBackground
                  : variant === 'warning'
                    ? theme.semanticColors.warningBackground
                    : variant === 'success'
                      ? theme.semanticColors.successBackground
                      : theme.palette.themePrimary
        }
        style={{ ...toggleStyles.root, ...style }}
      >
        <span style={toggleStyles.label}>{label}</span>
      </Toggle>
    </div>
  );
};

export default ToggleComponent;
