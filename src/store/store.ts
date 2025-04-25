import { useContentStore } from './store-specs/contentStore';
import { useNavigationStore } from './store-specs/navigationStore';
import { useUserPreferencesStore } from './store-specs/userPreferencesStore';

export const useStore = () => {
  const content = useContentStore();
  const navigation = useNavigationStore();
  const userPreferences = useUserPreferencesStore();

  return {
    ...content,
    ...navigation,
    ...userPreferences,
  };
};
