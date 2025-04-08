import { create } from 'zustand';
import axios from 'axios';

interface Post {
  id: string;
  title: string;
  content: string;
  // ... other post fields
}

interface ContentState {
  posts: Record<string, Post>;
  isLoading: boolean;
  error: string | null;
  fetchPost: (postId: string) => Promise<void>;
  fetchPosts: (page: number) => Promise<void>;
}

export const useContentStore = create<ContentState>((set) => ({
  posts: {},
  isLoading: false,
  error: null,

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
