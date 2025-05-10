import React from 'react';
import { TextField, ITextFieldStyles } from '@fluentui/react';

import { useAppTheme } from '../../../ThemeProvider';

interface FluentInputProps {
  label: string;
  id: string;
  name: string;
  placeholder: string;
  value: string;
  disabled?: boolean;
  required?: boolean;
  type?: string;
  maxLength?: number;
  minLength?: number;
  max?: number;
  min?: number;
  step?: number;
  tabIndex?: number;
  onChange: (value: string) => void;
  pattern?: string;
}

export const FluentInput: React.FC<FluentInputProps> = ({
  label,
  id,
  name,
  placeholder,
  value,
  disabled,
  required,
  type = 'text',
  maxLength,
  minLength,
  max,
  min,
  step,
  pattern,
  onChange,
}) => {
  const { theme } = useAppTheme();

  const inputStyles: Partial<ITextFieldStyles> = {
    root: {
      width: '100%',
      borderColor: theme.palette.neutralTertiary,
      borderRadius: theme.spacing.s2,
      padding: theme.spacing.m,
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontVariationSettings: theme.typography.fonts.body.fontVariationSettings,
      selectors: {
        '&:hover': {
          borderColor: theme.palette.neutralPrimary,
        },
        '&:focus': {
          borderColor: theme.palette.neutralPrimary,
          boxShadow: `0 0 0 1px ${theme.palette.neutralPrimary}`,
        },
        '&:disabled': {
          backgroundColor: theme.palette.neutralLighter,
          color: theme.palette.neutralSecondary,
        },
        '&:focus::placeholder': {
          color: theme.palette.neutralSecondary,
        },
      },
    },
    field: {
      color: theme.palette.neutralSecondary,
      fontSize: '1rem',
      textTransform: 'lowercase',
      '::placeholder': {
        color: theme.palette.neutralSecondary,
        fontSize: '1rem',
        textTransform: 'lowercase',
      },
    },
    subComponentStyles: {
      label: {
        root: {
          fontSize: '1.5rem',
          color: theme.palette.themePrimary,
          fontFamily: theme.typography.fonts.body.fontFamily,
          fontVariationSettings:
            theme.typography.fonts.h2.fontVariationSettings,
          textTransform: 'lowercase',
        },
      },
    },
    fieldGroup: {
      borderColor: theme.palette.neutralTertiary,
      borderRadius: theme.spacing.s2,
      padding: theme.spacing.l,
    },
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: theme.spacing.s1,
      }}
    >
      <TextField
        styles={inputStyles}
        name={name}
        label={label}
        type={type}
        id={id}
        value={value}
        disabled={disabled}
        required={required}
        placeholder={placeholder}
        maxLength={maxLength}
        minLength={minLength}
        max={max}
        min={min}
        step={step}
        pattern={pattern}
        onChange={(_, newValue) => onChange(newValue || '')}
      />
    </div>
  );
};

export default FluentInput;
