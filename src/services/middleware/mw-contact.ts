import { ContactMeForm } from '../types/model-contactme.types';

// Validation middleware for contact form data
export const validateContactForm = (form: Partial<ContactMeForm>): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Required fields validation
  if (!form.name || form.name.trim() === '') {
    errors.push('Name is required');
  }

  if (!form.email || form.email.trim() === '') {
    errors.push('Email is required');
  }

  if (!form.subject || form.subject.trim() === '') {
    errors.push('Subject is required');
  }

  if (!form.message || form.message.trim() === '') {
    errors.push('Message is required');
  }

  // Email format validation
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.push('Email format is invalid');
  }

  // Length validations
  if (form.name && form.name.length > 100) {
    errors.push('Name must be less than 100 characters');
  }

  if (form.subject && form.subject.length > 200) {
    errors.push('Subject must be less than 200 characters');
  }

  if (form.message && form.message.length > 5000) {
    errors.push('Message must be less than 5000 characters');
  }

  // Status validation
  if (form.status && !['pending', 'read', 'responded'].includes(form.status)) {
    errors.push('Status must be one of: pending, read, responded');
  }

  return {
    valid: errors.length === 0,
    errors
  };
};

// Transform contact form data for API consumption
export const transformContactFormForAPI = (form: Partial<ContactMeForm>): Partial<ContactMeForm> => {
  const transformed = { ...form };

  // Trim string fields
  if (transformed.name) transformed.name = transformed.name.trim();
  if (transformed.email) transformed.email = transformed.email.trim().toLowerCase();
  if (transformed.subject) transformed.subject = transformed.subject.trim();
  if (transformed.message) transformed.message = transformed.message.trim();

  // Ensure metadata exists
  if (!transformed.metadata) {
    transformed.metadata = {};
  }

  // Set default status
  if (!transformed.status) {
    transformed.status = 'pending';
  }

  return transformed;
};

// Transform contact form data received from API
export const transformContactFormFromAPI = (form: any): ContactMeForm => {
  return {
    ...form,
    dateSubmitted: new Date(form.dateSubmitted),
    dateRead: form.dateRead ? new Date(form.dateRead) : undefined,
    dateResponded: form.dateResponded ? new Date(form.dateResponded) : undefined,
    metadata: {
      userAgent: form.metadata?.userAgent,
      ipAddress: form.metadata?.ipAddress,
      referrer: form.metadata?.referrer
    }
  };
};

// Sort contact forms by various criteria
export const sortContactForms = (forms: ContactMeForm[], sortBy: 'name' | 'email' | 'subject' | 'dateSubmitted' | 'status', order: 'asc' | 'desc' = 'desc'): ContactMeForm[] => {
  return [...forms].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'email':
        comparison = a.email.localeCompare(b.email);
        break;
      case 'subject':
        comparison = a.subject.localeCompare(b.subject);
        break;
      case 'dateSubmitted':
        comparison = a.dateSubmitted.getTime() - b.dateSubmitted.getTime();
        break;
      case 'status':
        comparison = a.status.localeCompare(b.status);
        break;
    }

    return order === 'desc' ? -comparison : comparison;
  });
};

// Filter contact forms by multiple criteria
export const filterContactForms = (forms: ContactMeForm[], filters: {
  status?: ContactMeForm['status'];
  dateRange?: { start: Date; end: Date };
  searchTerm?: string;
}): ContactMeForm[] => {
  return forms.filter(form => {
    if (filters.status && form.status !== filters.status) return false;
    
    if (filters.dateRange) {
      const formDate = form.dateSubmitted;
      if (formDate < filters.dateRange.start || formDate > filters.dateRange.end) {
        return false;
      }
    }

    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      const searchableFields = [
        form.name,
        form.email,
        form.subject,
        form.message
      ];
      
      const hasMatch = searchableFields.some(field => 
        field.toLowerCase().includes(searchLower)
      );
      
      if (!hasMatch) return false;
    }

    return true;
  });
};

// Sanitize contact form data for security
export const sanitizeContactForm = (form: Partial<ContactMeForm>): Partial<ContactMeForm> => {
  const sanitized = { ...form };

  // Basic HTML/script tag removal
  const sanitizeString = (str: string): string => {
    return str
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<[^>]*>/g, '')
      .trim();
  };

  if (sanitized.name) sanitized.name = sanitizeString(sanitized.name);
  if (sanitized.subject) sanitized.subject = sanitizeString(sanitized.subject);
  if (sanitized.message) sanitized.message = sanitizeString(sanitized.message);

  return sanitized;
};

// Generate auto-reply message based on form data
export const generateAutoReplyMessage = (form: ContactMeForm, customMessage?: string): string => {
  if (customMessage) {
    return customMessage
      .replace('{{name}}', form.name)
      .replace('{{subject}}', form.subject);
  }

  return `Dear ${form.name},

Thank you for contacting us regarding "${form.subject}". We have received your message and will respond as soon as possible.

Best regards,
The Team`;
};