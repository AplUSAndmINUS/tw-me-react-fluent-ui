// src/theme/components/navigation/NavigationSettings.tsx
import React from 'react';

import { useAppTheme } from '../../../ThemeProvider';
import ModalTitle from '../navigation-modal-title';
import { SettingsSection } from './settings-section';
import { SettingsFooter } from './settings-footer';
import { ColorblindSettings } from './colorblind-settings';
import { FontSizeSettings } from './fontsize-settings';
import { ThemeSettings } from './theme-settings';
import { LayoutSettings } from './layout-settings';

interface NavigationSettingsProps {
  onClose: () => void;
}

export const NavigationSettings: React.FC<NavigationSettingsProps> = ({
  onClose,
}) => {
  const { theme } = useAppTheme();
  const [isSaving, setIsSaving] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);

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
      paddingBottom: '2rem',
    },
    container: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '1rem',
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
      <ModalTitle title='Settings' />
      <div style={styles.scrollContainer}>
        <div style={styles.container}>
          <SettingsSection title='Accessibility'>
            <ColorblindSettings />
            <FontSizeSettings />
            <ThemeSettings onThemeClick={handleSaveSettings} />
          </SettingsSection>
          <SettingsSection title='Layout'>
            <LayoutSettings />
          </SettingsSection>
        </div>
      </div>
      <SettingsFooter
        onSave={handleSaveSettings}
        isSaving={isSaving}
        showSuccess={showSuccess}
      />
    </div>
  );
};
