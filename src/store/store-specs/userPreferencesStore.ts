import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { ThemeMode } from '../../theme/theme';

interface UserPreferences {
  fontSize: 'small' | 'medium' | 'large' | 'xLarge';
  reducedMotion: boolean;
  highContrast: boolean;
  themeMode: ThemeMode;
  isOnboarded: boolean;
  layoutPreference: 'left-handed' | 'right-handed';
  readingDirection: 'ltr' | 'rtl';
  // ... other preferences
}

interface UserPreferencesState {
  preferences: UserPreferences;
  setPreference: (key: keyof UserPreferences, value: any) => void;
  toggleTheme: () => void;
}

export const useUserPreferencesStore = create<UserPreferencesState>()(
  persist(
    (set) => ({
      preferences: {
        fontSize: 'medium',
        reducedMotion: false,
        highContrast: false,
        themeMode: 'light',
        isOnboarded: false,
        layoutPreference: 'left-handed',
        readingDirection: 'ltr',
      },
      setPreference: (key, value) =>
        set((state) => ({
          preferences: { ...state.preferences, [key]: value },
        })),
      toggleTheme: () =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            themeMode:
              state.preferences.themeMode === 'light' ? 'dark' : 'light',
          },
        })),
    }),
    {
      name: 'user-preferences',
      partialize: (state) => ({ preferences: state.preferences }),
    }
  )
);
