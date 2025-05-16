// src/theme/components/navigation/NavigationSettings.tsx
import React, { useRef, CSSProperties } from 'react';

import { useDeviceOrientation } from '../../../hooks/useMediaQuery';
import { useScrollToBottom } from '../../../hooks/useScrollToBottom';
import { useAppTheme } from '../../../hooks/useAppTheme';
import ModalTitle from '../navigation-modal-title';
import { SettingsSection } from './settings-section';
import { ColorblindSettings } from './colorblind-settings';
import { FontSizeSettings } from './fontsize-settings';
import { ThemeSettings } from './theme-settings';
import { LayoutSettings } from './layout-settings';
import { FluentButton } from '../../button/button';
import { useUserPreferencesStore } from '../../../../store/store-specs/userPreferencesStore';

interface NavigationSettingsProps {
  onClose: () => void;
}

export const NavigationSettings: React.FC<NavigationSettingsProps> = ({
  onClose,
}) => {
  const { theme } = useAppTheme();
  const orientation = useDeviceOrientation();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isAtBottom = useScrollToBottom<HTMLDivElement>(scrollContainerRef);
  const [isSaving, setIsSaving] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);
  const { resetPreferences } = useUserPreferencesStore();

  const styles = {
    root: {
      display: 'flex',
      flexDirection: 'column' as const,
      height: '100%',
      overflow: 'hidden',
      border:
        theme.themeMode === 'high-contrast'
          ? `2px solid ${theme.palette.white}`
          : 'none',
    },
    scrollContainer: {
      flex: '1 1 auto',
      overflowY: 'auto' as const,
      paddingInline: '2rem',
      paddingBottom: orientation === 'mobile-landscape' ? '9rem' : '2rem',
    },
    container: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '1rem',
    },
    buttonsContainer: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '1rem',
      padding: '1rem 2rem',
      borderTop: `1px solid ${theme.palette.themeSecondary}`,
      backgroundColor:
        theme.gradients[theme.isInverted ? 'dark' : 'light'].menu,
      position:
        orientation === 'mobile-landscape'
          ? ('fixed' as const)
          : ('relative' as const),
      bottom: 0,
      left: 0,
      right: 0,
      opacity: orientation === 'mobile-landscape' ? (isAtBottom ? 1 : 0) : 1,
      visibility: (orientation === 'mobile-landscape'
        ? isAtBottom
          ? 'visible'
          : 'hidden'
        : 'visible') as CSSProperties['visibility'],
      transform:
        orientation === 'mobile-landscape'
          ? `translateY(${isAtBottom ? '0' : '100%'})`
          : 'none',
      transition:
        'opacity 0.3s ease, transform 0.3s ease, visibility 0.3s ease',
    },
  };

  const handleSaveSettings = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }, 1000);
  };

  return (
    <div style={styles.root}>
      <ModalTitle
        title='Settings'
        isMobileLandscape={orientation === 'mobile-landscape'}
      />
      <div ref={scrollContainerRef} style={styles.scrollContainer}>
        <div style={styles.container}>
          <SettingsSection title='Accessibility'>
            <ColorblindSettings />
            <FontSizeSettings />
            <ThemeSettings />
          </SettingsSection>
          <SettingsSection title='Layout'>
            <LayoutSettings />
          </SettingsSection>
        </div>
      </div>
      <div style={styles.buttonsContainer}>
        <FluentButton
          variant='primary'
          onClick={handleSaveSettings}
          disabled={isSaving || showSuccess}
        >
          {isSaving ? 'Saving...' : showSuccess ? 'Saved!' : 'Save Settings'}
        </FluentButton>
        <FluentButton
          variant='error'
          onClick={resetPreferences}
        >
          Reset Settings and Close
        </FluentButton>
      </div>
    </div>
  );
};
