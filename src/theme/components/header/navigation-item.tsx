// src/theme/components/navigation/NavigationItem.tsx
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

import { useAppTheme } from '../../ThemeProvider';
import { createTypographyStyles } from './settings/fontsize-settings';
import { FluentIconProps } from '../fluent-icon/fluent-icon';
import { ROUTE_PATHS } from '../../../routing/routes';

interface NavItem {
  label: string;
  path: string;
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
      fontSize: theme.typography.fonts.homeH3.fontSize,
      fontWeight: isHovered ? 600 : 200,
      fontVariationSettings:
        theme.typography.fonts.medium.fontVariationSettings,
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
      ...typographyStyles.menuTitle,
      color: theme.palette.themePrimary,
      fontVariationSettings: isHovered ? '"wght" 600' : '"wght" 200',
      transform: `translateX(${isHovered ? (isLeftHanded ? '6px' : '-6px') : '0'}) scale(${isHovered ? 1.07 : 1})`,
      transition: `${theme.themeMode === 'high-contrast' ? 'none' : 'font-variation-settings 0.2s ease-in-out, all 0.2s ease-in-out'}`,
    },
  };

  return (
    <>
      {ROUTE_PATHS.filter((route) => route.label.includes('Onboarding')).map(
        (route) => (
          <div
            onClick={onClick}
            {...getHoverProps(route.path)}
            style={styles.navItem}
            key={route.path}
          >
            <Link to={route.path}>
              <h2 style={styles.navTooltip}>{route.label}</h2>
            </Link>
          </div>
        )
      )}
    </>
  );
};
