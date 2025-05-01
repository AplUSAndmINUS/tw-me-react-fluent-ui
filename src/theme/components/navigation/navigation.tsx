import React from 'react';
import { IDropdownOption } from '@fluentui/react';

// Stores
import {
  useNavigationStore,
  View,
} from '../../../store/store-specs/navigationStore';
import { useUserPreferencesStore } from '../../../store/store-specs/userPreferencesStore';

// Hooks & Theme
import {
  useDeviceOrientation,
  useIsLandscape,
  useIsMobile,
  useIsSmallMobile,
} from '../../hooks/useMediaQuery';
import { useHoverState, useMultiHoverState } from '../../hooks/useHoverState';
import { useAppTheme } from '../../ThemeProvider';
import { ThemeMode } from '../../theme';
import { useNavigationColor } from '../../hooks/useNavigationColor';

// Components
import { GridContainer } from '../../layouts/grid-components';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { FluentIconProps } from '../fluent-icon/fluent-icon';
import { FluentToggle } from '../form-elements/toggle/toggle';
import FluentDropdown from '../form-elements/input/dropdown';
import FluentSlider from '../form-elements/slider/slider';
import FluentButton from '../button/button';

// Icons
import LinktreeLogo from '../../../assets/svgs/LinktreeLogo';
import { getSocialIcons } from '../../../services/constants/social-icons';

// Styles
import { createTypographyStyles } from '../../styles/typography-styles';
import { useMobileScroll } from '../../hooks/useMobileScroll';

interface NavItem {
  label: string;
  path: string;
  view: View;
  icon: React.ReactElement<FluentIconProps>;
}

const navItems: NavItem[] = [
  {
    label: 'home',
    path: '/',
    view: 'home',
    icon: <FluentIcon iconName='HomeSolid' />,
  },
  {
    label: 'about',
    path: '/about',
    view: 'about',
    icon: <FluentIcon iconName='TextDocumentShared' />,
  },
  {
    label: 'portfolio',
    path: '/portfolio',
    view: 'portfolio',
    icon: <FluentIcon iconName='FolderQuery' />,
  },
  {
    label: 'blog',
    path: '/blog',
    view: 'blog',
    icon: <FluentIcon iconName='TextDocumentShared' />,
  },
  {
    label: 'events',
    path: '/events',
    view: 'events',
    icon: <FluentIcon iconName='Calendar' />,
  },
  {
    label: 'contact',
    path: '/contact',
    view: 'contact',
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
  const { theme, layoutPreference, readingDirection } = useAppTheme();
  const isMobile = useIsMobile();
  const isLeftHanded = layoutPreference === 'left-handed';

  const modalStyles = {
    root: {
      position: 'fixed' as const,
      top: 0,
      right: isLeftHanded ? 'auto' : 0,
      left: isLeftHanded ? 0 : 'auto',
      transform: isOpen
        ? 'translateX(0)'
        : `translateX(${isLeftHanded ? '-100%' : '100%'})`,
      transition: 'transform 0.3s ease-in-out',
      background: theme.gradients[theme.isInverted ? 'dark' : 'light'].menu,
      zIndex: theme.zIndices.menu,
      boxShadow: theme.shadows.menu,
      width: isMobile ? '100%' : '450px',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column' as const,
      direction: readingDirection,
      pointerEvents: isOpen ? ('auto' as const) : ('none' as const),
    },
    backdrop: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      opacity: isOpen ? (theme.isInverted ? 0.3 : 0.8) : 0,
      backgroundColor: theme.isInverted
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
      <div style={modalStyles.root}>{children}</div>
    </>
  );
};

const MenuContent: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { theme, layoutPreference } = useAppTheme();
  const isMobile = useIsMobile();
  const isLeftHanded = layoutPreference === 'left-handed';
  const { isHovered: isNavHovered, getHoverProps: getNavHoverProps } =
    useMultiHoverState();
  const { isHovered: isSocialHovered, getHoverProps: getSocialHoverProps } =
    useMultiHoverState();
  const navigateToView = useNavigationStore().navigateToView;
  const { preferences, setBackgroundImage } = useUserPreferencesStore();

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
    navTooltip: {
      textAlign: (isLeftHanded
        ? 'left'
        : 'right') as React.CSSProperties['textAlign'],
      color: theme.palette.themePrimary,
      fontFamily: theme.typography.fonts.h2.fontFamily,
      fontSize: 'clamp(1.5rem, 3vh, 2rem)',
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
      width: '95%',
      cursor: 'pointer',
      maxWidth: isMobile ? '100%' : '400px',
      borderBottom: `1px solid ${theme.palette.themeSecondary}`,
      paddingBlock: 'clamp(0.5rem, 1.5vh, 1rem)',
      display: 'flex',
      justifyContent: isLeftHanded ? 'flex-start' : 'flex-end',
      selectors: {
        ':hover': {
          borderWidth: '2px',
          '& h2': {
            fontWeight: 600,
            fontVariationSettings: '"wght" 600',
            transform: `translateX(${isLeftHanded ? '6px' : '-6px'}) scale(1.07)`,
          },
        },
      },
      '& > svg': {
        alignSelf: isLeftHanded ? 'flex-start' : 'flex-end',
        width: 'clamp(100px, 30%, 120px)',
        height: 'auto',
      },
    },
    footer: {
      display: 'flex',
      flexDirection: 'row' as const,
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1rem',
      padding: 'clamp(1rem, 2vh, 2rem)',
      backgroundColor:
        theme.gradients[theme.isInverted ? 'dark' : 'light'].menu,
      borderTop: `1px solid ${theme.palette.themeSecondary}`,
      width: '100%',
      flexShrink: 0,
    },
  };

  const handleNavigation = (view: View) => {
    console.log('handleNavigation called with:', view);

    // If we're navigating away from home, swap the background image
    if (useNavigationStore.getState().currentView === 'home') {
      const newBackground =
        preferences.backgroundImage === 'one' ? 'two' : 'one';
      setBackgroundImage(newBackground);
    }

    navigateToView(view);
    console.log('After navigateToView, about to close modal');
    onClose();
    console.log('Modal closed');
  };

  return (
    <div style={styles.root}>
      <ModalTitle title='Menu' />
      <div style={styles.contentContainer}>
        <GridContainer
          display='flex'
          flexDirection='column'
          alignItems={isLeftHanded ? 'flex-start' : 'flex-end'}
          justifyContent='center'
          gap='clamp(0.5rem, 0.5vh, 1rem)'
          margin={0}
          width='100%'
        >
          {navItems.map((item) => (
            <div
              key={item.path}
              onClick={() => handleNavigation(item.view)}
              {...getNavHoverProps(item.path)}
              style={{
                ...styles.navItem,
                borderWidth: isNavHovered(item.path) ? '2px' : '1px',
              }}
            >
              <h2
                style={{
                  ...styles.navTooltip,
                  fontWeight: isNavHovered(item.path) ? 600 : 200,
                  fontVariationSettings: isNavHovered(item.path)
                    ? '"wght" 600'
                    : '"wght" 200',
                  textShadow: 'none',
                  transform: `translateX(${isNavHovered(item.path) ? (isLeftHanded ? '6px' : '-6px') : '0'}) scale(${isNavHovered(item.path) ? 1.07 : 1})`,
                  transition: `${theme.themeMode === 'high-contrast' ? 'none' : 'font-weight 0.1s ease-in-out, all 0.2s ease-in-out'}`,
                }}
              >
                {item.label}
              </h2>
            </div>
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
              paddingTop: 'clamp(0.5rem, 1vh, 1rem)',
              transform: `scale(${isNavHovered('https://linktr.ee/aplusandminus') ? 1.1 : 1})`,
              transition: 'transform 0.3s ease-in-out',
            }}
          >
            <LinktreeLogo
              isDarkMode={theme.isInverted}
              isGrayscale={theme.themeMode === 'grayscale'}
              isRedColorBlind={theme.themeMode === 'protanopia'}
              isGreenColorBlind={theme.themeMode === 'deuteranopia'}
              isBlueColorBlind={theme.themeMode === 'tritanopia'}
            />
          </a>
        </GridContainer>
      </div>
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
  const { theme, readingDirection } = useAppTheme();
  const isSmallMobile = useIsSmallMobile();
  const typographyStyles = createTypographyStyles(theme, isSmallMobile);
  const modalTitleStyles = {
    root: {
      padding:
        'clamp(1.5rem, 1vh, 2rem) clamp(2rem, 1vh, 2rem) 1rem clamp(2rem, 1vh, 2rem)',
      marginTop: 'clamp(5rem, 1vh, 5rem)',
      marginBottom: 'clamp(0.5rem, 1vh, 1rem)',
    },
    menuTitle: {
      ...typographyStyles.modalTitle,
      textAlign:
        readingDirection === 'rtl'
          ? title === 'Settings'
            ? 'right'
            : 'left'
          : title === 'Settings'
            ? 'left'
            : 'right',
    } as React.CSSProperties,
  };

  return (
    <div style={modalTitleStyles.root}>
      <h2 style={modalTitleStyles.menuTitle}>{title}</h2>
    </div>
  );
};

const SettingsContent: React.FC<{ handleThemeClick: () => void }> = ({
  handleThemeClick,
}) => {
  const {
    theme,
    readingDirection,
    layoutPreference,
    toggleReadingDirection,
    toggleLayoutPreference,
    setThemeMode,
    themeMode,
    setAccessibilityTheme,
  } = useAppTheme();

  const { preferences, resetPreferences, setPreference } =
    useUserPreferencesStore();
  const [highContrast, setHighContrast] = React.useState(
    themeMode === 'high-contrast'
  );
  const [isSaving, setIsSaving] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [isScrolledToBottom, setIsScrolledToBottom] = React.useState(false);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const orientation = useDeviceOrientation();

  // Add scroll detection
  React.useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current) return;

      const { scrollTop, scrollHeight, clientHeight } =
        scrollContainerRef.current;
      const isBottom = Math.abs(scrollHeight - clientHeight - scrollTop) < 10;
      setIsScrolledToBottom(isBottom);
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  // Convert scale factor to percentage for the UI
  const fontSizePercentage = Math.round((preferences.fontScale || 1) * 100);
  const minFontSizePercentage = Math.round(
    (preferences.minFontScale || 0.8) * 100
  );
  const maxFontSizePercentage = Math.round(
    (preferences.maxFontScale || 1.5) * 100
  );

  const handleFontSizeChange = (newPercentage: number) => {
    // Ensure we have a valid number
    if (typeof newPercentage !== 'number' || isNaN(newPercentage)) {
      console.error('Invalid font size percentage:', newPercentage);
      return;
    }

    // Convert percentage back to scale factor
    const newScale = newPercentage / 100;

    // Validate the scale is within bounds
    if (newScale < 0.1 || newScale > 10) {
      console.warn('Font scale is outside reasonable bounds:', newScale);
      return;
    }

    // Clamp the value between min and max scale
    const clampedScale = Math.min(
      Math.max(newScale, preferences.minFontScale),
      preferences.maxFontScale
    );

    // Update the store
    setPreference('fontScale', clampedScale);
  };

  const colorblindOptions: IDropdownOption[] = [
    { key: 'none', text: 'None' },
    { key: 'grayscale', text: 'Grayscale' },
    { key: 'protanopia', text: 'Protanopia (Red-Colorblind)' },
    { key: 'deuteranopia', text: 'Deuteranopia (Green-Colorblind)' },
    { key: 'tritanopia', text: 'Tritanopia (Blue-Colorblind)' },
  ];

  const handleColorblindChange = (
    event: React.FormEvent<HTMLDivElement>,
    option?: IDropdownOption
  ): void => {
    if (!option) return;
    const mode = option.key as string;
    setAccessibilityTheme(mode === 'none' ? 'light' : (mode as ThemeMode));
    setThemeMode(mode === 'none' ? 'light' : (mode as ThemeMode));
  };

  const handleHighContrastChange = (checked: boolean): void => {
    setHighContrast(checked);
    if (checked) {
      setAccessibilityTheme('light');
      setThemeMode('high-contrast');
    } else {
      setThemeMode(theme.isInverted ? 'dark' : 'light');
    }
  };

  const handleSaveSettings = () => {
    setIsSaving(true);
    // Simulate saving delay
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      // Reset success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }, 1000);
  };

  const settingsStyles = {
    root: {
      display: 'flex',
      flexDirection: 'column' as const,
      height: '100%',
      overflow: 'hidden',
      border:
        theme.themeMode === 'high-contrast'
          ? `2px solid ${theme.palette.white}`
          : 'none',
      marginTop: orientation === 'mobile-landscape' && theme.breakpoints.md ? '-0.25rem' : '0', // moves the content up on mobile landscape
    },
    scrollContainer: {
      flex: '1 1 auto',
      overflowY: 'auto' as const,
      paddingInline: '2rem',
      paddingBottom: orientation === 'mobile-landscape' ? '4rem' : '2rem',
    },
    buttonsContainer: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '1rem',
      padding: '1rem 2rem',
      borderTop:
        theme.themeMode === 'high-contrast'
          ? `2px solid ${theme.palette.white}`
          : `1px solid ${theme.palette.themeSecondary}`,
      backgroundColor:
        theme.gradients[theme.isInverted ? 'dark' : 'light'].menu,
      position:
        orientation === 'mobile-landscape'
          ? ('fixed' as const)
          : ('relative' as const),
      bottom: 0,
      left: 0,
      right: 0,
      transform:
        orientation === 'mobile-landscape'
          ? `translateY(${isScrolledToBottom ? '0' : '100%'})`
          : 'none',
      transition: 'transform 0.3s ease-in-out',
      opacity:
        orientation === 'mobile-landscape' ? (isScrolledToBottom ? 1 : 0) : 1,
    },
    spinAnimation: {
      animation: `1s ${theme.animations.easing.smooth} infinite spin`,
    },
    saveButton: {
      position: 'relative' as const,
      minWidth: '150px',
      display: 'flex' as const,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      gap: '0.5rem',
      transition: theme.animations.transitions.button,
    },
    saveButtonContent: {
      display: 'flex' as const,
      alignItems: 'center' as const,
      gap: '0.5rem',
      opacity: 1,
      transform: 'scale(1)',
      transition: `opacity ${theme.animations.durations.normal} ${theme.animations.easing.smooth}, transform ${theme.animations.durations.normal} ${theme.animations.easing.smooth}`,
    },
    '@keyframes spin': {
      from: { transform: 'rotate(0deg)' },
      to: { transform: 'rotate(360deg)' },
    },
    container: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '1rem',
    },
    paragraph: {
      color: theme.palette.neutralPrimary,
      fontFamily: theme.typography.fonts.body.fontFamily,
      fontSize: theme.typography.fonts.body.fontSize,
      fontWeight: theme.typography.fonts.body.fontWeight,
      letterSpacing: theme.typography.fonts.body.letterSpacing,
      lineHeight: theme.typography.lineHeights.tight,
    },
    section: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '1rem',
    },
    slider: {
      root: {
        width: '100%',
      },
    },
  };

  return (
    <div style={settingsStyles.root}>
      <ModalTitle title='Settings' />
      <div style={settingsStyles.scrollContainer} ref={scrollContainerRef}>
        <div style={settingsStyles.container}>
          <div style={settingsStyles.section}>
            <p style={settingsStyles.paragraph}>
              Use these settings to customize your experience while on my site.
              You can set things like colorblindness mode, larger fonts, high
              contrast, and even left-handed viewing!
            </p>
            <FluentDropdown
              label='Colorblindness Mode'
              options={colorblindOptions}
              disabledTooltip={
                'Colorblindness mode is only available in light mode at this time.'
              }
              defaultSelectedKey={
                themeMode === 'light' || themeMode === 'dark'
                  ? 'none'
                  : themeMode
              }
              onChange={handleColorblindChange}
              disabled={theme.themeMode === 'high-contrast'}
            />
          </div>
          <div style={settingsStyles.section}>
            <FluentSlider
              label={`Font Size (${fontSizePercentage}%)`}
              min={minFontSizePercentage}
              max={maxFontSizePercentage}
              step={5}
              value={fontSizePercentage}
              onChange={handleFontSizeChange}
              styles={settingsStyles.slider}
            />
          </div>
          <div style={settingsStyles.section}>
            <FluentToggle
              label='Enable Dark Mode'
              checked={theme.isInverted}
              onChange={handleThemeClick}
              disabledTooltip={
                'Dark mode is disabled when a colorblindness mode is enabled.'
              }
              disabled={[
                'grayscale',
                'protanopia',
                'deuteranopia',
                'tritanopia',
                'high-contrast',
              ].includes(theme.themeMode)}
            />
          </div>
          <div style={settingsStyles.section}>
            <FluentToggle
              label='Enable High Contrast'
              checked={highContrast}
              disabledTooltip={
                'High contrast mode is disabled when colorblindness \nor dark mode are enabled.'
              }
              onChange={handleHighContrastChange}
              disabled={[
                'grayscale',
                'protanopia',
                'deuteranopia',
                'tritanopia',
                'dark',
              ].includes(theme.themeMode)}
            />
          </div>
          <div style={settingsStyles.section}>
            <FluentToggle
              label='Display content for left-handed people'
              checked={layoutPreference === 'left-handed'}
              onChange={toggleLayoutPreference}
            />
          </div>
          <div style={settingsStyles.section}>
            <FluentToggle
              label='Show content read right-to-left'
              checked={readingDirection === 'rtl'}
              onChange={toggleReadingDirection}
            />
          </div>
        </div>
      </div>
      <div style={settingsStyles.buttonsContainer}>
        <FluentButton
          variant='primary'
          onClick={handleSaveSettings}
          disabled={isSaving || showSuccess}
          style={settingsStyles.saveButton}
        >
          <div style={settingsStyles.saveButtonContent}>
            {isSaving ? (
              <>
                <FluentIcon
                  iconName='ProgressRingDots'
                  style={settingsStyles.spinAnimation}
                />
                saving...
              </>
            ) : showSuccess ? (
              <>
                <FluentIcon iconName='CheckMark' />
                saved!
              </>
            ) : (
              'save settings'
            )}
          </div>
        </FluentButton>
        <FluentButton
          variant='error'
          isOutlined
          onClick={() => {
            resetPreferences();
            setHighContrast(false);
            setThemeMode('light');
          }}
        >
          reset settings
        </FluentButton>
      </div>
    </div>
  );
};

export const Navigation: React.FC = () => {
  const [activeModal, setActiveModal] = React.useState<
    'menu' | 'settings' | null
  >(null);
  const [isViewTransitioning, setIsViewTransitioning] = React.useState(false);
  const [isThemeHovered, themeHoverProps] = useHoverState();
  const [isSettingsHovered, settingsHoverProps] = useHoverState();
  const [isMenuHovered, menuHoverProps] = useHoverState();
  const orientation = useDeviceOrientation();
  const isLandscape = useIsLandscape();
  const isMobile = useIsMobile();
  const isSmallMobile = useIsSmallMobile();
  const { currentView, navigateToView } = useNavigationStore();
  const {
    preferences: { backgroundImage },
  } = useUserPreferencesStore();

  const { theme, readingDirection, layoutPreference, setThemeMode, themeMode } =
    useAppTheme();
  const isLeftHanded = layoutPreference === 'left-handed';
  const {
    preferences: { isOnboarded },
  } = useUserPreferencesStore();

  const handleThemeClick = () => {
    // Don't allow theme toggle if in colorblindness or high-contrast mode
    if (themeMode !== 'light' && themeMode !== 'dark') {
      return;
    }
    setThemeMode(theme.isInverted ? 'light' : 'dark');
  };

  const handleModalClose = () => {
    console.log('handleModalClose called');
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

  const typographyStyles = createTypographyStyles(theme, isSmallMobile);

  const menuStyles = {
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
      gap: '1rem',
      padding: theme.spacing.s,
      color:
        theme.themeMode === 'high-contrast' || currentView === 'home'
          ? theme.palette.white
          : theme.palette.neutralPrimary,
      margin: '0 4px',
      transition: 'all 0.3s ease-in-out',
      cursor: 'pointer',
      '&:focus': {
        outline: 'none',
      },
    },
    menuIcon: {
      fontSize: '24px',
      transition: theme.animations.transitions.button,
    },
    menuText: {
      ...typographyStyles.menuText,
      color:
        theme.themeMode === 'high-contrast' || currentView === 'home'
          ? theme.palette.white
          : theme.palette.themePrimary,
    },
  };

  React.useEffect(() => {
    // Only redirect if not onboarded
    if (!isOnboarded) {
      navigateToView('home');
    }
  }, [isOnboarded, navigateToView]); // Only depend on isOnboarded
  const isScrolledPast = useMobileScroll();

  const pageTitleStyles = {
    ...typographyStyles.pageTitle,
    textAlign: readingDirection === 'rtl' ? 'right' : 'left',
    transform: `translateY(${isScrolledPast ? '0' : '20px'})`,
    opacity: isScrolledPast ? 1 : 0,
    transition: 'transform 0.3s ease-in-out, opacity 0.3s ease-in-out',
    visibility: isScrolledPast ? 'visible' : 'hidden',
  } as React.CSSProperties;

  const themeColors = useNavigationColor({
    isActiveModal: activeModal !== null,
  });
  const themeHoverColors = useNavigationColor({
    isActiveModal: activeModal !== null,
    isHovered: isThemeHovered,
  });
  const settingsColors = useNavigationColor({
    isActiveModal: activeModal !== null,
    isHovered: isSettingsHovered,
  });
  const menuColors = useNavigationColor({
    isActiveModal: activeModal !== null,
    isHovered: isMenuHovered,
  });
  const menuCloseColors = useNavigationColor({
    isActiveModal: activeModal === 'menu',
    isHovered: isMenuHovered,
  });

  return (
    <>
      <GridContainer
        display='flex'
        flexDirection={isLeftHanded ? 'row-reverse' : 'row'}
        justifyContent={isScrolledPast ? 'space-between' : 'flex-end'}
        alignItems='center'
        position='fixed'
        gap='1rem'
        top={0}
        right={isLeftHanded ? 'auto' : 0}
        left={isLeftHanded ? 0 : 'auto'}
        padding={
          isMobile && !isLandscape
            ? '2rem 2rem 1rem 1rem'
            : orientation === 'mobile-landscape'
              ? '1rem'
              : '2.5rem 1.5rem 1.5rem 1.5rem'
        }
        style={{
          zIndex: theme.zIndices.menu + 1,
          backgroundColor:
            isScrolledPast && !activeModal
              ? theme.isInverted
                ? 'rgba(37, 37, 37, 0.9)'
                : 'rgba(255, 255, 255, 0.8)'
              : 'transparent',
          backdropFilter:
            isScrolledPast && !activeModal ? 'blur(10px)' : 'none',
          transition: 'all 0.2s ease-in-out',
          direction: 'ltr',
        }}
      >
        <h2
          style={{
            ...pageTitleStyles,
            opacity: isScrolledPast && !activeModal ? 1 : 0,
            visibility: isScrolledPast && !activeModal ? 'visible' : 'hidden',
          }}
        >
          terence
        </h2>
        <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>
          {theme.themeMode !== 'high-contrast' &&
            (activeModal === null || !isMobile) &&
            !(currentView === 'home' && backgroundImage === 'two') && (
              <button
                type='button'
                style={{
                  ...menuStyles.menuButtonWithText,
                  cursor:
                    themeMode !== 'light' && themeMode !== 'dark'
                      ? 'not-allowed'
                      : 'pointer',
                }}
                onClick={handleThemeClick}
                {...themeHoverProps}
                disabled={themeMode !== 'light' && themeMode !== 'dark'}
              >
                <FluentIcon
                  iconName={theme.isInverted ? 'Contrast' : 'Light'}
                  size='large'
                  color={themeColors.iconColor}
                  style={{
                    ...menuStyles.menuIcon,
                    transform: `${theme.isInverted ? 'scale(1)' : 'scale(1.15)'} ${isThemeHovered ? 'rotate(90deg)' : 'rotate(0)'}`,
                    transition: 'transform 0.3s ease-in-out',
                    opacity:
                      themeMode !== 'light' && themeMode !== 'dark' ? 0.5 : 1,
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
                      'opacity 0.3s ease-in-out, visibility 0.3s ease-in-out',
                    color: themeHoverColors.textColor,
                    backgroundColor: themeHoverColors.backgroundColor,
                    padding: themeHoverColors.padding,
                  }}
                >
                  {themeMode !== 'light' && themeMode !== 'dark'
                    ? 'Theme Locked'
                    : 'Toggle Theme'}
                </span>
              </button>
            )}
          <button
            type='button'
            style={menuStyles.menuButtonWithText}
            {...settingsHoverProps}
            onClick={handleSettingsClick}
          >
            <FluentIcon
              iconName={activeModal === 'settings' ? 'ChromeClose' : 'Settings'}
              size='large'
              color={settingsColors.iconColor}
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
                color: settingsColors.textColor,
                backgroundColor: settingsColors.backgroundColor,
                padding: settingsColors.padding,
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
              color={menuColors.iconColor}
              style={{
                ...menuStyles.menuIcon,
                transform: `${isMenuHovered ? 'scale(1.3)' : 'scale(1.15)'} ${activeModal === 'menu' ? 'rotate(180deg)' : 'rotate(0)'}`,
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
                  isMenuHovered && activeModal !== 'menu'
                    ? 'visible'
                    : 'hidden',
                transition:
                  'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
                color: menuColors.textColor,
                backgroundColor: menuColors.backgroundColor,
                padding: menuColors.padding,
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
                  isMenuHovered && activeModal === 'menu'
                    ? 'visible'
                    : 'hidden',
                transition:
                  'opacity 0.2s ease-in-out, visibility 0.2s ease-in-out',
                color: menuCloseColors.textColor,
                backgroundColor: menuCloseColors.backgroundColor,
                padding: menuCloseColors.padding,
              }}
            >
              Close
            </span>
          </button>
        </div>
      </GridContainer>

      <Modal isOpen={activeModal !== null} onClose={handleModalClose}>
        <div
          style={{
            opacity: isViewTransitioning ? 0 : 1,
            transition: 'all 0.3s ease-in-out',
            height: '100%',
            width: '100%',
            direction: readingDirection,
          }}
        >
          {activeModal === 'menu' && <MenuContent onClose={handleModalClose} />}
          {activeModal === 'settings' && (
            <SettingsContent handleThemeClick={handleThemeClick} />
          )}
        </div>
      </Modal>
    </>
  );
};

export default Navigation;
