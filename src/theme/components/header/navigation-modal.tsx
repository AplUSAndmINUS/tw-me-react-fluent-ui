// src/theme/components/navigation/NavigationModal.tsx
import React from 'react';

import { useAppTheme } from '../../hooks/useAppTheme';
import { useIsMobile } from '../../hooks/useMediaQuery';

interface NavigationModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  isMobileLandscape?: boolean;
}

export const NavigationModal: React.FC<NavigationModalProps> = ({
  isOpen,
  onClose,
  children,
  isMobileLandscape,
}) => {
  const { theme, layoutPreference } = useAppTheme();
  const [isVisible, setIsVisible] = React.useState(isOpen);
  const [shouldShow, setShouldShow] = React.useState(false);
  const isMobile = useIsMobile();
  const isLeftHanded = layoutPreference === 'left-handed';
  const [handedness, setHandedness] = React.useState(isLeftHanded);
  const [fadeStage, setFadeStage] = React.useState<'in' | 'pending-in' | 'out'>(
    'in',
  );

  const modalStyles = {
    root: {
      position: 'fixed' as const,
      top: 0,
      right: isLeftHanded || isMobileLandscape ? 'auto' : 0,
      left: isLeftHanded || isMobileLandscape ? 0 : 'auto',
      transform: isOpen
        ? 'translateX(0)'
        : `translateX(${isLeftHanded || isMobileLandscape ? '-100%' : '100%'})`,
      transition: 'transform 0.3s ease-in-out',
      background: theme.gradients[theme.isInverted ? 'dark' : 'light'].menu,
      zIndex: theme.zIndices.menu,
      boxShadow: theme.shadows.menu,
      width: isMobile ? '100%' : '450px',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column' as const,
      pointerEvents: isOpen ? ('auto' as const) : ('none' as const),
    },
    backdrop: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      opacity: isOpen ? (theme.isInverted ? 0.9 : 0.8) : 0,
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

  React.useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setTimeout(() => setShouldShow(true), 10);
    } else if (isVisible) {
      setShouldShow(false);
      const timeout = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timeout);
    }
  }, [isOpen, isVisible]);

  React.useEffect(() => {
    if (isOpen && isLeftHanded !== handedness) {
      setFadeStage('pending-in');
      const timeout = setTimeout(() => {
        setHandedness(isLeftHanded);
        setFadeStage('in'); // match your transition duration
      }, 800); // match your transition duration
      return () => clearTimeout(timeout);
    }
  }, [isLeftHanded, isOpen, handedness]);

  const modalStyle = {
    ...modalStyles.root,
    opacity: fadeStage === 'in' ? 1 : 0,
    transition: 'transform 0.3s ease-in-out, opacity 0.3s ease-in-out',
    right: handedness || isMobileLandscape ? 'auto' : 0,
    left: handedness || isMobileLandscape ? 0 : 'auto',
    transform: shouldShow
      ? 'translateX(0)'
      : `translateX(${handedness || isMobileLandscape ? '-100%' : '100%'})`,
  };

  return (
    <div>
      <div style={modalStyles.backdrop} onClick={onClose} />
      {(isOpen || isVisible) && <div style={modalStyle}>{children}</div>}
    </div>
  );
};
