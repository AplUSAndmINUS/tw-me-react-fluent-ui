import azureFunctionsApi from './azure-functions-config';
import { ContactMeForm, ContactMeResponse, ContactMeSettings } from '../types/model-contactme.types';

const CONTACT_ENDPOINT = '/contact';

// Submit a contact form
export const submitContactForm = async (data: Omit<ContactMeForm, 'id' | 'status' | 'dateSubmitted' | 'dateRead' | 'dateResponded'>): Promise<ContactMeForm> => {
  try {
    const response = await azureFunctionsApi.post(CONTACT_ENDPOINT, data);
    return response.data;
  } catch (error) {
    throw new Error('Failed to submit contact form');
  }
};

// Fetch all contact forms (admin functionality)
export const fetchContactForms = async (): Promise<ContactMeForm[]> => {
  try {
    const response = await azureFunctionsApi.get(CONTACT_ENDPOINT);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch contact forms');
  }
};

// Fetch a single contact form by ID
export const fetchContactForm = async (id: string): Promise<ContactMeForm> => {
  try {
    const response = await azureFunctionsApi.get(`${CONTACT_ENDPOINT}/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch contact form');
  }
};

// Update contact form status (mark as read, responded, etc.)
export const updateContactFormStatus = async (id: string, status: ContactMeForm['status']): Promise<ContactMeForm> => {
  try {
    const response = await azureFunctionsApi.patch(`${CONTACT_ENDPOINT}/${id}/status`, { status });
    return response.data;
  } catch (error) {
    throw new Error('Failed to update contact form status');
  }
};

// Delete a contact form
export const deleteContactForm = async (id: string): Promise<void> => {
  try {
    await azureFunctionsApi.delete(`${CONTACT_ENDPOINT}/${id}`);
  } catch (error) {
    throw new Error('Failed to delete contact form');
  }
};

// Add a response to a contact form
export const addContactResponse = async (contactId: string, responseData: Omit<ContactMeResponse, 'id' | 'contactId' | 'dateResponded'>): Promise<ContactMeResponse> => {
  try {
    const response = await azureFunctionsApi.post(`${CONTACT_ENDPOINT}/${contactId}/response`, responseData);
    return response.data;
  } catch (error) {
    throw new Error('Failed to add contact response');
  }
};

// Get contact forms by status
export const getContactFormsByStatus = async (status: ContactMeForm['status']): Promise<ContactMeForm[]> => {
  try {
    const response = await azureFunctionsApi.get(`${CONTACT_ENDPOINT}/status/${status}`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch contact forms by status');
  }
};

// Search contact forms
export const searchContactForms = async (query: string): Promise<ContactMeForm[]> => {
  try {
    const response = await azureFunctionsApi.get(`${CONTACT_ENDPOINT}/search`, {
      params: { q: query }
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to search contact forms');
  }
};

// Get contact settings
export const getContactSettings = async (): Promise<ContactMeSettings> => {
  try {
    const response = await azureFunctionsApi.get(`${CONTACT_ENDPOINT}/settings`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch contact settings');
  }
};

// Update contact settings
export const updateContactSettings = async (settings: Partial<ContactMeSettings>): Promise<ContactMeSettings> => {
  try {
    const response = await azureFunctionsApi.put(`${CONTACT_ENDPOINT}/settings`, settings);
    return response.data;
  } catch (error) {
    throw new Error('Failed to update contact settings');
  }
};