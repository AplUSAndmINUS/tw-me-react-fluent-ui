import React from 'react';

import {
  useDeviceType,
  useIsTablet,
  useIsDesktop,
  useIsLargeDesktop,
} from '../../hooks/useMediaQuery';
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
  const [isMenuOpen, setisMenuOpen] = React.useState(false);
  const [isThemeFading, setIsThemeFading] = React.useState(false);
  const [isThemeHovered, themeHoverProps] = useHoverState();
  const [isSettingsHovered, settingsHoverProps] = useHoverState();
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);
  const [isMenuHovered, menuHoverProps] = useHoverState();
  const { isHovered: isSocialHovered, getHoverProps: getSocialHoverProps } =
    useMultiHoverState();
  const { isHovered: isNavHovered, getHoverProps: getNavHoverProps } =
    useMultiHoverState();
  const menuRef = React.useRef<HTMLDivElement>(null);

  const { layoutPreference, theme, themeMode, toggleTheme } = useAppTheme();
  const isTablet = useIsTablet();
  const isDesktop = useIsDesktop();
  const isLargeDesktop = useIsLargeDesktop();
  const { windowHeight } = useDeviceType();
  const isLeftHanded = layoutPreference === 'left-handed';

  const handleMenuButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setisMenuOpen((prev) => !prev);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setisMenuOpen(false);
  };

  const handleThemeClick = () => {
    setIsThemeFading(true);
    setTimeout(() => {
      toggleTheme();
      setIsThemeFading(false);
    }, 150);
  };

  const menuStyles = {
    root: {
      transform: isMenuOpen
        ? 'translateX(0)'
        : `translateX(${isLeftHanded ? '-100%' : '100%'})`,
      transition: 'transform 0.3s ease-in-out',
      background: theme.gradients[theme.isInverted ? 'dark' : 'light'].menu,
      zIndex: theme.zIndices.menu,
      boxShadow: theme.shadows.menu,
      width: isLargeDesktop
        ? '33vw'
        : isDesktop
          ? '40vw'
          : isTablet
            ? '50vw'
            : '100vw',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column' as const,
    },
    backdrop: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      opacity: isMenuOpen ? (themeMode === 'dark' ? 0.3 : 0.8) : 0,
      backgroundColor:
        themeMode === 'dark'
          ? theme.palette.themeDark
          : theme.palette.themePrimary,
      zIndex: theme.zIndices.menu - 1,
      display: 'block',
      cursor: 'pointer',
      transition: 'opacity 0.4s ease-in-out',
      pointerEvents: isMenuOpen ? ('auto' as const) : ('none' as const),
    },
    menuButtonWithText: {
      backgroundColor: 'transparent',
      border: 'none',
      position: 'relative' as const,
      width: windowHeight < 700 ? '32px' : '40px',
      height: windowHeight < 700 ? '32px' : '40px',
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
      fontSize:
        windowHeight < 700
          ? theme.typography.fontSizes.clamp5
          : theme.typography.fontSizes.clamp6,
      transition: theme.animations.transitions.button,
      transform: isMenuOpen ? 'rotate(180deg)' : 'rotate(0)',
    },
    menuText: {
      fontSize:
        windowHeight < 700
          ? theme.typography.fontSizes.clamp3
          : theme.typography.fontSizes.clamp4,
      letterSpacing: theme.typography.letterSpacing.tight,
      fontWeight: theme.typography.fontWeights.semiBold,
      margin: '0',
      color: theme.palette.themePrimary,
      textTransform: 'lowercase' as const,
    },
    navTooltip: {
      textAlign: (isLeftHanded
        ? 'left'
        : 'right') as React.CSSProperties['textAlign'],
      color: theme.palette.themePrimary,
      fontFamily: theme.typography.fonts.h2.fontFamily,
      fontSize:
        windowHeight < 700
          ? theme.typography.fonts.h3.fontSize
          : theme.typography.fonts.h2.fontSize,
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
      width: isLargeDesktop
        ? '25vw'
        : isDesktop
          ? '33vw'
          : isTablet
            ? '40vw'
            : '75vw',
      maxWidth: isLargeDesktop ? '350px' : 'none',
      borderBottom: `1px solid ${theme.palette.themeSecondary}`,
      paddingBottom: theme.spacing.s,
      display: 'flex',
      justifyContent: isLeftHanded ? 'flex-start' : 'flex-end',
      transition: 'border-width 0.1s ease-in-out',
      '& > svg': {
        alignSelf: isLeftHanded ? 'flex-start' : 'flex-end',
        width: '120px',
        height: '25px',
      },
    },
  };

  return (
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
          onClick={() => setIsSettingsOpen(!isSettingsOpen)}
        >
          <FluentIcon
            iconName={isSettingsOpen ? 'ChromeClose' : 'Settings'}
            size='large'
            color={theme.palette.themePrimary}
            style={{
              ...menuStyles.menuIcon,
              transform: `${isSettingsHovered ? 'rotate(90deg)' : 'rotate(0)'} ${isSettingsOpen ? 'rotate(180deg)' : 'rotate(0)'}`,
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
          onClick={handleMenuButtonClick}
          style={menuStyles.menuButtonWithText}
          {...menuHoverProps}
        >
          <FluentIcon
            iconName={isMenuOpen ? 'ChromeClose' : 'GlobalNavButton'}
            size='large'
            color={theme.palette.themePrimary}
            style={{
              ...menuStyles.menuIcon,
              transform: `${isMenuHovered ? 'scale(1.15)' : 'scale(1)'} ${isMenuOpen ? 'rotate(180deg)' : 'rotate(0)'}`,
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
              opacity: isMenuHovered && !isMenuOpen ? 1 : 0,
              visibility: isMenuHovered && !isMenuOpen ? 'visible' : 'hidden',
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
              opacity: isMenuHovered && isMenuOpen ? 1 : 0,
              visibility: isMenuHovered && isMenuOpen ? 'visible' : 'hidden',
              transition:
                'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
            }}
          >
            Close
          </span>
        </button>
      </GridContainer>

      {/* Backdrop */}
      <div style={menuStyles.backdrop} onClick={handleBackdropClick} />

      {/* Menu */}
      <div ref={menuRef}>
        <GridContainer
          display='flex'
          flexDirection='column'
          position='fixed'
          top={0}
          right={isLeftHanded ? 'auto' : 0}
          left={isLeftHanded ? 0 : 'auto'}
          height='100vh'
          style={menuStyles.root}
        >
          {/* Header with empty space */}
          <GridContainer
            display='flex'
            flexDirection='column'
            gap='0.25rem'
            alignItems='center'
            justifyContent='center'
            padding='2rem 0'
            style={{ flexShrink: 0 }}
          >
            {windowHeight >= 700 && (
              <h2 style={menuStyles.navTooltip}>&nbsp;</h2>
            )}
          </GridContainer>

          {/* Scrollable content */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '0 2rem' }}>
            <GridContainer
              display='flex'
              flexDirection='column'
              alignItems={isLeftHanded ? 'flex-start' : 'flex-end'}
              justifyContent='center'
              gap='1rem'
              margin={windowHeight < 700 ? '0.75rem 0 0' : '0'}
            >
              {navItems.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  {...getNavHoverProps(item.path)}
                  style={{
                    ...menuStyles.navItem,
                    borderWidth: isNavHovered(item.path) ? '2px' : '1px',
                  }}
                >
                  <h2
                    style={{
                      ...menuStyles.navTooltip,
                      transform: `translateX(${isNavHovered(item.path) ? (isLeftHanded ? '6px' : '-6px') : '0'})`,
                      transition: 'transform 0.3s ease-in-out',
                    }}
                  >
                    {item.label}
                  </h2>
                </a>
              ))}
              <a
                key={'Linktree'}
                href={'https://linktr.ee/aplusandminus'}
                target='_blank'
                rel='noreferrer'
                {...getNavHoverProps('https://linktr.ee/aplusandminus')}
                style={{
                  ...menuStyles.navItem,
                  borderBottom: 'none',
                  paddingTop: '0.5rem',
                  transform: `scale(${isNavHovered('https://linktr.ee/aplusandminus') ? 1.1 : 1})`,
                  transition: 'transform 0.3s ease-in-out',
                }}
              >
                <LinktreeLogo isDarkMode={themeMode === 'dark'} />
              </a>
            </GridContainer>
          </div>

          {/* Fixed footer with social icons */}
          <GridContainer
            display='flex'
            flexDirection='row'
            alignItems='center'
            justifyContent='space-between'
            gap='1rem'
            padding={windowHeight < 700 ? '1rem 2rem' : '2rem'}
            style={{
              backgroundColor:
                theme.gradients[theme.isInverted ? 'dark' : 'light'].menu,
              borderTop: `1px solid ${theme.palette.themeSecondary}`,
              width: '100%',
              flexShrink: 0,
            }}
          >
            {getSocialIcons().map((item) => (
              <div style={{ position: 'relative' }}>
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
                  <span
                    style={{
                      ...menuStyles.menuText,
                      position: 'absolute',
                      top: '100%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      opacity: isSocialHovered(item.url) ? 1 : 0,
                      visibility: isSocialHovered(item.url)
                        ? 'visible'
                        : 'hidden',
                      transition:
                        'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
                    }}
                  >
                    {item.tooltip}
                  </span>
                </a>
              </div>
            ))}
          </GridContainer>
        </GridContainer>
      </div>

      {/* Settings Panel */}
      {isSettingsOpen && (
        <GridContainer
          display='flex'
          flexDirection='column'
          position='fixed'
          top={0}
          right={isLeftHanded ? 'auto' : 0}
          left={isLeftHanded ? 0 : 'auto'}
          height='100vh'
          style={menuStyles.root}
        >
          {/* Add your settings content here */}
          <h2
            style={{
              ...menuStyles.navTooltip,
              marginBottom: theme.spacing.m,
            }}
          >
            Settings
          </h2>
          {/* Add settings options here */}
        </GridContainer>
      )}
    </>
  );
};

export default Navigation;
