/**
 * Contact Store
 * Zustand store for managing contact form submissions
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { ContactMeDTO } from '../../api/types';

interface ContactState {
  // Form state
  formData: ContactMeDTO;

  // Loading and error states
  isSubmitting: boolean;
  submitSuccess: boolean;
  error: string | null;

  // Submission history
  lastSubmission: {
    data: ContactMeDTO;
    timestamp: string;
    success: boolean;
  } | null;

  // Actions
  setFormData: (data: Partial<ContactMeDTO>) => void;
  resetForm: () => void;
  submitContactForm: () => Promise<boolean>;
  clearErrors: () => void;
  clearSubmissionStatus: () => void;
}

// Default empty form state
const defaultFormState: ContactMeDTO = {
  name: '',
  email: '',
  message: '',
};

export const useContactStore = create<ContactState>()(
  devtools(
    (set, get) => ({
      // Initial state
      formData: { ...defaultFormState },
      isSubmitting: false,
      submitSuccess: false,
      error: null,
      lastSubmission: null,

      // Actions
      setFormData: (data: Partial<ContactMeDTO>) => {
        set({
          formData: { ...get().formData, ...data },
        });
      },

      resetForm: () => {
        set({
          formData: { ...defaultFormState },
          error: null,
          // Don't reset submitSuccess here - let it stay true to show the message
        });
      },

      submitContactForm: async () => {
        const state = get();
        const { formData } = state;

        // Basic validation
        const validationErrors = validateContactForm(formData);
        if (validationErrors) {
          set({ error: validationErrors });
          return false;
        }

        set({ isSubmitting: true, error: null });

        try {
          // Direct API call to Azure Function without using the full API client
          const response = await submitToAzureFunction(formData);

          // console.log('🏦 Store received response:', response);

          if (response.success) {
            // console.log('✅ Setting success state in store');
            const newState = {
              isSubmitting: false,
              submitSuccess: true,
              lastSubmission: {
                data: { ...formData },
                timestamp: new Date().toISOString(),
                success: true,
              },
            };
            // console.log('🔄 New store state will be:', newState);
            set(newState);
            return true;
          } else {
            // console.log('❌ Setting error state in store');
            set({
              isSubmitting: false,
              error: response.message || 'Submission failed',
              submitSuccess: false,
              lastSubmission: {
                data: { ...formData },
                timestamp: new Date().toISOString(),
                success: false,
              },
            });
            return false;
          }
        } catch (error) {
          const errorMessage =
            error instanceof Error
              ? error.message
              : 'An unexpected error occurred';
          set({
            isSubmitting: false,
            error: errorMessage,
            submitSuccess: false,
            lastSubmission: {
              data: { ...formData },
              timestamp: new Date().toISOString(),
              success: false,
            },
          });
          return false;
        }
      },

      clearErrors: () => {
        set({ error: null });
      },

      clearSubmissionStatus: () => {
        set({ submitSuccess: false });
      },
    }),
    { name: 'ContactStore' }
  )
);

/**
 * Validate contact form data
 */
function validateContactForm(data: ContactMeDTO): string | null {
  if (!data.name || data.name.trim().length < 2) {
    return 'Name is required and must be at least 2 characters';
  }

  if (!data.email || !isValidEmail(data.email)) {
    return 'A valid email address is required';
  }

  if (!data.message || data.message.trim().length < 10) {
    return 'Message is required and must be at least 10 characters';
  }

  return null;
}

/**
 * Validate email format
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Direct submission to Azure Function without API client dependency
 */
async function submitToAzureFunction(contactData: ContactMeDTO): Promise<{
  success: boolean;
  message: string;
}> {
  // Determine endpoint based on environment
  const isLocalhost =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';
  const endpoint = isLocalhost ? 'http://localhost:7071/api/smtp' : '/api/smtp';

  // console.log('🌐 Environment check:', {
  //   hostname: window.location.hostname,
  //   isLocalhost,
  //   endpoint,
  // });
  // console.log('🚀 Submitting contact form to:', endpoint);
  // console.log('📤 Contact data:', contactData);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactData),
    });

    // console.log('📥 Response status:', response.status);
    // console.log(
    //   '📥 Response headers:',
    //   Object.fromEntries(response.headers.entries())
    // );

    // Check if response has content before trying to parse JSON
    const contentType = response.headers.get('content-type');
    const hasContent = response.headers.get('content-length') !== '0';

    // console.log('📄 Content-Type:', contentType);
    // console.log('📏 Has content:', hasContent);

    let responseData: any = {};

    // Only try to parse JSON if we have content and it's JSON
    if (hasContent && contentType?.includes('application/json')) {
      try {
        const responseText = await response.text();
        // console.log('📝 Raw response text:', responseText);

        if (responseText.trim()) {
          responseData = JSON.parse(responseText);
        } else {
          // console.warn('⚠️ Empty response body');
          responseData = {
            success: false,
            message: 'Empty response from server',
          };
        }
      } catch (parseError) {
        // console.error('❌ JSON parse error:', parseError);
        throw new Error('Invalid JSON response from server');
      }
    } else {
      // Handle non-JSON or empty responses
      const responseText = await response.text();
      // console.log('📝 Non-JSON response:', responseText);

      if (!response.ok) {
        throw new Error(
          responseText || `HTTP ${response.status}: ${response.statusText}`
        );
      }

      // For successful non-JSON responses
      responseData = {
        success: true,
        message: 'Request completed successfully',
      };
    }

    // console.log('🎯 Parsed response data:', responseData);

    if (!response.ok) {
      throw new Error(
        responseData.message ||
          `HTTP ${response.status}: Failed to submit contact form`
      );
    }

    // Return the actual response data from Azure Function
    return {
      success: responseData.success || true,
      message: responseData.message || 'Contact form submitted successfully',
    };
  } catch (error) {
    // console.error('❌ Contact form submission error:', error);
    throw error;
  }
}
