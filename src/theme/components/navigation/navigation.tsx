import React from 'react';

import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useAppTheme } from '../../ThemeProvider';
import { GridContainer } from '../../layouts/grid-components';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { FluentIconProps } from '../fluent-icon/fluent-icon';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactElement<FluentIconProps>;
}

const navItems: NavItem[] = [
  {
    label: 'home',
    path: '/',
    icon: <FluentIcon iconName='HomeSolid' />,
  },
  {
    label: 'about',
    path: '/about',
    icon: <FluentIcon iconName='TextDocumentShared' />,
  },
  {
    label: 'portfolio',
    path: '/portfolio',
    icon: <FluentIcon iconName='FolderQuery' />,
  },
  {
    label: 'blog',
    path: '/blog',
    icon: <FluentIcon iconName='TextDocumentShared' />,
  },
  {
    label: 'events',
    path: '/events',
    icon: <FluentIcon iconName='Calendar' />,
  },
  {
    label: 'contact',
    path: '/contact',
    icon: <FluentIcon iconName='PublicContactCard' />,
  },
];

export const Navigation: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { layoutPreference } = useAppTheme();
  const isDesktop = useMediaQuery('(min-width: 1366px)');
  const isLeftHanded = layoutPreference === 'left-handed';

  const getIconSize = () => (isDesktop ? 'large' : 'medium');

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const menuStyles = {
    root: {
      transform: isMobileMenuOpen
        ? 'translateX(0)'
        : `translateX(${isLeftHanded ? '-100%' : '100%'})`,
      transition: 'transform 0.3s ease-in-out',
    },
    button: {
      position: 'absolute' as const,
      top: '1rem',
      right: isLeftHanded ? '-3rem' : 'auto',
      left: isLeftHanded ? 'auto' : '-3rem',
    },
    h3: {
      textAlign: isLeftHanded ? 'right' : ('left' as 'right' | 'left'),
    },
    navItem: {
      textDecoration: 'none',
      color: 'var(--text-primary)',
      fontSize: '1.5rem',
    },
    navTooltip: {
      position: 'absolute',
      top: '50%',
      [isLeftHanded ? 'left' : 'right']: '100%',
      transform: 'translateY(-50%)',
      padding: '0.5rem 1rem',
    },
  };

  return (
    <>
      {/* Mobile Navigation */}
      {!isDesktop && (
        <GridContainer
          display='flex'
          flexDirection='column'
          position='fixed'
          top={0}
          right={isLeftHanded ? 'auto' : 0}
          left={isLeftHanded ? 0 : 'auto'}
          height='100vh'
          width='250px'
          style={menuStyles.root}
        >
          <GridContainer
            display='flex'
            flexDirection='column'
            gap='0.25rem'
            alignItems='center'
            justifyContent='center'
          >
            <button
              type='button'
              onClick={toggleMenu}
              style={menuStyles.button}
              title='Toggle Menu'
            >
              <FluentIcon iconName='Menu' size={getIconSize()} />
            </button>
            <h3 style={menuStyles.h3}>Menu</h3>
          </GridContainer>

          <GridContainer
            display='flex'
            flexDirection='column'
            alignItems={isLeftHanded ? 'flex-start' : 'flex-end'}
            justifyContent='center'
            gap='1rem'
            padding='2rem'
          >
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                style={menuStyles.navItem}
              >
                <h3 style={menuStyles.h3}>{item.label}</h3>
              </a>
            ))}
          </GridContainer>
        </GridContainer>
      )}

      {/* Desktop Navigation */}
      {isDesktop && (
        <GridContainer
          display='flex'
          flexDirection='column'
          position='fixed'
          top={0}
          right={isLeftHanded ? 'auto' : 0}
          left={isLeftHanded ? 0 : 'auto'}
          height='100vh'
          width='60px'
          style={{
            backgroundColor: 'var(--background)',
            zIndex: 1000,
          }}
        >
          <GridContainer
            display='flex'
            flexDirection='column'
            gap='1rem'
            alignItems='center'
            padding='1rem'
          >
            {navItems.map((item) => (
              <div
                key={item.path}
                style={{
                  position: 'relative',
                  width: '100%',
                }}
              >
                <a
                  href={item.path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--background-light)',
                  }}
                >
                  {React.cloneElement(item.icon, { size: getIconSize() })}
                </a>
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    [isLeftHanded ? 'left' : 'right']: '100%',
                    transform: 'translateY(-50%)',
                    padding: '0.5rem 1rem',
                    backgroundColor: 'var(--background)',
                    borderRadius: '4px',
                    transition: 'all 0.2s ease-in-out',
                    opacity: 0,
                    visibility: 'hidden',
                  }}
                  className='nav-tooltip'
                >
                  {item.label}
                </div>
              </div>
            ))}
          </GridContainer>
        </GridContainer>
      )}
    </>
  );
};

export default Navigation;
