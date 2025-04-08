import { useStore as useNavigationStore } from './store-specs/navigationStore';
import { useContentStore } from './store-specs/contentStore';

type View =
  | 'home'
  | 'about'
  | 'blog'
  | 'books'
  | 'contact'
  | 'events'
  | 'github'
  | 'music'
  | 'portfolio'
  | 'content';

interface Post {
  id: string;
  title: string;
  content: string;
  // ... other post fields
}

interface StoreState {
  // Navigation
  currentView: View;
  currentPostId: string | null;
  viewHistory: View[];

  // API Data
  posts: Record<string, Post>;
  isLoading: boolean;
  error: string | null;

  // Navigation Actions
  navigateTo: (view: View, postId?: string) => void;
  goBack: () => void;

  // API Actions
  fetchPost: (postId: string) => Promise<void>;
  fetchPosts: (page: number) => Promise<void>;
}

export const useStore = () => {
  const navigation = useNavigationStore();
  const content = useContentStore();

  return {
    ...navigation,
    ...content,
  };
};
