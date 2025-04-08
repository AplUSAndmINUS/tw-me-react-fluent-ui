import React from 'react';
import {
  Button,
  IButtonProps,
  IButtonStyles,
  mergeStyles,
} from '@fluentui/react';
import { useAppTheme } from '../../ThemeProvider';

interface ButtonProps extends Omit<IButtonProps, 'size'> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  isOutlined?: boolean;
  size?: 'small' | 'medium' | 'large';
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';
  children: React.ReactNode;
  className?: string;
}

export const FluentButton: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  isOutlined = false,
  color = 'primary',
  children,
  className,
  ...props
}) => {
  const { fluentTheme } = useAppTheme();

  const getColorFromTheme = (color: string) => {
    switch (color) {
      case 'primary':
        return fluentTheme.palette.themePrimary;
      case 'secondary':
        return fluentTheme.palette.themeSecondary;
      case 'success':
        return fluentTheme.palette.neutralQuaternaryAlt;
      case 'error':
        return fluentTheme.semanticColors.errorText;
      case 'warning':
        return fluentTheme.semanticColors.messageText;
      case 'info':
        return fluentTheme.palette.themeTertiary;
      default:
        return fluentTheme.palette.themePrimary;
    }
  };

  const buttonStyles: IButtonStyles = {
    root: {
      backgroundColor: isOutlined ? 'transparent' : getColorFromTheme(color),
      color: isOutlined ? getColorFromTheme(color) : fluentTheme.palette.white,
      border: isOutlined ? `1px solid ${getColorFromTheme(color)}` : 'none',
      transition: fluentTheme.animations.transitions.button,
      fontFamily: fluentTheme.typography.fonts.medium.fontFamily,
      selectors: {
        '&:hover': {
          backgroundColor: isOutlined
            ? `${getColorFromTheme(color)}20` // 20% opacity
            : `${getColorFromTheme(color)}CC`, // 80% opacity
          color: isOutlined
            ? getColorFromTheme(color)
            : fluentTheme.palette.white,
        },
        '&:focus': {
          outline: `2px solid ${getColorFromTheme(color)}`,
          outlineOffset: '2px',
        },
        '&:active': {
          backgroundColor: isOutlined
            ? `${getColorFromTheme(color)}40` // 40% opacity
            : `${getColorFromTheme(color)}99`, // 60% opacity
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
          outline: `2px solid ${getColorFromTheme(color)}`,
          outlineOffset: '2px',
        },
        '&[data-is-pressed]': {
          backgroundColor: isOutlined
            ? `${getColorFromTheme(color)}40` // 40% opacity
            : `${getColorFromTheme(color)}99`, // 60% opacity
          transform: 'scale(0.98)',
          transition: fluentTheme.animations.transitions.button,
        },
      },
    },
  };

  const buttonSizeStyles: IButtonStyles = {
    root: {
      padding:
        size === 'small'
          ? '0.25rem 0.5rem'
          : size === 'large'
            ? '10px 20px'
            : '8px 16px',
    },
  };

  const buttonVariantStyles: IButtonStyles = {
    root: {
      backgroundColor:
        variant === 'primary'
          ? fluentTheme.palette.themePrimary
          : variant === 'secondary'
            ? fluentTheme.palette.themeSecondary
            : variant === 'tertiary'
              ? fluentTheme.palette.themeTertiary
              : fluentTheme.palette.themePrimary,
    },
  };

  const buttonClass = mergeStyles(
    buttonStyles.root,
    buttonSizeStyles.root,
    buttonVariantStyles.root,
    className
  );

  return <Button {...props} styles={buttonStyles} className={buttonClass} />;
};

export default FluentButton;
