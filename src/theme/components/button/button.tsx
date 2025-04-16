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
  iconProps?: IIconProps;
  showIconOnly?: boolean;
  rotate?: number;
  text?: string;
  color?:
    | 'disabled'
    | 'action'
    | 'inherit'
    | 'primary'
    | 'secondary'
    | 'error'
    | 'info'
    | 'success'
    | 'warning';
  fontSize?: 'small' | 'medium' | 'inherit' | 'large';
  IconName?: React.ComponentType<{ className?: string }>;
  linkTo?: string;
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
  color,
  fontSize,
  IconName,
  linkTo,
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

  const getColorWithOpacity = (color: string, opacity: number) => {
    // Convert hex to rgb
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  const sharedStyles = {
    backgroundColor: isOutlined ? 'transparent' : getColorFromVariant(variant),
    color: isOutlined
      ? getColorFromVariant(variant)
      : fluentTheme.palette.white,
    border: isOutlined ? `1px solid ${getColorFromVariant(variant)}` : 'none',
    transition: fluentTheme.animations.transitions.button,
    fontFamily: fluentTheme.typography.fonts.medium.fontFamily,
    fontSize:
      size === 'large'
        ? fluentTheme.typography.fontSizes.lg
        : fluentTheme.typography.fonts.medium.fontSize,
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
        ? getColorWithOpacity(getColorFromVariant(variant), 0.1) // 10% opacity
        : getColorWithOpacity(getColorFromVariant(variant), 0.9), // 90% opacity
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
        ? getColorWithOpacity(getColorFromVariant(variant), 0.2) // 20% opacity
        : getColorWithOpacity(getColorFromVariant(variant), 0.8), // 80% opacity
      transform:
        rotate !== 0 ? `rotate(${rotate}deg) scale(0.98)` : 'scale(0.98)',
      transition: fluentTheme.animations.transitions.button,
    },
    '&:disabled': {
      backgroundColor: isOutlined
        ? 'transparent'
        : fluentTheme.palette.neutralLight,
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

  const renderIcon = () => {
    if (IconName) {
      return <IconName className='icon' />;
    }

    if (icon) {
      const iconProps = typeof icon === 'string' ? { iconName: icon } : icon;
      return (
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
      );
    }

    return null;
  };

  // If it's an icon-only button, render IconButton
  if (showIconOnly && (icon || IconName)) {
    return (
      <IconButton
        {...props}
        styles={{
          root: {
            ...sharedStyles,
            selectors: sharedSelectors,
          },
        }}
      >
        {renderIcon()}
      </IconButton>
    );
  }

  // If it has both icon and text, or just text
  return (
    <Button {...props} styles={buttonStyles} className={className}>
      {iconPosition === 'start' && renderIcon()}
      {children || text}
      {iconPosition === 'end' && renderIcon()}
    </Button>
  );
};

export default FluentButton;
