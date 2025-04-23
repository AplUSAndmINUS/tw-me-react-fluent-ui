import React from 'react';

import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useAppTheme } from '../../ThemeProvider';
import { GridContainer } from '../../layouts/grid-components';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { FluentIconProps } from '../fluent-icon/fluent-icon';
import LinktreeLogo from '../../../assets/svgs/LinktreeLogo';
import { getSocialIcons } from '../../../services/constants/social-icons';
import { useHoverState, useMultiHoverState } from '../../hooks/useHoverState';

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
  const [isThemeFading, setIsThemeFading] = React.useState(false);
  const [isThemeHovered, themeHoverProps] = useHoverState();
  const [isSettingsHovered, settingsHoverProps] = useHoverState();
  const [isMenuHovered, menuHoverProps] = useHoverState();
  const { isHovered: isSocialHovered, getHoverProps: getSocialHoverProps } =
    useMultiHoverState();
  const { isHovered: isNavHovered, getHoverProps: getNavHoverProps } =
    useMultiHoverState();

  const { layoutPreference, theme, themeMode, toggleTheme } = useAppTheme();
  const isDesktop = useMediaQuery('(min-width: 1366px)');
  const isLeftHanded = layoutPreference === 'left-handed';

  const getIconSize = () => (isDesktop ? 'large' : 'medium');

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleThemeClick = () => {
    setIsThemeFading(true);
    setTimeout(() => {
      toggleTheme();
      setIsThemeFading(false);
    }, 150); // Half of transition duration for smooth crossfade
  };

  const menuStyles = {
    root: {
      transform: isMobileMenuOpen
        ? 'translateX(0)'
        : `translateX(${isLeftHanded ? '-100%' : '100%'})`,
      transition: 'transform 0.3s ease-in-out',
      background: theme.gradients[theme.isInverted ? 'dark' : 'light'].menu,
      zIndex: theme.zIndices.menu,
      boxShadow: theme.shadows.menu,
    },
    menuButtonWithText: {
      backgroundColor: 'transparent',
      border: 'none',
      position: 'relative' as const,
      width: '40px',
      height: '40px',
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.xxs,
      cursor: 'pointer',
      padding: theme.spacing.s,
      color: theme.palette.neutralPrimary,
      margin: '0 4px',
      '&:focus': {
        outline: 'none',
      },
    },
    menuIcon: {
      fontSize: theme.typography.fontSizes.clamp6,
      transition: theme.animations.transitions.button,
      transform: isMobileMenuOpen ? 'rotate(180deg)' : 'rotate(0)',
    },
    menuText: {
      fontSize: theme.typography.fontSizes.clamp4,
      letterSpacing: theme.typography.letterSpacing.tight,
      fontWeight: theme.typography.fontWeights.semiBold,
      margin: '0',
      color: theme.palette.themePrimary,
      textTransform: 'lowercase' as const,
    },
    h2: {
      textAlign: (isLeftHanded
        ? 'left'
        : 'right') as React.CSSProperties['textAlign'],
      color: theme.palette.themePrimary,
      fontFamily: theme.typography.fonts.h2.fontFamily,
      fontSize: theme.typography.fonts.h2.fontSize,
      fontWeight: theme.typography.fonts.h3.fontWeight,
      letterSpacing: theme.typography.fonts.h2.letterSpacing,
      lineHeight: theme.typography.lineHeights.tight,
    },
    navItem: {
      textDecoration: 'none',
      textAlign: (isLeftHanded
        ? 'left'
        : 'right') as React.CSSProperties['textAlign'],
      color: theme.palette.themePrimary,
      fontFamily: theme.typography.fonts.medium.fontFamily,
      fontSize: theme.typography.fonts.medium.fontSize,
      fontWeight: theme.typography.fonts.medium.fontWeight,
      letterSpacing: theme.typography.fonts.medium.letterSpacing,
      width: '75vw',
      borderBottom: `1px solid ${theme.palette.themeSecondary}`,
      paddingBottom: theme.spacing.s,
      display: 'flex',
      justifyContent: isLeftHanded ? 'flex-start' : 'flex-end',
      '& > svg': {
        alignSelf: isLeftHanded ? 'flex-start' : 'flex-end',
        width: '120px',
        height: '25px',
      },
    },
    navTooltip: {
      position: 'absolute',
      top: '50%',
      [isLeftHanded ? 'left' : 'right']: '100%',
      transform: 'translateY(-50%)',
      padding: `${theme.spacing.xs} ${theme.spacing.s}`,
      backgroundColor: theme.palette.neutralLight,
      color: theme.palette.neutralPrimary,
      borderRadius: '4px',
      boxShadow: theme.shadows.tooltip,
    },
  };

  return (
    <>
      {/* Mobile Navigation */}
      {!isDesktop && (
        <>
          <GridContainer
            display='flex'
            flexDirection='row'
            justifyContent={isLeftHanded ? 'flex-start' : 'flex-end'}
            alignItems='center'
            position='fixed'
            gap='1.5rem'
            top={0}
            right={isLeftHanded ? 'auto' : 0}
            left={isLeftHanded ? 0 : 'auto'}
            padding={theme.spacing.l}
            style={{
              zIndex: theme.zIndices.menu + 1,
              backgroundColor: 'transparent',
            }}
          >
            <button
              type='button'
              style={menuStyles.menuButtonWithText}
              onClick={handleThemeClick}
              {...themeHoverProps}
            >
              <FluentIcon
                iconName={themeMode === 'dark' ? 'Contrast' : 'Light'}
                size='large'
                color={theme.palette.themePrimary}
                style={{
                  ...menuStyles.menuIcon,
                  opacity: isThemeFading ? 0 : 1,
                  transition:
                    'opacity 0.3s ease-in-out, transform 0.3s ease-in-out',
                  transform: `${themeMode === 'light' ? 'scale(1.15)' : 'scale(1)'} ${isThemeHovered ? 'rotate(90deg)' : 'rotate(0)'}`,
                }}
              />
              <span
                style={{
                  ...menuStyles.menuText,
                  position: 'absolute',
                  top: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  opacity: isThemeHovered ? 1 : 0,
                  visibility: isThemeHovered ? 'visible' : 'hidden',
                  transition:
                    'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
                }}
              >
                Toggle Theme
              </span>
            </button>
            <button
              type='button'
              style={menuStyles.menuButtonWithText}
              {...settingsHoverProps}
            >
              <FluentIcon
                iconName={'Settings'}
                size='large'
                color={theme.palette.themePrimary}
                style={{
                  ...menuStyles.menuIcon,
                  transform: isSettingsHovered ? 'rotate(90deg)' : 'rotate(0)',
                  transition: 'transform 0.3s ease-in-out',
                }}
              />
              <span
                style={{
                  ...menuStyles.menuText,
                  position: 'absolute',
                  top: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  opacity: isSettingsHovered ? 1 : 0,
                  visibility: isSettingsHovered ? 'visible' : 'hidden',
                  transition:
                    'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
                }}
              >
                Settings
              </span>
            </button>
            <button
              type='button'
              onClick={toggleMenu}
              style={menuStyles.menuButtonWithText}
              {...menuHoverProps}
            >
              <FluentIcon
                iconName={isMobileMenuOpen ? 'ChromeClose' : 'GlobalNavButton'}
                size='large'
                color={theme.palette.themePrimary}
                style={{
                  ...menuStyles.menuIcon,
                  transform: `${isMenuHovered ? 'scale(1.15)' : 'scale(1)'} ${isMobileMenuOpen ? 'rotate(180deg)' : 'rotate(0)'}`,
                  transition: 'transform 0.3s ease-in-out',
                }}
              />
              <span
                style={{
                  ...menuStyles.menuText,
                  position: 'absolute',
                  top: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  opacity: isMenuHovered && !isMobileMenuOpen ? 1 : 0,
                  visibility:
                    isMenuHovered && !isMobileMenuOpen ? 'visible' : 'hidden',
                  transition:
                    'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
                }}
              >
                Menu
              </span>
              <span
                style={{
                  ...menuStyles.menuText,
                  position: 'absolute',
                  top: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  opacity: isMenuHovered && isMobileMenuOpen ? 1 : 0,
                  visibility:
                    isMenuHovered && isMobileMenuOpen ? 'visible' : 'hidden',
                  transition:
                    'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
                }}
              >
                Close
              </span>
            </button>
          </GridContainer>

          <GridContainer
            display='flex'
            flexDirection='column'
            position='fixed'
            top={0}
            right={isLeftHanded ? 'auto' : 0}
            left={isLeftHanded ? 0 : 'auto'}
            height='100vh'
            width='100vw'
            style={menuStyles.root}
          >
            <GridContainer
              display='flex'
              flexDirection='column'
              gap='0.25rem'
              alignItems='center'
              justifyContent='center'
              padding='2rem 0'
            >
              <h2 style={menuStyles.h2}>&nbsp;</h2>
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
                  {...getNavHoverProps(item.path)}
                  style={{
                    ...menuStyles.navItem,
                    transform: `scale(${isNavHovered(item.path) ? 1.15 : 1})`,
                    transition: 'transform 0.3s ease-in-out',
                  }}
                >
                  <h2 style={menuStyles.h2}>{item.label}</h2>
                </a>
              ))}
              <a
                key={'Linktree'}
                href={'https://linktr.ee/aplusandminus'}
                target='_blank'
                rel='noreferrer'
                style={{
                  ...menuStyles.navItem,
                  borderBottom: 'none',
                  paddingTop: '0.5rem',
                }}
              >
                <LinktreeLogo
                  isDarkMode={themeMode === 'dark'}
                  className='linktree-logo'
                />
              </a>
            </GridContainer>
            <GridContainer
              display='flex'
              flexDirection='row'
              alignItems='center'
              justifyContent='space-between'
              gap='1rem'
              position='absolute'
              left={0}
              right={0}
              bottom={0}
              padding='2rem'
              style={{
                backgroundColor:
                  theme.gradients[theme.isInverted ? 'dark' : 'light'].menu,
                borderTop: `1px solid ${theme.palette.themeSecondary}`,
                width: '100%',
              }}
            >
              {getSocialIcons().map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target='_blank'
                  rel='noreferrer'
                  {...getSocialHoverProps(item.url)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '24px',
                    height: '24px',
                  }}
                >
                  {typeof item.iconName === 'string' ? (
                    <FluentIcon
                      iconName={item.iconName}
                      size='medium'
                      color={theme.palette.themePrimary}
                      style={{
                        transform: `scale(${isSocialHovered(item.url) ? 1.15 : 1})`,
                        transition: 'transform 0.3s ease-in-out',
                      }}
                    />
                  ) : (
                    React.isValidElement(item.iconName) &&
                    React.cloneElement(
                      item.iconName as React.ReactElement<any>,
                      {
                        style: {
                          transform: `scale(${isSocialHovered(item.url) ? 1.15 : 1})`,
                          transition: 'transform 0.3s ease-in-out',
                        } as React.CSSProperties,
                      }
                    )
                  )}
                </a>
              ))}
            </GridContainer>
          </GridContainer>
        </>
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
