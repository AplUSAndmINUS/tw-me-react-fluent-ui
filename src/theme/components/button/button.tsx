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
        return theme.themeMode === 'high-contrast'
          ? theme.palette.themePrimary
          : theme.isInverted
            ? theme.palette.themeDark
            : theme.palette.themePrimary;
      case 'secondary':
        return theme.palette.themeSecondary;
      case 'tertiary':
        return theme.palette.themeTertiary;
      case 'success':
        return theme.themeMode === 'protanopia'
          ? theme.palette.neutralQuaternaryAlt
          : theme.semanticColors.successText;
      case 'error':
        return theme.themeMode === 'protanopia'
          ? theme.palette.neutralQuaternary
          : theme.semanticColors.errorText;
      case 'warning':
        return theme.semanticColors.warningText;
      case 'info':
        return theme.palette.themeTertiary;
      default:
        return theme.isInverted
          ? theme.palette.themeDark
          : theme.palette.themePrimary;
    }
  };

  const buttonStyles: IButtonStyles = {
    root: {
      backgroundColor: isOutlined
        ? 'transparent'
        : getColorFromVariant(variant),
      color: isOutlined ? getColorFromVariant(variant) : theme.palette.white,
      border: isOutlined
        ? `1px solid ${getColorFromVariant(variant)}`
        : theme.themeMode === 'high-contrast'
          ? 'none'
          : '1px solid transparent',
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
        '&.ms-Button.ms-Button--primary': {
          backgroundColor: isOutlined
            ? 'transparent'
            : getColorFromVariant(variant),
          border: isOutlined
            ? `1px solid ${getColorFromVariant(variant)}`
            : '1px solid transparent',
          '&:hover': {
            backgroundColor: theme.palette.themeDarker,
            border: theme.palette.themeDarker,
            '& .ms-Button-flexContainer': {
              backgroundColor: 'inherit',
            },
          },
          '&:active': {
            backgroundColor: theme.palette.themeDarker,
            border: theme.palette.themeDarker,
            '& .ms-Button-flexContainer': {
              backgroundColor: 'inherit',
            },
          },
        },
        ':hover': {
          backgroundColor:
            theme.themeMode === 'high-contrast'
              ? theme.palette.white
              : getColorFromVariant(variant),
          color:
            theme.themeMode === 'high-contrast'
              ? theme.palette.white
              : theme.palette.white,
          border:
            theme.themeMode === 'high-contrast'
              ? 'none'
              : `1px solid ${getColorFromVariant(variant)}`,
        },
        ':active': {
          backgroundColor:
            theme.themeMode === 'high-contrast'
              ? theme.palette.white
              : theme.isInverted
                ? theme.palette.themeDark
                : theme.palette.themeDarker,
          transform:
            theme.themeMode === 'high-contrast'
              ? rotate !== 0
                ? `rotate(${rotate}deg)`
                : 'none'
              : rotate !== 0
                ? `rotate(${rotate}deg) scale(0.98)`
                : 'scale(0.98)',
          border:
            theme.themeMode === 'high-contrast'
              ? 'none'
              : `1px solid ${getColorFromVariant(variant)}`,
        },
        ':disabled': {
          backgroundColor: isOutlined
            ? 'transparent'
            : theme.themeMode === 'high-contrast'
              ? theme.palette.neutralTertiary
              : theme.palette.neutralLight,
          color:
            theme.themeMode === 'high-contrast'
              ? theme.palette.neutralTertiary
              : theme.palette.neutralTertiary,
          border: isOutlined
            ? `1px solid ${theme.palette.neutralTertiary}`
            : theme.themeMode === 'high-contrast'
              ? 'none'
              : 'none',
          cursor: 'not-allowed',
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
