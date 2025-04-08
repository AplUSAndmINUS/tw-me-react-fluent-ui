import React from 'react';
import {
  Button,
  IconButton,
  IButtonProps,
  IButtonStyles,
  IIconProps,
} from '@fluentui/react';
import { useAppTheme } from '../../ThemeProvider';

interface ButtonProps extends Omit<IButtonProps, 'size'> {
  variant?:
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'success'
    | 'error'
    | 'warning'
    | 'info';
  isOutlined?: boolean;
  size?: 'small' | 'medium' | 'large';
  children?: React.ReactNode;
  className?: string;
  icon?: string | IIconProps;
  iconPosition?: 'start' | 'end';
  showIconOnly?: boolean;
  rotate?: number;
  text?: string;
}

export const FluentButton: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  isOutlined = false,
  children,
  className,
  icon,
  iconPosition = 'start',
  showIconOnly = false,
  rotate = 0,
  text,
  ...props
}) => {
  const { fluentTheme } = useAppTheme();

  const getColorFromVariant = (variant: string) => {
    switch (variant) {
      case 'primary':
        return fluentTheme.palette.themePrimary;
      case 'secondary':
        return fluentTheme.palette.themeSecondary;
      case 'tertiary':
        return fluentTheme.palette.themeTertiary;
      case 'success':
        return fluentTheme.semanticColors.successText;
      case 'error':
        return fluentTheme.semanticColors.errorText;
      case 'warning':
        return fluentTheme.semanticColors.warningText;
      case 'info':
        return fluentTheme.palette.themeTertiary;
      default:
        return fluentTheme.palette.themePrimary;
    }
  };

  const sharedStyles = {
    backgroundColor: isOutlined ? 'transparent' : getColorFromVariant(variant),
    color: isOutlined
      ? getColorFromVariant(variant)
      : fluentTheme.palette.white,
    border: isOutlined ? `1px solid ${getColorFromVariant(variant)}` : 'none',
    transition: fluentTheme.animations.transitions.button,
    fontFamily: fluentTheme.typography.fonts.medium.fontFamily,
    transform: rotate !== 0 ? `rotate(${rotate}deg)` : 'none',
    padding:
      size === 'small'
        ? '0.25rem 0.5rem'
        : size === 'large'
          ? '10px 20px'
          : '8px 16px',
  };

  const sharedSelectors = {
    '&:hover': {
      backgroundColor: isOutlined
        ? `${getColorFromVariant(variant)}20`
        : `${getColorFromVariant(variant)}CC`,
      color: isOutlined
        ? getColorFromVariant(variant)
        : fluentTheme.palette.white,
    },
    '&:focus': {
      outline: `2px solid ${getColorFromVariant(variant)}`,
      outlineOffset: '2px',
    },
    '&:active': {
      backgroundColor: isOutlined
        ? `${getColorFromVariant(variant)}40`
        : `${getColorFromVariant(variant)}99`,
    },
    '&:disabled': {
      backgroundColor: isOutlined
        ? 'transparent'
        : fluentTheme.palette.neutralLighter,
      color: fluentTheme.palette.neutralTertiary,
      border: isOutlined
        ? `1px solid ${fluentTheme.palette.neutralTertiary}`
        : 'none',
      cursor: 'not-allowed',
    },
    '&[data-is-focus-visible]': {
      outline: `2px solid ${getColorFromVariant(variant)}`,
      outlineOffset: '2px',
    },
    '&[data-is-pressed]': {
      backgroundColor: isOutlined
        ? `${getColorFromVariant(variant)}40`
        : `${getColorFromVariant(variant)}99`,
      transform:
        rotate !== 0 ? `rotate(${rotate}deg) scale(0.98)` : 'scale(0.98)',
      transition: fluentTheme.animations.transitions.button,
    },
  };

  const buttonStyles: IButtonStyles = {
    root: {
      ...sharedStyles,
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      flexDirection: iconPosition === 'start' ? 'row' : 'row-reverse',
      selectors: sharedSelectors,
    },
  };

  const iconProps = typeof icon === 'string' ? { iconName: icon } : icon;

  // If it's an icon-only button, render IconButton
  if (showIconOnly && icon) {
    return (
      <IconButton
        {...props}
        iconProps={iconProps}
        styles={{
          root: {
            ...sharedStyles,
            selectors: sharedSelectors,
          },
        }}
      />
    );
  }

  // If it has both icon and text, or just text
  return (
    <Button {...props} styles={buttonStyles} className={className}>
      {icon && iconPosition === 'start' && (
        <IconButton
          iconProps={iconProps}
          styles={{
            root: {
              margin: 0,
              padding: 0,
              height: 'auto',
              color: 'inherit',
            },
          }}
        />
      )}
      {children || text}
      {icon && iconPosition === 'end' && (
        <IconButton
          iconProps={iconProps}
          styles={{
            root: {
              margin: 0,
              padding: 0,
              height: 'auto',
              color: 'inherit',
            },
          }}
        />
      )}
    </Button>
  );
};

export default FluentButton;
