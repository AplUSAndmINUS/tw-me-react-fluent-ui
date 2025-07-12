import React from 'react';
import { Toggle } from '@fluentui/react';

import { useUserPreferencesStore } from '../../../../store/store-specs/userPreferencesStore';
import { useAppTheme } from '../../../hooks/useAppTheme';

export const ReducedMotionSettings: React.FC = () => {
  const { preferences, setPreference } = useUserPreferencesStore();
  const { theme } = useAppTheme();

  // Check if user has OS-level reduced motion preference
  const prefersReducedMotion = React.useMemo(() => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const handleToggleChange = React.useCallback(
    (event: React.MouseEvent<HTMLElement>, checked?: boolean) => {
      setPreference('reducedMotion', checked || false);
    },
    [setPreference]
  );

  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '0.5rem',
    },
    description: {
      fontSize: theme.fonts.small.fontSize,
      color: theme.palette.neutralSecondary,
      marginTop: '0.25rem',
      lineHeight: '1.4',
    },
    osPreference: {
      fontSize: theme.fonts.xSmall.fontSize,
      color: theme.palette.themePrimary,
      fontStyle: 'italic',
      marginTop: '0.25rem',
    },
  };

  return (
    <div style={styles.container}>
      <Toggle
        label='Enable reduced motion'
        checked={preferences.reducedMotion}
        onChange={handleToggleChange}
        onText='Reduced'
        offText='Normal'
        styles={{
          root: {
            marginBottom: 0,
          },
          label: {
            color: theme.palette.neutralPrimary,
            fontSize: theme.fonts.medium.fontSize,
            fontWeight: theme.fonts.medium.fontWeight,
          },
        }}
      />
      <div style={styles.description}>
        Reduces or disables animations and transitions throughout the site.
        Helpful for users with vestibular disorders or motion sensitivity.
      </div>
      {prefersReducedMotion && (
        <div style={styles.osPreference}>
          ✓ Your system preferences indicate you prefer reduced motion
        </div>
      )}
    </div>
  );
};
