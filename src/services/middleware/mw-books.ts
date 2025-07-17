import { Book } from '../types/model-books.types';

// Validation middleware for book data
export const validateBook = (book: Partial<Book>): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Required fields validation
  if (!book.title || book.title.trim() === '') {
    errors.push('Title is required');
  }

  if (!book.author || book.author.trim() === '') {
    errors.push('Author is required');
  }

  if (!book.description || book.description.trim() === '') {
    errors.push('Description is required');
  }

  if (!book.category || book.category.trim() === '') {
    errors.push('Category is required');
  }

  // Status validation
  if (book.status && !['reading', 'completed', 'want-to-read'].includes(book.status)) {
    errors.push('Status must be one of: reading, completed, want-to-read');
  }

  // Rating validation
  if (book.rating !== undefined && (book.rating < 1 || book.rating > 5)) {
    errors.push('Rating must be between 1 and 5');
  }

  // ISBN validation (basic format check)
  if (book.isbn && !/^(?:ISBN(?:-1[03])?:? )?(?=[0-9X]{10}$|(?=(?:[0-9]+[- ]){3})[- 0-9X]{13}$|97[89][0-9]{10}$|(?=(?:[0-9]+[- ]){4})[- 0-9]{17}$)/.test(book.isbn)) {
    errors.push('ISBN format is invalid');
  }

  return {
    valid: errors.length === 0,
    errors
  };
};

// Transform book data for API consumption
export const transformBookForAPI = (book: Partial<Book>): Partial<Book> => {
  const transformed = { ...book };

  // Ensure metadata exists
  if (!transformed.metadata) {
    transformed.metadata = {
      tags: [],
      views: 0,
      likes: 0
    };
  }

  // Trim string fields
  if (transformed.title) transformed.title = transformed.title.trim();
  if (transformed.author) transformed.author = transformed.author.trim();
  if (transformed.description) transformed.description = transformed.description.trim();
  if (transformed.category) transformed.category = transformed.category.trim();
  if (transformed.review) transformed.review = transformed.review.trim();

  // Normalize status
  if (transformed.status) {
    transformed.status = transformed.status.toLowerCase() as Book['status'];
  }

  return transformed;
};

// Transform book data received from API
export const transformBookFromAPI = (book: any): Book => {
  return {
    ...book,
    dateAdded: new Date(book.dateAdded),
    dateStarted: book.dateStarted ? new Date(book.dateStarted) : undefined,
    dateCompleted: book.dateCompleted ? new Date(book.dateCompleted) : undefined,
    dateModified: new Date(book.dateModified),
    metadata: {
      tags: book.metadata?.tags || [],
      views: book.metadata?.views || 0,
      likes: book.metadata?.likes || 0
    }
  };
};

// Sort books by various criteria
export const sortBooks = (books: Book[], sortBy: 'title' | 'author' | 'dateAdded' | 'dateModified' | 'rating', order: 'asc' | 'desc' = 'asc'): Book[] => {
  return [...books].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'author':
        comparison = a.author.localeCompare(b.author);
        break;
      case 'dateAdded':
        comparison = a.dateAdded.getTime() - b.dateAdded.getTime();
        break;
      case 'dateModified':
        comparison = a.dateModified.getTime() - b.dateModified.getTime();
        break;
      case 'rating':
        comparison = (a.rating || 0) - (b.rating || 0);
        break;
    }

    return order === 'desc' ? -comparison : comparison;
  });
};

// Filter books by multiple criteria
export const filterBooks = (books: Book[], filters: {
  category?: string;
  status?: Book['status'];
  rating?: number;
  tags?: string[];
}): Book[] => {
  return books.filter(book => {
    if (filters.category && book.category !== filters.category) return false;
    if (filters.status && book.status !== filters.status) return false;
    if (filters.rating && book.rating !== filters.rating) return false;
    if (filters.tags && filters.tags.length > 0) {
      const hasMatchingTag = filters.tags.some(tag => 
        book.metadata.tags.includes(tag)
      );
      if (!hasMatchingTag) return false;
    }
    return true;
  });
};