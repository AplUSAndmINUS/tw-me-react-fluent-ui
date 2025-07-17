import { create } from 'zustand';
import { ContactMeForm, ContactMeResponse, ContactMeSettings } from '../../services/types/model-contactme.types';
import * as contactApi from '../../services/apis/contact-api';
import { transformContactFormFromAPI, sortContactForms, filterContactForms } from '../../services/middleware/mw-contact';

export interface ContactState {
  contactForms: Record<string, ContactMeForm>;
  isLoading: boolean;
  error: string | null;
  currentForm: ContactMeForm | null;
  searchResults: ContactMeForm[];
  settings: ContactMeSettings | null;
  sortBy: 'name' | 'email' | 'subject' | 'dateSubmitted' | 'status';
  sortOrder: 'asc' | 'desc';
  statusFilter: ContactMeForm['status'] | null;
  isSubmitting: boolean;
  submitSuccess: boolean;
}

export interface ContactActions {
  // Form submission (public)
  submitContactForm: (form: Omit<ContactMeForm, 'id' | 'status' | 'dateSubmitted' | 'dateRead' | 'dateResponded'>) => Promise<void>;
  clearSubmitState: () => void;
  
  // Admin operations
  fetchContactForms: () => Promise<void>;
  fetchContactForm: (id: string) => Promise<void>;
  updateContactFormStatus: (id: string, status: ContactMeForm['status']) => Promise<void>;
  deleteContactForm: (id: string) => Promise<void>;
  addContactResponse: (contactId: string, response: Omit<ContactMeResponse, 'id' | 'contactId' | 'dateResponded'>) => Promise<void>;
  
  // Search and filter operations
  searchContactForms: (query: string) => Promise<void>;
  getContactFormsByStatus: (status: ContactMeForm['status']) => Promise<void>;
  
  // Settings management
  fetchContactSettings: () => Promise<void>;
  updateContactSettings: (settings: Partial<ContactMeSettings>) => Promise<void>;
  
  // UI state management
  setCurrentForm: (form: ContactMeForm | null) => void;
  setSortBy: (sortBy: ContactState['sortBy']) => void;
  setSortOrder: (order: ContactState['sortOrder']) => void;
  setStatusFilter: (status: ContactMeForm['status'] | null) => void;
  clearError: () => void;
  clearSearchResults: () => void;
  
  // Computed getters
  getSortedForms: () => ContactMeForm[];
  getFilteredForms: () => ContactMeForm[];
  getFormsByStatusLocal: (status: ContactMeForm['status']) => ContactMeForm[];
  getUnreadCount: () => number;
  getPendingCount: () => number;
}

export type ContactStore = ContactState & ContactActions;

export const useContactStore = create<ContactStore>((set, get) => ({
  // Initial state
  contactForms: {},
  isLoading: false,
  error: null,
  currentForm: null,
  searchResults: [],
  settings: null,
  sortBy: 'dateSubmitted',
  sortOrder: 'desc',
  statusFilter: null,
  isSubmitting: false,
  submitSuccess: false,

  // Form submission (public)
  submitContactForm: async (form) => {
    set({ isSubmitting: true, error: null, submitSuccess: false });
    try {
      const submittedForm = await contactApi.submitContactForm(form);
      const transformedForm = transformContactFormFromAPI(submittedForm);
      
      set(state => ({
        contactForms: { ...state.contactForms, [transformedForm.id]: transformedForm },
        isSubmitting: false,
        submitSuccess: true
      }));
    } catch (error: any) {
      set({ error: error.message || 'Failed to submit contact form', isSubmitting: false, submitSuccess: false });
    }
  },

  clearSubmitState: () => {
    set({ isSubmitting: false, submitSuccess: false, error: null });
  },

  // Admin operations
  fetchContactForms: async () => {
    set({ isLoading: true, error: null });
    try {
      const formsData = await contactApi.fetchContactForms();
      const transformedForms = formsData.map(transformContactFormFromAPI);
      const formsRecord = transformedForms.reduce((acc, form) => {
        acc[form.id] = form;
        return acc;
      }, {} as Record<string, ContactMeForm>);
      
      set({ contactForms: formsRecord, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch contact forms', isLoading: false });
    }
  },

  fetchContactForm: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const formData = await contactApi.fetchContactForm(id);
      const transformedForm = transformContactFormFromAPI(formData);
      
      set(state => ({
        contactForms: { ...state.contactForms, [id]: transformedForm },
        currentForm: transformedForm,
        isLoading: false
      }));
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch contact form', isLoading: false });
    }
  },

  updateContactFormStatus: async (id: string, status: ContactMeForm['status']) => {
    set({ isLoading: true, error: null });
    try {
      const updatedForm = await contactApi.updateContactFormStatus(id, status);
      const transformedForm = transformContactFormFromAPI(updatedForm);
      
      set(state => ({
        contactForms: { ...state.contactForms, [id]: transformedForm },
        currentForm: state.currentForm?.id === id ? transformedForm : state.currentForm,
        isLoading: false
      }));
    } catch (error: any) {
      set({ error: error.message || 'Failed to update contact form status', isLoading: false });
    }
  },

  deleteContactForm: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await contactApi.deleteContactForm(id);
      
      set(state => {
        const newForms = { ...state.contactForms };
        delete newForms[id];
        
        return {
          contactForms: newForms,
          currentForm: state.currentForm?.id === id ? null : state.currentForm,
          isLoading: false
        };
      });
    } catch (error: any) {
      set({ error: error.message || 'Failed to delete contact form', isLoading: false });
    }
  },

  addContactResponse: async (contactId: string, response) => {
    set({ isLoading: true, error: null });
    try {
      const responseData = await contactApi.addContactResponse(contactId, response);
      // Update the contact form status to 'responded'
      await get().updateContactFormStatus(contactId, 'responded');
      
      set({ isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to add contact response', isLoading: false });
    }
  },

  // Search and filter operations
  searchContactForms: async (query: string) => {
    set({ isLoading: true, error: null });
    try {
      const searchResults = await contactApi.searchContactForms(query);
      const transformedResults = searchResults.map(transformContactFormFromAPI);
      
      set({ searchResults: transformedResults, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to search contact forms', isLoading: false });
    }
  },

  getContactFormsByStatus: async (status: ContactMeForm['status']) => {
    set({ isLoading: true, error: null });
    try {
      const formsData = await contactApi.getContactFormsByStatus(status);
      const transformedForms = formsData.map(transformContactFormFromAPI);
      
      set({ searchResults: transformedForms, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch contact forms by status', isLoading: false });
    }
  },

  // Settings management
  fetchContactSettings: async () => {
    set({ isLoading: true, error: null });
    try {
      const settings = await contactApi.getContactSettings();
      set({ settings, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch contact settings', isLoading: false });
    }
  },

  updateContactSettings: async (settings: Partial<ContactMeSettings>) => {
    set({ isLoading: true, error: null });
    try {
      const updatedSettings = await contactApi.updateContactSettings(settings);
      set({ settings: updatedSettings, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to update contact settings', isLoading: false });
    }
  },

  // UI state management
  setCurrentForm: (form: ContactMeForm | null) => {
    set({ currentForm: form });
  },

  setSortBy: (sortBy: ContactState['sortBy']) => {
    set({ sortBy });
  },

  setSortOrder: (order: ContactState['sortOrder']) => {
    set({ sortOrder: order });
  },

  setStatusFilter: (status: ContactMeForm['status'] | null) => {
    set({ statusFilter: status });
  },

  clearError: () => {
    set({ error: null });
  },

  clearSearchResults: () => {
    set({ searchResults: [] });
  },

  // Computed getters
  getSortedForms: () => {
    const { contactForms, sortBy, sortOrder } = get();
    const formsArray = Object.values(contactForms);
    return sortContactForms(formsArray, sortBy, sortOrder);
  },

  getFilteredForms: () => {
    const { contactForms, statusFilter } = get();
    const formsArray = Object.values(contactForms);
    
    return filterContactForms(formsArray, {
      status: statusFilter || undefined
    });
  },

  getFormsByStatusLocal: (status: ContactMeForm['status']) => {
    const { contactForms } = get();
    const formsArray = Object.values(contactForms);
    return formsArray.filter(form => form.status === status);
  },

  getUnreadCount: () => {
    const { contactForms } = get();
    const formsArray = Object.values(contactForms);
    return formsArray.filter(form => form.status === 'pending').length;
  },

  getPendingCount: () => {
    const { contactForms } = get();
    const formsArray = Object.values(contactForms);
    return formsArray.filter(form => form.status === 'pending' || form.status === 'read').length;
  }
}));