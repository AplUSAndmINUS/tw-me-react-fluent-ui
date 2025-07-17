import { create } from 'zustand';
import { Book } from '../../services/types/model-books.types';
import * as booksApi from '../../services/apis/books-api';
import { transformBookFromAPI, sortBooks, filterBooks } from '../../services/middleware/mw-books';

export interface BooksState {
  books: Record<string, Book>;
  isLoading: boolean;
  error: string | null;
  currentBook: Book | null;
  searchResults: Book[];
  sortBy: 'title' | 'author' | 'dateAdded' | 'dateModified' | 'rating';
  sortOrder: 'asc' | 'desc';
  statusFilter: Book['status'] | null;
  categoryFilter: string | null;
}

export interface BooksActions {
  // Basic CRUD operations
  fetchBooks: () => Promise<void>;
  fetchBook: (id: string) => Promise<void>;
  createBook: (book: Omit<Book, 'id' | 'dateAdded' | 'dateModified'>) => Promise<void>;
  updateBook: (id: string, book: Partial<Book>) => Promise<void>;
  deleteBook: (id: string) => Promise<void>;
  
  // Search and filter operations
  searchBooks: (query: string) => Promise<void>;
  getBooksByCategory: (category: string) => Promise<void>;
  getBooksByStatus: (status: Book['status']) => Promise<void>;
  
  // UI state management
  setCurrentBook: (book: Book | null) => void;
  setSortBy: (sortBy: BooksState['sortBy']) => void;
  setSortOrder: (order: BooksState['sortOrder']) => void;
  setStatusFilter: (status: Book['status'] | null) => void;
  setCategoryFilter: (category: string | null) => void;
  clearError: () => void;
  clearSearchResults: () => void;
  
  // Computed getters
  getSortedBooks: () => Book[];
  getFilteredBooks: () => Book[];
  getBooksByStatusLocal: (status: Book['status']) => Book[];
  getBooksByCategoryLocal: (category: string) => Book[];
  getUniqueCategories: () => string[];
}

export type BooksStore = BooksState & BooksActions;

export const useBooksStore = create<BooksStore>((set, get) => ({
  // Initial state
  books: {},
  isLoading: false,
  error: null,
  currentBook: null,
  searchResults: [],
  sortBy: 'title',
  sortOrder: 'asc',
  statusFilter: null,
  categoryFilter: null,

  // Basic CRUD operations
  fetchBooks: async () => {
    set({ isLoading: true, error: null });
    try {
      const booksData = await booksApi.fetchBooks();
      const transformedBooks = booksData.map(transformBookFromAPI);
      const booksRecord = transformedBooks.reduce((acc, book) => {
        acc[book.id] = book;
        return acc;
      }, {} as Record<string, Book>);
      
      set({ books: booksRecord, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch books', isLoading: false });
    }
  },

  fetchBook: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const bookData = await booksApi.fetchBook(id);
      const transformedBook = transformBookFromAPI(bookData);
      
      set(state => ({
        books: { ...state.books, [id]: transformedBook },
        currentBook: transformedBook,
        isLoading: false
      }));
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch book', isLoading: false });
    }
  },

  createBook: async (book) => {
    set({ isLoading: true, error: null });
    try {
      const newBookData = await booksApi.createBook(book);
      const transformedBook = transformBookFromAPI(newBookData);
      
      set(state => ({
        books: { ...state.books, [transformedBook.id]: transformedBook },
        isLoading: false
      }));
    } catch (error: any) {
      set({ error: error.message || 'Failed to create book', isLoading: false });
    }
  },

  updateBook: async (id: string, book: Partial<Book>) => {
    set({ isLoading: true, error: null });
    try {
      const updatedBookData = await booksApi.updateBook(id, book);
      const transformedBook = transformBookFromAPI(updatedBookData);
      
      set(state => ({
        books: { ...state.books, [id]: transformedBook },
        currentBook: state.currentBook?.id === id ? transformedBook : state.currentBook,
        isLoading: false
      }));
    } catch (error: any) {
      set({ error: error.message || 'Failed to update book', isLoading: false });
    }
  },

  deleteBook: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await booksApi.deleteBook(id);
      
      set(state => {
        const newBooks = { ...state.books };
        delete newBooks[id];
        
        return {
          books: newBooks,
          currentBook: state.currentBook?.id === id ? null : state.currentBook,
          isLoading: false
        };
      });
    } catch (error: any) {
      set({ error: error.message || 'Failed to delete book', isLoading: false });
    }
  },

  // Search and filter operations
  searchBooks: async (query: string) => {
    set({ isLoading: true, error: null });
    try {
      const searchResults = await booksApi.searchBooks(query);
      const transformedResults = searchResults.map(transformBookFromAPI);
      
      set({ searchResults: transformedResults, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to search books', isLoading: false });
    }
  },

  getBooksByCategory: async (category: string) => {
    set({ isLoading: true, error: null });
    try {
      const booksData = await booksApi.getBooksByCategory(category);
      const transformedBooks = booksData.map(transformBookFromAPI);
      
      set({ searchResults: transformedBooks, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch books by category', isLoading: false });
    }
  },

  getBooksByStatus: async (status: Book['status']) => {
    set({ isLoading: true, error: null });
    try {
      const booksData = await booksApi.getBooksByStatus(status);
      const transformedBooks = booksData.map(transformBookFromAPI);
      
      set({ searchResults: transformedBooks, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch books by status', isLoading: false });
    }
  },

  // UI state management
  setCurrentBook: (book: Book | null) => {
    set({ currentBook: book });
  },

  setSortBy: (sortBy: BooksState['sortBy']) => {
    set({ sortBy });
  },

  setSortOrder: (order: BooksState['sortOrder']) => {
    set({ sortOrder: order });
  },

  setStatusFilter: (status: Book['status'] | null) => {
    set({ statusFilter: status });
  },

  setCategoryFilter: (category: string | null) => {
    set({ categoryFilter: category });
  },

  clearError: () => {
    set({ error: null });
  },

  clearSearchResults: () => {
    set({ searchResults: [] });
  },

  // Computed getters
  getSortedBooks: () => {
    const { books, sortBy, sortOrder } = get();
    const booksArray = Object.values(books);
    return sortBooks(booksArray, sortBy, sortOrder);
  },

  getFilteredBooks: () => {
    const { books, statusFilter, categoryFilter } = get();
    const booksArray = Object.values(books);
    
    return filterBooks(booksArray, {
      status: statusFilter || undefined,
      category: categoryFilter || undefined
    });
  },

  getBooksByStatusLocal: (status: Book['status']) => {
    const { books } = get();
    const booksArray = Object.values(books);
    return booksArray.filter(book => book.status === status);
  },

  getBooksByCategoryLocal: (category: string) => {
    const { books } = get();
    const booksArray = Object.values(books);
    return booksArray.filter(book => book.category === category);
  },

  getUniqueCategories: () => {
    const { books } = get();
    const booksArray = Object.values(books);
    const categories = booksArray.map(book => book.category);
    return Array.from(new Set(categories)).sort();
  }
}));