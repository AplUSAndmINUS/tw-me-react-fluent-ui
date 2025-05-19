
// Store specs
import { useApiStore } from './store-specs/apiStore';
import { useContentStore } from './store-specs/contentStore';
import { useUserPreferencesStore } from './store-specs/userPreferencesStore';

export const useStore = () => {
  const api = useApiStore();
  const content = useContentStore();
  const userPreferences = useUserPreferencesStore();

  return {
    ...api,
    ...content,
    ...userPreferences,
  };
};
