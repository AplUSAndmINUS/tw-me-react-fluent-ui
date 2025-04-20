export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  media: string;
  dateCreated: Date;
  dateModified: Date;
  metadata: {
    tags: string[];
    views: number;
    likes: number;
  };
  category: string;
}
