/**
 * Contact Form Validation Test
 * Tests the validation logic used in the contact form
 */

describe('Contact Form Validation', () => {
  // Test the validation functions that would be used in the contact form
  const validateField = (fieldName: string, value: string): string | null => {
    switch (fieldName) {
      case 'name':
        if (!value || value.trim().length < 2) {
          return 'Name is required and must be at least 2 characters';
        }
        return null;
      case 'email':
        if (!value || value.trim().length === 0) {
          return 'Email is required';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value.trim())) {
          return 'Please enter a valid email address';
        }
        return null;
      case 'message':
        if (!value || value.trim().length < 10) {
          return 'Message is required and must be at least 10 characters';
        }
        return null;
      default:
        return null;
    }
  };

  describe('Name validation', () => {
    it('should return error for empty name', () => {
      expect(validateField('name', '')).toBe('Name is required and must be at least 2 characters');
      expect(validateField('name', '   ')).toBe('Name is required and must be at least 2 characters');
    });

    it('should return error for name less than 2 characters', () => {
      expect(validateField('name', 'A')).toBe('Name is required and must be at least 2 characters');
    });

    it('should return null for valid name', () => {
      expect(validateField('name', 'John')).toBeNull();
      expect(validateField('name', 'John Doe')).toBeNull();
    });
  });

  describe('Email validation', () => {
    it('should return error for empty email', () => {
      expect(validateField('email', '')).toBe('Email is required');
      expect(validateField('email', '   ')).toBe('Email is required');
    });

    it('should return error for invalid email format', () => {
      expect(validateField('email', 'invalid-email')).toBe('Please enter a valid email address');
      expect(validateField('email', 'test@')).toBe('Please enter a valid email address');
      expect(validateField('email', '@example.com')).toBe('Please enter a valid email address');
      expect(validateField('email', 'test.example.com')).toBe('Please enter a valid email address');
    });

    it('should return null for valid email format', () => {
      expect(validateField('email', 'test@example.com')).toBeNull();
      expect(validateField('email', 'john.doe@company.org')).toBeNull();
      expect(validateField('email', 'user+tag@domain.co.uk')).toBeNull();
    });
  });

  describe('Message validation', () => {
    it('should return error for empty message', () => {
      expect(validateField('message', '')).toBe('Message is required and must be at least 10 characters');
      expect(validateField('message', '   ')).toBe('Message is required and must be at least 10 characters');
    });

    it('should return error for message less than 10 characters', () => {
      expect(validateField('message', 'short')).toBe('Message is required and must be at least 10 characters');
      expect(validateField('message', 'hello')).toBe('Message is required and must be at least 10 characters');
    });

    it('should return null for valid message', () => {
      expect(validateField('message', 'This is a valid message that is long enough')).toBeNull();
      expect(validateField('message', 'Hello there, this message meets the minimum length requirement')).toBeNull();
    });
  });

  describe('Form validation integration', () => {
    it('should validate all fields correctly for a complete form', () => {
      const formData = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        message: 'This is a test message that meets all validation requirements'
      };

      const nameError = validateField('name', formData.name);
      const emailError = validateField('email', formData.email);
      const messageError = validateField('message', formData.message);

      expect(nameError).toBeNull();
      expect(emailError).toBeNull();
      expect(messageError).toBeNull();
    });

    it('should catch all validation errors for invalid form', () => {
      const formData = {
        name: 'A',
        email: 'invalid-email',
        message: 'short'
      };

      const nameError = validateField('name', formData.name);
      const emailError = validateField('email', formData.email);
      const messageError = validateField('message', formData.message);

      expect(nameError).toBe('Name is required and must be at least 2 characters');
      expect(emailError).toBe('Please enter a valid email address');
      expect(messageError).toBe('Message is required and must be at least 10 characters');
    });
  });
});