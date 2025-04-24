import React from 'react';
import {
  PrimaryButton,
  DefaultButton,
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
  const { theme } = useAppTheme();

  const getColorFromVariant = (variant: string) => {
    switch (variant) {
      case 'primary':
        return theme.isInverted
          ? theme.palette.themeDarker
          : theme.palette.themePrimary;
      case 'secondary':
        return theme.palette.themeSecondary;
      case 'tertiary':
        return theme.palette.themeTertiary;
      case 'success':
        return theme.semanticColors.successText;
      case 'error':
        return theme.semanticColors.errorText;
      case 'warning':
        return theme.semanticColors.warningText;
      case 'info':
        return theme.palette.themeTertiary;
      default:
        return theme.isInverted
          ? theme.palette.themeDarker
          : theme.palette.themePrimary;
    }
  };

  const buttonStyles: IButtonStyles = {
    root: {
      backgroundColor: isOutlined
        ? 'transparent'
        : getColorFromVariant(variant),
      color: isOutlined ? getColorFromVariant(variant) : theme.palette.white,
      border: isOutlined ? `1px solid ${getColorFromVariant(variant)}` : 'none',
      transition: theme.animations.transitions.button,
      fontFamily: theme.typography.fonts.medium.fontFamily,
      fontSize:
        size === 'large'
          ? theme.typography.fontSizes.lg
          : theme.typography.fonts.medium.fontSize,
      transform: rotate !== 0 ? `rotate(${rotate}deg)` : 'none',
      padding:
        size === 'small'
          ? '0.25rem 0.5rem'
          : size === 'large'
            ? '10px 20px'
            : '8px 16px',
      textTransform: 'lowercase',
      selectors: {
        ':hover': {
          backgroundColor: getColorFromVariant(variant),
          color: theme.palette.white,
          borderColor: getColorFromVariant(variant),
        },
        ':active': {
          backgroundColor: theme.isInverted
            ? theme.palette.themePrimary
            : theme.palette.themeDarker,
          transform:
            rotate !== 0 ? `rotate(${rotate}deg) scale(0.98)` : 'scale(0.98)',
        },
        ':disabled': {
          backgroundColor: isOutlined
            ? 'transparent'
            : theme.palette.neutralLight,
          color: theme.palette.neutralTertiary,
          border: isOutlined
            ? `1px solid ${theme.palette.neutralTertiary}`
            : 'none',
        },
      },
    },
    label: {
      fontWeight: theme.typography.fontWeights.regular as 400,
      fontSize: 'inherit',
      color: 'inherit',
    },
    icon: {
      color: 'inherit',
    },
  };

  const iconProps: IIconProps | undefined =
    typeof icon === 'string' ? { iconName: icon } : icon;

  if (showIconOnly && icon) {
    return (
      <IconButton
        {...props}
        iconProps={iconProps}
        styles={buttonStyles}
        className={className}
      />
    );
  }

  const ButtonComponent = variant === 'primary' ? PrimaryButton : DefaultButton;

  return (
    <ButtonComponent
      {...props}
      iconProps={iconProps}
      styles={buttonStyles}
      className={className}
    >
      {iconPosition === 'start' && icon && (
        <span className='ms-Button-icon'>
          <i
            className={`ms-Icon ms-Icon--${typeof icon === 'string' ? icon : (icon as IIconProps).iconName}`}
          />
        </span>
      )}
      {children || text}
      {iconPosition === 'end' && icon && (
        <span className='ms-Button-icon'>
          <i
            className={`ms-Icon ms-Icon--${typeof icon === 'string' ? icon : (icon as IIconProps).iconName}`}
          />
        </span>
      )}
    </ButtonComponent>
  );
};

export default FluentButton;
