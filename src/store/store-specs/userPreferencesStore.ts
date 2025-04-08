import { create } from 'zustand';

interface UserPreferences {
  fontSize: 'small' | 'medium' | 'large';
  reducedMotion: boolean;
  highContrast: boolean;
  isOnboarded: boolean;
  layoutPreference: 'left-handed' | 'right-handed';
  readingDirection: 'ltr' | 'rtl';
  // ... other preferences
}

interface UserPreferencesState {
  preferences: UserPreferences;
  setPreference: (key: keyof UserPreferences, value: any) => void;
}

export const useUserPreferencesStore = create<UserPreferencesState>((set) => ({
  preferences: {
    fontSize: 'medium',
    reducedMotion: false,
    highContrast: false,
    isOnboarded: false,
    layoutPreference: 'left-handed',
    readingDirection: 'ltr',
  },
  setPreference: (key, value) =>
    set((state) => ({
      preferences: { ...state.preferences, [key]: value },
    })),
}));
