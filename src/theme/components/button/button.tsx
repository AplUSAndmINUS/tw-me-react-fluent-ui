import React from 'react';
import {
  PrimaryButton,
  DefaultButton,
  IconButton,
  IButtonProps,
  IButtonStyles,
  IIconProps,
} from '@fluentui/react';

// Store
import { useAppTheme } from '../../ThemeProvider';
import { useIsMobileLandscape } from '../../hooks/useMediaQuery';

// Styles
import './button.scss';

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
  isAnimated?: boolean;
  isDisabled?: boolean;
  isLoading?: boolean;
  size?: 'small' | 'medium' | 'large';
  children?: React.ReactNode;
  className?: string;
  icon?: string | IIconProps;
  iconPosition?: 'start' | 'end';
  showIconOnly?: boolean;
  rotate?: number;
  text?: string;
  nudged?: boolean;
  fullWidth?: boolean;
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
  isAnimated = false,
  isDisabled = false,
  isLoading = false,
  nudged = false,
  fullWidth = false,
  ...props
}) => {
  const { theme } = useAppTheme();
  const isMobileLandscape = useIsMobileLandscape();
  const [removeNudge, setRemoveNudge] = React.useState(false);

  React.useEffect(() => {
    if (nudged) {
      setTimeout(() => setRemoveNudge(true), 500);
    }
  }, [nudged]);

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

  const getLighterColor = (variant: string) => {
    if (isOutlined) {
      return getColorFromVariant(variant);
    }
    switch (variant) {
      case 'primary':
        return theme.themeMode === 'high-contrast'
          ? theme.palette.themeLighter
          : theme.isInverted
            ? theme.palette.themeLighter
            : theme.palette.themeLighter;
      case 'secondary':
        return theme.palette.themeLighterAlt;
      case 'tertiary':
        return theme.palette.themeLighter;
      case 'success':
        return theme.themeMode === 'protanopia'
          ? theme.palette.neutralLight
          : theme.palette.neutralLight;
      case 'error':
        return theme.themeMode === 'protanopia'
          ? theme.palette.neutralLight
          : theme.palette.neutralLight;
      case 'warning':
        return theme.palette.neutralLight;
      case 'info':
        return theme.palette.themeLighter;
      default:
        return theme.isInverted
          ? theme.palette.themeLighter
          : theme.palette.themeLighter;
    }
  };

  const getBorderStyle = () => {
    if (isOutlined) {
      return `1px solid ${getColorFromVariant(variant)}`;
    }
    return theme.themeMode === 'high-contrast'
      ? 'none'
      : '1px solid transparent';
  };

  const getBackgroundColor = () => {
    return isOutlined ? 'transparent' : getColorFromVariant(variant);
  };

  const getTextColor = () => {
    return isOutlined ? getColorFromVariant(variant) : theme.palette.white;
  };

  const getFontSize = () => {
    return size === 'large'
      ? isMobileLandscape
        ? theme.typography.fontSizes.clamp4
        : theme.typography.fontSizes.lg
      : fullWidth
        ? theme.typography.fontSizes.clamp5
        : theme.typography.fonts.medium.fontSize;
  };

  const getPadding = () => {
    switch (size) {
      case 'small':
        return '0.25rem 0.5rem';
      case 'large':
        return '10px 20px';
      default:
        return '8px 16px';
    }
  };

  const getShadow = () => {
    if (isOutlined) {
      return '0 0 0 1px rgba(0, 0, 0, 0.2)';
    }
    return '0 2px 4px rgba(0,0,0,0.08)';
  };

  const getTransform = () => {
    if (rotate !== 0) {
      return `rotate(${rotate}deg)`;
    }
    return 'none';
  };

  const getActiveTransform = () => {
    if (theme.themeMode === 'high-contrast') {
      return rotate !== 0 ? `rotate(${rotate}deg)` : 'none';
    }
    return rotate !== 0 ? `rotate(${rotate}deg) scale(0.98)` : 'scale(0.98)';
  };

  const getDisabledStyles = () => ({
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
  });

  const buttonStyles: IButtonStyles = {
    root: {
      backgroundColor: getBackgroundColor(),
      color: getTextColor(),
      border: getBorderStyle(),
      transition: 'all 0.2s ease-in-out',
      fontFamily: theme.typography.fonts.medium.fontFamily,
      boxShadow: getShadow(),
      width: fullWidth ? '100%' : 'auto',
      fontSize: getFontSize(),
      transform: getTransform(),
      padding: getPadding(),
      animation:
        nudged && !removeNudge ? 'nudgeInKeyframes 0.5s ease-in-out' : 'none',
      textTransform: 'lowercase',
      selectors: {
        ':hover': {
          ...(isOutlined
            ? {
                backgroundColor: getColorFromVariant(variant),
                color:
                  variant === 'warning'
                    ? theme.palette.black
                    : theme.palette.white,
                border: `1px solid ${getColorFromVariant(variant)}`,
              }
            : {
                backgroundColor: getLighterColor(variant),
                color: theme.palette.black,
                border: `1px solid ${getLighterColor(variant)}`,
              }),
        },
        ':active': {
          backgroundColor:
            theme.themeMode === 'high-contrast'
              ? theme.palette.white
              : theme.isInverted
                ? theme.palette.themeDark
                : theme.palette.themeDarker,
          transform: getActiveTransform(),
          border:
            theme.themeMode === 'high-contrast'
              ? 'none'
              : `1px solid ${getColorFromVariant(variant)}`,
        },
        ':disabled': getDisabledStyles(),
        '&.ms-Button--primary': {
          backgroundColor: getBackgroundColor(),
          border: getBorderStyle(),
          selectors: {
            ':hover': isOutlined
              ? {
                  backgroundColor: getColorFromVariant(variant),
                  color:
                    variant === 'warning'
                      ? theme.palette.black
                      : theme.palette.white,
                  border: `1px solid ${getColorFromVariant(variant)}`,
                }
              : {
                  backgroundColor: `${getLighterColor(variant)} !important`,
                  color: `${theme.palette.black} !important`,
                  border: `1px solid ${getLighterColor(variant)} !important`,
                },
          },
        },
        '&.ms-Button': {
          selectors: {
            ':hover': isOutlined
              ? {
                  backgroundColor: getColorFromVariant(variant),
                  color:
                    variant === 'warning'
                      ? theme.palette.black
                      : theme.palette.white,
                  border: `1px solid ${getColorFromVariant(variant)}`,
                }
              : {
                  backgroundColor: `${getLighterColor(variant)} !important`,
                  color: `${theme.palette.black} !important`,
                  border: `1px solid ${getLighterColor(variant)} !important`,
                },
          },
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
