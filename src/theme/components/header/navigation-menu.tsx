// src/theme/components/navigation/NavigationMenu.tsx
import React from 'react';
import { useAppTheme } from '../../ThemeProvider';
import {
  useNavigationStore,
  View,
} from '../../../store/store-specs/navigationStore';
import { useMultiHoverState } from '../../hooks/useHoverState';
import { LayoutGrid } from '../../layouts/LayoutGrid';
import { NavigationItem } from './navigation-item';
import { SocialLinks } from './social-links';
import ModalTitle from './navigation-modal-title';
import { navItems } from './navigation.config';
import LinktreeLogo from '../../../assets/svgs/LinktreeLogo';

interface NavigationMenuProps {
  onClose: () => void;
}

export const NavigationMenu: React.FC<NavigationMenuProps> = ({ onClose }) => {
  const { layoutPreference } = useAppTheme();
  const { navigateToView } = useNavigationStore();
  const isLeftHanded = layoutPreference === 'left-handed';
  const { isHovered: isNavHovered, getHoverProps: getNavHoverProps } =
    useMultiHoverState();

  const styles = {
    root: {
      display: 'flex',
      flexDirection: 'column' as const,
      height: '100%',
    },
    contentContainer: {
      flex: '1 1 auto',
      overflowY: 'auto' as const,
      display: 'flex',
      flexDirection: 'column' as const,
      minHeight: 0,
      padding: '0 2rem',
    },
  };

  const handleNavigation = (view: View) => {
    navigateToView(view);
    onClose();
  };

  return (
    <div style={styles.root}>
      <ModalTitle title='Menu' />
      <div style={styles.contentContainer}>
        <LayoutGrid
          display='flex'
          flexDirection='column'
          alignItems={isLeftHanded ? 'flex-start' : 'flex-end'}
          justifyContent='center'
          gap='clamp(0.5rem, 0.5vh, 1rem)'
          margin={0}
          width='100%'
        >
          {navItems.map((item) => (
            <NavigationItem
              key={item.path}
              item={item}
              isHovered={isNavHovered(item.path)}
              getHoverProps={getNavHoverProps}
              onClick={() => handleNavigation(item.view)}
            />
          ))}
          <a
            href='https://linktr.ee/aplusandminus'
            rel='noreferrer noopener'
            target='_blank'
            style={{
              margin: '1rem 0',
            }}
          >
            <LinktreeLogo />
          </a>
        </LayoutGrid>
      </div>
      <SocialLinks />
    </div>
  );
};
