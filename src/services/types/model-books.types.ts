// React.js model TS for Books
export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  isbn?: string;
  category: string;
  image?: string;
  imageDescription?: string;
  status: 'reading' | 'completed' | 'want-to-read';
  rating?: number;
  review?: string;
  metadata: {
    tags: string[];
    views: number;
    likes: number;
  };
  dateAdded: Date;
  dateStarted?: Date;
  dateCompleted?: Date;
  dateModified: Date;
}

export interface BookImage {
  filename: string;
  url: string;
  description: string;
}

export interface BookReview {
  id: string;
  bookId: string;
  user: string;
  rating: number;
  review: string;
  date: Date;
}