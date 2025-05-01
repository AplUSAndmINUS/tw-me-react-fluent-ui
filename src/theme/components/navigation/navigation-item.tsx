// src/theme/components/navigation/NavigationItem.tsx
import React from 'react';

import { useAppTheme } from '../../ThemeProvider';
import { createTypographyStyles } from './settings/fontsize-settings';
import { View } from '@/store/store-specs/navigationStore';
import { FluentIconProps } from '../fluent-icon/fluent-icon';

interface NavItem {
  label: string;
  path: string;
  view: View;
  icon: React.ReactElement<FluentIconProps>;
}

interface NavigationItemProps {
  item: NavItem;
  isHovered: boolean;
  getHoverProps: (path: string) => any;
  onClick: () => void;
}

export const NavigationItem: React.FC<NavigationItemProps> = ({
  item,
  isHovered,
  getHoverProps,
  onClick,
}) => {
  const { theme, layoutPreference } = useAppTheme();
  const isLeftHanded = layoutPreference === 'left-handed';
  const typographyStyles = createTypographyStyles(theme);

  const styles = {
    navItem: {
      textDecoration: 'none',
      textAlign: isLeftHanded
        ? 'left'
        : ('right' as React.CSSProperties['textAlign']),
      fontFamily: theme.typography.fonts.medium.fontFamily,
      fontSize: theme.typography.fonts.medium.fontSize,
      fontWeight: theme.typography.fonts.medium.fontWeight,
      letterSpacing: theme.typography.fonts.medium.letterSpacing,
      width: '95%',
      cursor: 'pointer',
      maxWidth: '400px',
      borderBottom: `1px solid ${theme.palette.themeSecondary}`,
      paddingBlock: 'clamp(0.5rem, 1.5vh, 1rem)',
      display: 'flex',
      justifyContent: isLeftHanded ? 'flex-start' : 'flex-end',
      borderWidth: isHovered ? '2px' : '1px',
      transition: 'all 0.2s ease-in-out',
    },
    navTooltip: {
      ...typographyStyles.modalTitle,
      color: theme.palette.themePrimary,
      transform: `translateX(${isHovered ? (isLeftHanded ? '6px' : '-6px') : '0'}) scale(${isHovered ? 1.07 : 1})`,
      transition: `${theme.themeMode === 'high-contrast' ? 'none' : 'font-weight 0.1s ease-in-out, all 0.2s ease-in-out'}`,
    },
  };

  return (
    <div onClick={onClick} {...getHoverProps(item.path)} style={styles.navItem}>
      <h2 style={styles.navTooltip}>{item.label}</h2>
    </div>
  );
};
