import React from 'react';
import { Icon } from '@fluentui/react';
import { mergeStyles, IStyle } from '@fluentui/merge-styles';

import { useAppTheme } from '../../ThemeProvider';

export interface FluentIconProps {
  iconName: string;
  size?: 'small' | 'medium' | 'large';
  color?: string;
  className?: string;
  style?: IStyle;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
}

export const FluentIcon: React.FC<FluentIconProps> = ({
  iconName,
  size = 'medium',
  color,
  className,
  style,
  variant,
}) => {
  const { fluentTheme } = useAppTheme();

  const getVariantColor = () => {
    switch (variant) {
      case 'primary':
        return fluentTheme.palette.themePrimary;
      case 'secondary':
        return fluentTheme.palette.themeSecondary;
      case 'success':
        return fluentTheme.palette.green;
      case 'warning':
        return fluentTheme.palette.yellow;
      case 'error':
        return fluentTheme.palette.red;
      case 'info':
        return fluentTheme.palette.blue;
      default:
        return color;
    }
  };

  const iconStyles: IStyle = Object.assign(
    {
      fontSize:
        size === 'small'
          ? fluentTheme.spacing.s
          : size === 'large'
            ? fluentTheme.spacing.l
            : fluentTheme.spacing.m,
      color: getVariantColor(),
    },
    style
  );

  return (
    <Icon iconName={iconName} className={mergeStyles(iconStyles, className)} />
  );
};
