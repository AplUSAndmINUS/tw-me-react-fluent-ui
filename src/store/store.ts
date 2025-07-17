
// Store specs
import { useApiStore } from './store-specs/apiStore';
import { useContentStore } from './store-specs/contentStore';
import { useUserPreferencesStore } from './store-specs/userPreferencesStore';
import { useBooksStore } from './store-specs/booksStore';
import { useContactStore } from './store-specs/contactStore';

export const useStore = () => {
  const api = useApiStore();
  const content = useContentStore();
  const userPreferences = useUserPreferencesStore();
  const books = useBooksStore();
  const contact = useContactStore();

  return {
    ...api,
    ...content,
    ...userPreferences,
    ...books,
    ...contact,
  };
};
