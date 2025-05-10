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
  error?: string;
  type?: string;
  size?: number;
  maxLength?: number;
  minLength?: number;
  max?: number;
  min?: number;
  step?: number;
  styles?: Partial<ITextFieldStyles>;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const FluentInput: React.FC<FluentInputProps> = ({
  label,
  id,
  name,
  placeholder,
  value,
  disabled,
  required,
  error,
  type = 'text',
  size = 100,
  maxLength,
  minLength,
  max,
  min,
  step,
  styles,
  onChange,
}) => {
  const { theme } = useAppTheme();

  const inputStyles: Partial<ITextFieldStyles> = {
    root: {
      ...styles,
      width: '100%',
      borderColor: theme.palette.neutralTertiary,
      borderRadius: theme.spacing.s2,
      padding: theme.spacing.l,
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
          fontVariationSettings: theme.typography.fonts.h2.fontVariationSettings,
          textTransform: 'lowercase',
        }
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
        key={id}
        id={id}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        required={required}
        errorMessage={error}
        type={type}
        size={size}
        maxLength={maxLength}
        minLength={minLength}
        max={max}
        min={min}
        step={step}
        onChange={(_, newValue) =>
          onChange({
            target: { value: newValue || '' },
          } as React.ChangeEvent<HTMLInputElement>)
        }
      />
    </div>
  );
};

export default FluentInput;
