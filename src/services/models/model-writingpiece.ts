export interface WritingPiece {
  id: string;
  title: string;
  author: string;
  content: string;
  datePublished: Date;
  dateModified: Date;
  metadata: {
    tags: string[];
    views: number;
    likes: number;
  };
  category: string;
}
