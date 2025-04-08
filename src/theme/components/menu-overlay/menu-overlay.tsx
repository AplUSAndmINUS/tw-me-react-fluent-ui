import React from 'react';
import { Stack, IconButton, IStackStyles, mergeStyles } from '@fluentui/react';

import { useStore } from '../../../store/store';
import { useAppTheme } from '../../ThemeProvider';
import { animations } from '../../theme';
import { useDeviceType } from '../../hooks/useMediaQuery';
import FluentButton from '../button/button';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_ITEMS = ['home', 'about', 'blog', 'portfolio', 'contact'] as const;
type MenuItem = (typeof MENU_ITEMS)[number];

export const MenuOverlay: React.FC<MenuOverlayProps> = ({
  isOpen,
  onClose,
}) => {
  const { currentView, navigateTo } = useStore();
  const { fluentTheme } = useAppTheme();
  const { isDesktop } = useDeviceType();

  const menuPreviewClass = mergeStyles({
    position: 'fixed',
    left: 0,
    top: '50%',
    transform: 'translateY(-50%)',
    width: '4px',
    height: '100px',
    backgroundColor: fluentTheme.palette.themePrimary,
    opacity: 0,
    transition: fluentTheme.animations.transitions.modal,
    zIndex: fluentTheme.zIndices.menu - 1,
  });

  const menuButtonContainerClass = mergeStyles({
    position: 'relative',
    selectors: {
      '&:hover': {
        '.menuPreview': {
          opacity: 1,
          width: '8px',
        },
        '.menuButton': {
          transform: 'translateX(8px)',
        },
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

  const menuButtonStyles: IStackStyles = {
    root: {
      position: 'fixed',
      left: '20px',
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: fluentTheme.zIndices.menu,
      padding: fluentTheme.spacing.m,
      cursor: 'pointer',
      transition: fluentTheme.animations.transitions.button,
    },
  };

  const menuContentStyles: IStackStyles = {
    root: {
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
      <div className={menuButtonContainerClass}>
        <div className={`menuPreview ${menuPreviewClass}`} />
        <Stack className='menuButton' styles={menuButtonStyles}>
          <FluentButton
            icon='globalNavButton'
            onClick={onClose}
            iconPosition='start'
            variant='secondary'
            text='Menu'
            rotate={90}
          />
        </Stack>
      </div>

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

            <Stack
              horizontal
              horizontalAlign='center'
              tokens={{ childrenGap: 16 }}
              style={{ marginTop: 'auto', paddingBottom: '20px' }}
            >
              {/* Add your social icons here */}
            </Stack>
          </Stack>
        </>
      )}
    </>
  );
};
