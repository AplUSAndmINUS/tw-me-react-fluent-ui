import azureFunctionsApi from './azure-functions-config';
import { Book } from '../types/model-books.types';

const BOOKS_ENDPOINT = '/books';

// Fetch all books from the API
export const fetchBooks = async (): Promise<Book[]> => {
  try {
    const response = await azureFunctionsApi.get(BOOKS_ENDPOINT);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch books');
  }
};

// Fetch a single book by ID
export const fetchBook = async (id: string): Promise<Book> => {
  try {
    const response = await azureFunctionsApi.get(`${BOOKS_ENDPOINT}/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch book');
  }
};

// Create a new book
export const createBook = async (data: Omit<Book, 'id' | 'dateAdded' | 'dateModified'>): Promise<Book> => {
  try {
    // Check for duplicates based on title and author
    const existingBooks = await fetchBooks();
    const duplicate = existingBooks.find(
      book => book.title.toLowerCase() === data.title.toLowerCase() && 
               book.author.toLowerCase() === data.author.toLowerCase()
    );
    
    if (duplicate) {
      throw new Error('A book with the same title and author already exists');
    }

    const response = await azureFunctionsApi.post(BOOKS_ENDPOINT, data);
    return response.data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to create book');
  }
};

// Update an existing book
export const updateBook = async (id: string, data: Partial<Book>): Promise<Book> => {
  try {
    const response = await azureFunctionsApi.put(`${BOOKS_ENDPOINT}/${id}`, data);
    return response.data;
  } catch (error) {
    throw new Error('Failed to update book');
  }
};

// Delete a book
export const deleteBook = async (id: string): Promise<void> => {
  try {
    await azureFunctionsApi.delete(`${BOOKS_ENDPOINT}/${id}`);
  } catch (error) {
    throw new Error('Failed to delete book');
  }
};

// Search books by title, author, or category
export const searchBooks = async (query: string): Promise<Book[]> => {
  try {
    const response = await azureFunctionsApi.get(`${BOOKS_ENDPOINT}/search`, {
      params: { q: query }
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to search books');
  }
};

// Get books by category
export const getBooksByCategory = async (category: string): Promise<Book[]> => {
  try {
    const response = await azureFunctionsApi.get(`${BOOKS_ENDPOINT}/category/${category}`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch books by category');
  }
};

// Get books by status
export const getBooksByStatus = async (status: Book['status']): Promise<Book[]> => {
  try {
    const response = await azureFunctionsApi.get(`${BOOKS_ENDPOINT}/status/${status}`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch books by status');
  }
};