import React from 'react';
import { Stack, IStackStyles, mergeStyles, IconButton } from '@fluentui/react';

import { useStore } from '../../../store/store';
import { useAppTheme } from '../../ThemeProvider';
import { animations, containerStyles } from '../../theme';
import { useDeviceType } from '../../hooks/useMediaQuery';
import FluentButton from '../button/button';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_ITEMS = ['home', 'about', 'blog', 'portfolio', 'contact'] as const;
type MenuItem = (typeof MENU_ITEMS)[number];

const SOCIAL_ITEMS = [
  { icon: 'FacebookLogo', link: '#' },
  { icon: 'Twitter', link: '#' },
  { icon: 'Instagram', link: '#' },
  { icon: 'LinkedInLogo', link: '#' },
  { icon: 'GithubLogo', link: '#' },
  { icon: 'YoutubeLogo', link: '#' },
  { icon: 'TikTokLogo', link: '#' },
  { icon: 'XboxLogo', link: '#' },
] as const;

export const MenuOverlay: React.FC<MenuOverlayProps> = ({
  isOpen,
  onClose,
}) => {
  const { currentView, navigateTo } = useStore();
  const { fluentTheme } = useAppTheme();
  const { isDesktop, isMobile } = useDeviceType();

  const headerContainerClass = mergeStyles({
    ...containerStyles,
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    padding: `${fluentTheme.spacing.s} ${fluentTheme.spacing.m}`,
    backgroundColor: fluentTheme.palette.white,
    boxShadow: fluentTheme.shadows.s,
    zIndex: fluentTheme.zIndices.menu,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '60px',
  });

  const mobileNavClass = mergeStyles({
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    padding: fluentTheme.spacing.s,
    backgroundColor: fluentTheme.palette.white,
    boxShadow: '0 -2px 4px rgba(0,0,0,0.1)',
    zIndex: fluentTheme.zIndices.menu,
    display: isMobile ? 'flex' : 'none',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: '60px',
  });

  const socialIconClass = mergeStyles({
    color: fluentTheme.palette.themePrimary,
    backgroundColor: 'transparent',
    fontSize: fluentTheme.typography.fonts.large.fontSize,
    cursor: 'pointer',
    transition: fluentTheme.animations.transitions.button,
    selectors: {
      ':hover': {
        color: fluentTheme.palette.themeDark,
      },
    },
  });

  const overlayStyles: IStackStyles = {
    root: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: fluentTheme.palette.neutralQuaternary,
      zIndex: 1000,
      opacity: isOpen ? 1 : 0,
      visibility: isOpen ? 'visible' : 'hidden',
      transition: 'opacity 0.3s ease, visibility 0.3s ease',
    },
  };

  const menuContentStyles: IStackStyles = {
    root: {
      ...containerStyles,
      position: 'fixed',
      top: 0,
      left: 0,
      height: '100vh',
      backgroundColor: fluentTheme.palette.white,
      padding: fluentTheme.spacing.l,
      zIndex: fluentTheme.zIndices.modal,
      width: isDesktop ? '400px' : '100%',
      transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
      transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: isOpen ? fluentTheme.shadows.l : 'none',
      display: 'flex',
      flexDirection: 'column',
    },
  };

  const menuItemStyles = (isSelected: boolean) => ({
    root: {
      padding: `${fluentTheme.spacing.s} 0`,
      cursor: 'pointer',
      color: isSelected
        ? fluentTheme.palette.themePrimary
        : fluentTheme.palette.neutralPrimary,
      fontSize: fluentTheme.typography.fonts.large.fontSize,
      textTransform: 'lowercase',
      transition: animations.transitions.button,
      selectors: {
        ':hover': {
          color: fluentTheme.palette.themePrimary,
        },
      },
    },
  });

  return (
    <>
      {/* Desktop/Tablet Header */}
      <div className={headerContainerClass}>
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 16 }}>
          <FluentButton
            icon='GlobalNavButton'
            onClick={onClose}
            iconPosition='start'
            variant='secondary'
            size='large'
            text={isDesktop ? 'Menu' : undefined}
          />
        </Stack>

        {isDesktop && (
          <Stack horizontal tokens={{ childrenGap: 16 }}>
            {SOCIAL_ITEMS.map((item) => (
              <FluentButton
                key={item.icon}
                icon={item.icon}
                className={socialIconClass}
                href={item.link}
                target='_blank'
                rel='noopener noreferrer'
              />
            ))}
            <FluentButton
              variant='primary'
              text='hire me!'
              onClick={() => navigateTo('contact')}
            />
          </Stack>
        )}
      </div>

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <div className={mobileNavClass}>
          {SOCIAL_ITEMS.map((item) => (
            <FluentButton
              key={item.icon}
              icon={item.icon}
              className={socialIconClass}
              href={item.link}
              target='_blank'
              rel='noopener noreferrer'
            />
          ))}
          <FluentButton
            variant='primary'
            text='hire me!'
            onClick={() => navigateTo('contact')}
          />
        </div>
      )}

      {/* Menu Overlay */}
      {isOpen && (
        <>
          <Stack styles={overlayStyles} onClick={onClose} />
          <Stack styles={menuContentStyles}>
            <Stack horizontal horizontalAlign='end'>
              <Stack verticalAlign='center' tokens={{ childrenGap: 8 }}>
                <FluentButton
                  icon='Cancel'
                  onClick={onClose}
                  iconPosition='end'
                  variant='error'
                  text='Close Menu'
                />
              </Stack>
            </Stack>

            <Stack tokens={{ childrenGap: 20 }}>
              {MENU_ITEMS.map((item) => (
                <Stack
                  key={item}
                  styles={menuItemStyles(currentView === item)}
                  onClick={() => {
                    onClose();
                    navigateTo(item);
                  }}
                >
                  {item}
                </Stack>
              ))}
            </Stack>
          </Stack>
        </>
      )}
    </>
  );
};
