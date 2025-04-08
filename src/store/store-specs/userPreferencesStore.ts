import { create } from 'zustand';

interface UserPreferences {
  fontSize: 'small' | 'medium' | 'large';
  reducedMotion: boolean;
  highContrast: boolean;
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
  },
  setPreference: (key, value) =>
    set((state) => ({
      preferences: { ...state.preferences, [key]: value },
    })),
}));
