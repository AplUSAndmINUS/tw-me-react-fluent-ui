import { create } from 'zustand';
import axios from 'axios';

type View =
  | 'home'
  | 'about'
  | 'blog'
  | 'books'
  | 'contact'
  | 'events'
  | 'github'
  | 'music'
  | 'onboarding'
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

export const useStore = create<StoreState>((set, get) => ({
  // Initial State
  currentView: 'onboarding',
  currentPostId: null,
  viewHistory: ['onboarding'],
  posts: {},
  isLoading: false,
  error: null,

  // Navigation Actions
  navigateTo: (view, postId = undefined) =>
    set((state) => ({
      currentView: view,
      currentPostId: postId,
      viewHistory: [...state.viewHistory, view],
    })),

  goBack: () =>
    set((state) => {
      if (state.viewHistory.length <= 1) return state;
      const newHistory = state.viewHistory.slice(0, -1);
      return {
        currentView: newHistory[newHistory.length - 1],
        currentPostId: null,
        viewHistory: newHistory,
      };
    }),

  // API Actions
  fetchPost: async (postId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`/api/posts/${postId}`);
      set((state) => ({
        posts: { ...state.posts, [postId]: response.data },
        isLoading: false,
      }));
    } catch (error) {
      set({ error: 'Failed to fetch post', isLoading: false });
    }
  },

  fetchPosts: async (page) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`/api/posts?page=${page}`);
      set((state) => ({
        posts: { ...state.posts, ...response.data },
        isLoading: false,
      }));
    } catch (error) {
      set({ error: 'Failed to fetch posts', isLoading: false });
    }
  },
}));
