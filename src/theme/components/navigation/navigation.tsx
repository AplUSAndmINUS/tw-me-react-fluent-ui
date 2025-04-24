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

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, title }) => {
  const { theme, themeMode, layoutPreference } = useAppTheme();
  const isTablet = useIsTablet();
  const isDesktop = useIsDesktop();
  const isLargeDesktop = useIsLargeDesktop();
  const isLeftHanded = layoutPreference === 'left-handed';

  const modalStyles = {
    root: {
      transform: isOpen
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
      opacity: isOpen ? (themeMode === 'dark' ? 0.3 : 0.8) : 0,
      backgroundColor:
        themeMode === 'dark'
          ? theme.palette.themeDark
          : theme.palette.themePrimary,
      zIndex: theme.zIndices.menu - 1,
      display: 'block',
      cursor: 'pointer',
      transition: 'opacity 0.4s ease-in-out',
      pointerEvents: isOpen ? ('auto' as const) : ('none' as const),
    },
  };

  return (
    <>
      <div style={modalStyles.backdrop} onClick={onClose} />
      <GridContainer
        display='flex'
        flexDirection='column'
        position='fixed'
        top={0}
        right={isLeftHanded ? 'auto' : 0}
        left={isLeftHanded ? 0 : 'auto'}
        height='100vh'
        style={modalStyles.root}
      >
        {children}
      </GridContainer>
    </>
  );
};

const MenuContent: React.FC = () => {
  const { theme, themeMode, layoutPreference } = useAppTheme();
  const { windowHeight } = useDeviceType();
  const isLeftHanded = layoutPreference === 'left-handed';
  const { isHovered: isNavHovered, getHoverProps: getNavHoverProps } =
    useMultiHoverState();
  const { isHovered: isSocialHovered, getHoverProps: getSocialHoverProps } =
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
      minHeight: 0, // Important for Firefox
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
      width: '75vw',
      maxWidth: '350px',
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
    footer: {
      display: 'flex',
      flexDirection: 'row' as const,
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1rem',
      padding: windowHeight < 700 ? '1rem 2rem' : '2rem',
      backgroundColor:
        theme.gradients[theme.isInverted ? 'dark' : 'light'].menu,
      borderTop: `1px solid ${theme.palette.themeSecondary}`,
      width: '100%',
      flexShrink: 0,
    },
  };

  return (
    <div style={styles.root}>
      {/* Header with menu title */}
      <ModalTitle title='Menu' />

      {/* Scrollable content */}
      <div style={styles.contentContainer}>
        <div style={{ padding: '0 2rem' }}>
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
                  ...styles.navItem,
                  borderWidth: isNavHovered(item.path) ? '2px' : '1px',
                }}
              >
                <h2
                  style={{
                    ...styles.navTooltip,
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
                ...styles.navItem,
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
      </div>

      {/* Fixed footer with social icons */}
      <div style={styles.footer}>
        {getSocialIcons().map((item) => (
          <div key={item.url} style={{ position: 'relative' }}>
            <a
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
                React.cloneElement(item.iconName as React.ReactElement<any>, {
                  style: {
                    transform: `scale(${isSocialHovered(item.url) ? 1.15 : 1})`,
                    transition: 'transform 0.3s ease-in-out',
                  } as React.CSSProperties,
                })
              )}
              <span
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  opacity: isSocialHovered(item.url) ? 1 : 0,
                  visibility: isSocialHovered(item.url) ? 'visible' : 'hidden',
                  transition:
                    'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
                  fontSize: theme.typography.fontSizes.clamp3,
                  letterSpacing: theme.typography.letterSpacing.tight,
                  fontWeight: theme.typography.fontWeights.semiBold,
                  color: theme.palette.themePrimary,
                  textTransform: 'lowercase' as const,
                }}
              >
                {item.tooltip}
              </span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

const ModalTitle: React.FC<{ title: string }> = ({ title }) => {
  const { theme } = useAppTheme();

  const modalTitleStyles = {
    root: {
      padding: '1rem 2rem',
    },
    menuTitle: {
      color: theme.palette.themePrimary,
      fontFamily: theme.typography.fonts.h2.fontFamily,
      fontSize: theme.typography.fonts.h1.fontSize,
      fontWeight: theme.typography.fontWeights.thin,
      letterSpacing: theme.typography.fonts.h2.letterSpacing,
      lineHeight: theme.typography.lineHeights.tight,
      marginBottom: theme.spacing.m,
      textTransform: 'lowercase' as const,
    },
  };

  return (
    <div style={modalTitleStyles.root}>
      <h2 style={modalTitleStyles.menuTitle}>{title}</h2>
    </div>
  );
};

const SettingsContent: React.FC = () => {
  return (
    <div>
      <ModalTitle title='Settings' />
      {/* Add settings options here */}
    </div>
  );
};

export const Navigation: React.FC = () => {
  const [activeModal, setActiveModal] = React.useState<
    'menu' | 'settings' | null
  >(null);
  const [isThemeFading, setIsThemeFading] = React.useState(false);
  const [isViewTransitioning, setIsViewTransitioning] = React.useState(false);
  const [isThemeHovered, themeHoverProps] = useHoverState();
  const [isSettingsHovered, settingsHoverProps] = useHoverState();
  const [isMenuHovered, menuHoverProps] = useHoverState();

  const { layoutPreference, theme, themeMode, toggleTheme } = useAppTheme();
  const { windowHeight } = useDeviceType();
  const isLeftHanded = layoutPreference === 'left-handed';

  const handleThemeClick = () => {
    setIsThemeFading(true);
    setTimeout(() => {
      toggleTheme();
      setIsThemeFading(false);
    }, 150);
  };

  const handleModalClose = () => {
    setActiveModal(null);
  };

  const handleSettingsClick = () => {
    if (activeModal === 'settings') {
      setActiveModal(null);
    } else if (activeModal === 'menu') {
      setIsViewTransitioning(true);
      setTimeout(() => {
        setActiveModal('settings');
        setIsViewTransitioning(false);
      }, 300);
    } else {
      setActiveModal('settings');
    }
  };

  const handleMenuClick = () => {
    if (activeModal === 'menu') {
      setActiveModal(null);
    } else if (activeModal === 'settings') {
      setIsViewTransitioning(true);
      setTimeout(() => {
        setActiveModal('menu');
        setIsViewTransitioning(false);
      }, 300);
    } else {
      setActiveModal('menu');
    }
  };

  const menuStyles = {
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
          onClick={handleSettingsClick}
        >
          <FluentIcon
            iconName={activeModal === 'settings' ? 'ChromeClose' : 'Settings'}
            size='large'
            color={theme.palette.themePrimary}
            style={{
              ...menuStyles.menuIcon,
              transform: `${isSettingsHovered ? 'rotate(90deg)' : 'rotate(0)'} ${activeModal === 'settings' ? 'rotate(180deg)' : 'rotate(0)'}`,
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
          onClick={handleMenuClick}
          style={menuStyles.menuButtonWithText}
          {...menuHoverProps}
        >
          <FluentIcon
            iconName={
              activeModal === 'menu' ? 'ChromeClose' : 'GlobalNavButton'
            }
            size='large'
            color={theme.palette.themePrimary}
            style={{
              ...menuStyles.menuIcon,
              transform: `${isMenuHovered ? 'scale(1.15)' : 'scale(1)'} ${activeModal === 'menu' ? 'rotate(180deg)' : 'rotate(0)'}`,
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
              opacity: isMenuHovered && activeModal !== 'menu' ? 1 : 0,
              visibility:
                isMenuHovered && activeModal !== 'menu' ? 'visible' : 'hidden',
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
              opacity: isMenuHovered && activeModal === 'menu' ? 1 : 0,
              visibility:
                isMenuHovered && activeModal === 'menu' ? 'visible' : 'hidden',
              transition:
                'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
            }}
          >
            Close
          </span>
        </button>
      </GridContainer>

      <Modal isOpen={activeModal !== null} onClose={handleModalClose}>
        <div
          style={{
            opacity: isViewTransitioning ? 0 : 1,
            transition: 'opacity 0.3s ease-in-out',
            height: '100%',
            width: '100%',
          }}
        >
          {activeModal === 'menu' && <MenuContent />}
          {activeModal === 'settings' && <SettingsContent />}
        </div>
      </Modal>
    </>
  );
};

export default Navigation;
