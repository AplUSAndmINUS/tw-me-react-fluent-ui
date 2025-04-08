import React, { useState, useEffect } from 'react';
import { Stack, IconButton, IStackStyles } from '@fluentui/react';

import { useStore } from '../../../store/store';
import { useAppTheme } from '../../ThemeProvider';
import { animations } from '../../theme';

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
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const overlayStyles: IStackStyles = {
    root: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(0, 0, 0, 0.75)',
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
      transition: `transform ${animations.durations.normal} ${animations.easing.bounce}`,
      selectors: {
        ':hover': {
          animation: `bounce ${animations.durations.normal} ${animations.easing.bounce} infinite`,
        },
      },
    },
  };

  const menuContentStyles: IStackStyles = {
    root: {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      backgroundColor: fluentTheme.palette.white,
      padding: fluentTheme.spacing.l,
      borderRadius: '8px',
      zIndex: fluentTheme.zIndices.modal,
      width: isDesktop ? '60%' : '90%',
      maxHeight: '80vh',
      overflow: 'auto',
      boxShadow: fluentTheme.shadows.l,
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
      textTransform: 'capitalize',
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
      <Stack styles={menuButtonStyles}>
        <IconButton
          iconProps={{ iconName: 'GlobalNavButton' }}
          onClick={() => !isOpen && onClose()}
          styles={{
            root: {
              color: fluentTheme.palette.neutralPrimary,
            },
          }}
        />
      </Stack>

      {isOpen && (
        <>
          <Stack styles={overlayStyles} onClick={onClose} />
          <Stack styles={menuContentStyles}>
            <Stack horizontal horizontalAlign='end'>
              <IconButton
                iconProps={{ iconName: 'Cancel' }}
                onClick={onClose}
                styles={{
                  root: {
                  color: fluentTheme.palette.neutralPrimary,
                  },
                }}
              />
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
            >
              {/* Add your social icons here */}
            </Stack>
          </Stack>
        </>
      )}

      <style>
        {`
          @keyframes bounce {
            ${Object.entries(animations.keyframes.bounce)
              .map(
                ([key, value]) =>
                  `${key} { ${Object.entries(value)
                    .map(([prop, val]) => `${prop}: ${val}`)
                    .join(';')} }`
              )
              .join('\n')}
          }
        `}
      </style>
    </>
  );
};
