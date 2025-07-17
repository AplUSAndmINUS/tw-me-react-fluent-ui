import { describe, it, expect } from '@jest/globals';
import { validateBook, transformBookForAPI } from '../services/middleware/mw-books';
import { validateContactForm, transformContactFormForAPI } from '../services/middleware/mw-contact';
import { Book } from '../services/types/model-books.types';
import { ContactMeForm } from '../services/types/model-contactme.types';

describe('Books API Structure', () => {
  it('should validate book data correctly', () => {
    const validBook: Partial<Book> = {
      title: 'Test Book',
      author: 'Test Author',
      description: 'Test Description',
      category: 'Fiction',
      status: 'reading'
    };

    const validation = validateBook(validBook);
    expect(validation.valid).toBe(true);
    expect(validation.errors).toHaveLength(0);
  });

  it('should reject invalid book data', () => {
    const invalidBook: Partial<Book> = {
      title: '',
      author: 'Test Author',
      description: 'Test Description',
      category: ''
    };

    const validation = validateBook(invalidBook);
    expect(validation.valid).toBe(false);
    expect(validation.errors.length).toBeGreaterThan(0);
  });

  it('should transform book data for API', () => {
    const book: Partial<Book> = {
      title: '  Test Book  ',
      author: '  Test Author  ',
      description: 'Test Description',
      category: 'Fiction',
      status: 'reading'
    };

    const transformed = transformBookForAPI(book);
    expect(transformed.title).toBe('Test Book');
    expect(transformed.author).toBe('Test Author');
    expect(transformed.metadata).toBeDefined();
    expect(transformed.metadata?.tags).toEqual([]);
    expect(transformed.metadata?.views).toBe(0);
    expect(transformed.metadata?.likes).toBe(0);
  });
});

describe('Contact API Structure', () => {
  it('should validate contact form data correctly', () => {
    const validForm: Partial<ContactMeForm> = {
      name: 'Test User',
      email: 'test@example.com',
      subject: 'Test Subject',
      message: 'Test Message'
    };

    const validation = validateContactForm(validForm);
    expect(validation.valid).toBe(true);
    expect(validation.errors).toHaveLength(0);
  });

  it('should reject invalid contact form data', () => {
    const invalidForm: Partial<ContactMeForm> = {
      name: '',
      email: 'invalid-email',
      subject: 'Test Subject',
      message: ''
    };

    const validation = validateContactForm(invalidForm);
    expect(validation.valid).toBe(false);
    expect(validation.errors.length).toBeGreaterThan(0);
  });

  it('should transform contact form data for API', () => {
    const form: Partial<ContactMeForm> = {
      name: '  Test User  ',
      email: '  TEST@EXAMPLE.COM  ',
      subject: '  Test Subject  ',
      message: 'Test Message'
    };

    const transformed = transformContactFormForAPI(form);
    expect(transformed.name).toBe('Test User');
    expect(transformed.email).toBe('test@example.com');
    expect(transformed.subject).toBe('Test Subject');
    expect(transformed.metadata).toBeDefined();
    expect(transformed.status).toBe('pending');
  });
});

describe('API Import Structure', () => {
  it('should be able to import API functions', async () => {
    // Test that the API functions can be imported without errors
    const { fetchBooks, createBook, updateBook, deleteBook } = await import('../services/apis/books-api');
    const { submitContactForm, fetchContactForms } = await import('../services/apis/contact-api');
    
    expect(typeof fetchBooks).toBe('function');
    expect(typeof createBook).toBe('function');
    expect(typeof updateBook).toBe('function');
    expect(typeof deleteBook).toBe('function');
    expect(typeof submitContactForm).toBe('function');
    expect(typeof fetchContactForms).toBe('function');
  });

  it('should be able to import store functions', async () => {
    // Test that the store functions can be imported without errors
    const { useBooksStore } = await import('../store/store-specs/booksStore');
    const { useContactStore } = await import('../store/store-specs/contactStore');
    
    expect(typeof useBooksStore).toBe('function');
    expect(typeof useContactStore).toBe('function');
  });
});