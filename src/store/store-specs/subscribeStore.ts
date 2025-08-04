import { create } from 'zustand';

export interface SubscribeFormData {
  email: string;
  firstName?: string;
  preferences: {
    blogUpdates: boolean;
    contentUpdates: boolean;
    generalUpdates: boolean;
  };
}

export interface SubscribeState {
  isLoading: boolean;
  error: string | null;
  isSubmitted: boolean;
  formData: SubscribeFormData;
  setFormData: (data: Partial<SubscribeFormData>) => void;
  setEmail: (email: string) => void;
  setPreferences: (preferences: Partial<SubscribeFormData['preferences']>) => void;
  submitSubscription: (data: SubscribeFormData) => Promise<boolean>;
  unsubscribe: (email: string) => Promise<boolean>;
  validateEmail: (email: string) => string | null;
  resetForm: () => void;
  clearError: () => void;
}

const defaultFormData: SubscribeFormData = {
  email: '',
  firstName: '',
  preferences: {
    blogUpdates: true,
    contentUpdates: true,
    generalUpdates: false,
  },
};

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const useSubscribeStore = create<SubscribeState>((set, get) => ({
  isLoading: false,
  error: null,
  isSubmitted: false,
  formData: defaultFormData,

  setFormData: (data) => {
    set((state) => ({
      formData: { ...state.formData, ...data },
    }));
  },

  setEmail: (email) => {
    set((state) => ({
      formData: { ...state.formData, email },
    }));
  },

  setPreferences: (preferences) => {
    set((state) => ({
      formData: {
        ...state.formData,
        preferences: { ...state.formData.preferences, ...preferences },
      },
    }));
  },

  validateEmail: (email) => {
    if (!email) {
      return 'Email is required';
    }
    if (!emailRegex.test(email)) {
      return 'Please enter a valid email address';
    }
    return null;
  },

  submitSubscription: async (data) => {
    set({ isLoading: true, error: null });

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Validate email
      const emailError = get().validateEmail(data.email);
      if (emailError) {
        set({ error: emailError, isLoading: false });
        return false;
      }

      // Simulate API success/failure (90% success rate)
      const isSuccess = Math.random() > 0.1;

      if (isSuccess) {
        console.log('Subscribe API call successful:', data);
        set({
          isLoading: false,
          isSubmitted: true,
          error: null,
        });
        return true;
      } else {
        set({
          error: 'Failed to subscribe. Please try again later.',
          isLoading: false,
        });
        return false;
      }
    } catch (error) {
      console.error('Subscribe API error:', error);
      set({
        error: 'An unexpected error occurred. Please try again.',
        isLoading: false,
      });
      return false;
    }
  },

  unsubscribe: async (email) => {
    set({ isLoading: true, error: null });

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Validate email
      const emailError = get().validateEmail(email);
      if (emailError) {
        set({ error: emailError, isLoading: false });
        return false;
      }

      console.log('Unsubscribe API call successful:', email);
      set({
        isLoading: false,
        error: null,
      });
      return true;
    } catch (error) {
      console.error('Unsubscribe API error:', error);
      set({
        error: 'Failed to unsubscribe. Please try again later.',
        isLoading: false,
      });
      return false;
    }
  },

  resetForm: () => {
    set({
      formData: defaultFormData,
      error: null,
      isSubmitted: false,
      isLoading: false,
    });
  },

  clearError: () => {
    set({ error: null });
  },
}));