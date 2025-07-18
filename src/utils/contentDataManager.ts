/**
 * Content Data Manager
 * Handles switching between real API data and mock data based on feature flags
 */

import React from 'react';
import { ContentItem } from '../pages/unified-content-page/unified-content-page';
import {
  BlogPostDTO,
  BlogPostWithMediaDTO,
  BookDTO,
  BookWithMediaDTO,
} from '../api/types';
import { useBlogPostsStore } from '../store/store-specs/blogPostsStore';
import { useBooksStore } from '../store/store-specs/booksStore';
import { usePortfolioPiecesStore } from '../store/store-specs/portfolioPiecesStore';
import { faker } from '@faker-js/faker';

// Feature flags for API integration
export const CONTENT_API_FLAGS = {
  blog: true, // Enable real blog API
  books: true, // Enable real books API
  portfolio: false, // Still use mock data
  github: false, // Still use mock data
  videos: false, // Still use mock data
  music: false, // Still use mock data
  livestreams: false, // Still use mock data
};

// Check if API is available and configured
export const isApiAvailable = (): boolean => {
  try {
    const hasApiUrl = !!process.env.NEXT_PUBLIC_API_BASE_URL;
    const hasApiKey = !!process.env.NEXT_PUBLIC_API_KEY;
    const hasCdnUrl = !!process.env.NEXT_PUBLIC_CDN_BASE_URL;

    const isAvailable = hasApiUrl && hasApiKey && hasCdnUrl;

    // Debug logging in development
    if (process.env.NODE_ENV === 'development') {
      console.log('🔍 API Availability Check:', {
        hasApiUrl,
        hasApiKey,
        hasCdnUrl,
        isAvailable,
        apiUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'NOT SET',
        cdnUrl: process.env.NEXT_PUBLIC_CDN_BASE_URL || 'NOT SET',
        apiKey: process.env.NEXT_PUBLIC_API_KEY ? 'SET (hidden)' : 'NOT SET',
      });
    }

    return isAvailable;
  } catch (error) {
    console.error('Error checking API availability:', error);
    return false;
  }
};

// Convert API DTOs to ContentItem format
export const convertBlogPostToContentItem = (
  post: BlogPostDTO | BlogPostWithMediaDTO
): ContentItem => {
  // Handle both BlogPostDTO and BlogPostWithMediaDTO
  const blogPost = 'mediaItems' in post ? post : post;
  const mediaItems = 'mediaItems' in post ? post.mediaItems : [];

  // Find featured image
  const featuredImage = mediaItems.find(
    (media) => media.id === blogPost.featuredImageId
  );

  return {
    id: blogPost.slug,
    title: blogPost.title,
    description: blogPost.description,
    imageUrl: featuredImage?.url || undefined,
    imageAlt: featuredImage?.altText || `${blogPost.title} featured image`,
    date: new Date(blogPost.publishDate),
    author: blogPost.authorSlug,
    category: blogPost.category,
    content: blogPost.content,
    // Additional fields from DTO
    status: blogPost.status,
    tags: blogPost.tagsList,
    slug: blogPost.slug,
    lastModified: new Date(blogPost.lastModified),
    isPublished: blogPost.status === 'Published',
  };
};

// Convert Books DTO to ContentItem format
export const convertBookToContentItem = (
  book: BookDTO | BookWithMediaDTO
): ContentItem => {
  // Handle both BookDTO and BookWithMediaDTO
  const bookData = 'book' in book ? book.book : book;
  const mediaItems = 'mediaItems' in book ? book.mediaItems : [];

  // Find featured image
  const featuredImage = mediaItems.find(
    (media) => media.id === bookData.featuredImageId
  );

  return {
    id: bookData.slug,
    title: bookData.title,
    description: bookData.description,
    imageUrl: featuredImage?.url || undefined,
    imageAlt: featuredImage?.altText || `${bookData.title} cover`,
    date: new Date(bookData.publishDate),
    author: bookData.authorSlug,
    category: bookData.category,
    content: bookData.content,
    // Additional fields from DTO
    status: bookData.status,
    tags: bookData.tagsList,
    slug: bookData.slug,
    lastModified: new Date(bookData.lastModified),
    isPublished: bookData.status === 'Published',
  };
};

// Generate mock data (existing function moved here)
export const generateMockContent = (
  contentType: string,
  count: number = 12
): ContentItem[] => {
  return Array.from({ length: count }, (_, index) => {
    const id = `${contentType}-${index + 1}`;

    const baseContent = {
      id,
      date: faker.date.past(),
      author: 'Terence Waters',
    };

    switch (contentType) {
      case 'portfolio':
        return {
          ...baseContent,
          title: `Portfolio Project ${index + 1}`,
          description: `This is a portfolio project showcasing my skills in development and design.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 600, height: 400 }),
          imageAlt: `Portfolio Project ${index + 1} Image`,
          category: faker.helpers.arrayElement([
            'Web Development',
            'Mobile App',
            'Design',
            'Full-Stack',
          ]),
        };

      case 'books':
        return {
          ...baseContent,
          title: `Book Title ${index + 1}`,
          description: `An engaging book about various topics and insights.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 400, height: 600 }),
          imageAlt: `Book ${index + 1} Cover`,
          category: faker.helpers.arrayElement([
            'Fiction',
            'Non-Fiction',
            'Technical',
            'Biography',
          ]),
        };

      case 'videos':
        return {
          ...baseContent,
          title: `Video Content ${index + 1}`,
          description: `An informative video covering interesting topics.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 800, height: 450 }),
          imageAlt: `Video ${index + 1} Thumbnail`,
          category: faker.helpers.arrayElement([
            'Tutorial',
            'Vlog',
            'Review',
            'Documentary',
          ]),
        };

      case 'music':
        return {
          ...baseContent,
          title: `Music Track ${index + 1}`,
          description: `A musical composition with unique style and creativity.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 500, height: 500 }),
          imageAlt: `Music Track ${index + 1} Cover`,
          category: faker.helpers.arrayElement([
            'Electronic',
            'Acoustic',
            'Jazz',
            'Classical',
          ]),
        };

      case 'livestreams':
        return {
          ...baseContent,
          title: `Livestream ${index + 1}`,
          description: `A live streaming session covering various topics and interactions.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 800, height: 450 }),
          imageAlt: `Livestream ${index + 1} Thumbnail`,
          category: faker.helpers.arrayElement([
            'Live Coding',
            'Q&A',
            'Tutorial',
            'Discussion',
          ]),
        };

      case 'github':
        return {
          ...baseContent,
          title: `GitHub Project ${index + 1}`,
          description: `An open source project showcasing development skills and contributions.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 600, height: 400 }),
          imageAlt: `GitHub Project ${index + 1} Image`,
          category: faker.helpers.arrayElement([
            'Web Development',
            'Mobile App',
            'Library',
            'Tool',
          ]),
        };

      default: // 'blog' and others
        return {
          ...baseContent,
          title: `${contentType.charAt(0).toUpperCase() + contentType.slice(1)} Post ${index + 1}`,
          description: `This is a ${contentType} post with interesting content and insights.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 600, height: 400 }),
          imageAlt: `${contentType} Post ${index + 1} Image`,
          category: faker.helpers.arrayElement([
            'Technology',
            'Personal',
            'Tutorial',
            'News',
          ]),
        };
    }
  });
};

// Hook to get content data based on feature flags
export const useContentData = (contentType: string) => {
  const blogPostsStore = useBlogPostsStore();
  const booksStore = useBooksStore();
  const portfolioStore = usePortfolioPiecesStore();

  // Check if we should use real API for this content type
  const isContentTypeEnabled =
    CONTENT_API_FLAGS[contentType as keyof typeof CONTENT_API_FLAGS];
  const isApiConfigured = isApiAvailable();
  const shouldUseApi = isContentTypeEnabled && isApiConfigured;

  // Debug logging
  React.useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`🔍 Content Data Manager - ${contentType}:`, {
        isContentTypeEnabled,
        isApiConfigured,
        shouldUseApi,
        contentType,
      });
    }
  }, [contentType, isContentTypeEnabled, isApiConfigured, shouldUseApi]);

  const loadContent = React.useCallback(
    async (params?: any) => {
      if (!shouldUseApi) {
        console.log(
          `📋 Using mock data for ${contentType} (API not available or not enabled)`
        );
        return generateMockContent(contentType);
      }

      console.log(`🌐 Loading real API data for ${contentType}`);
      try {
        switch (contentType) {
          case 'blog':
            await blogPostsStore.fetchBlogPosts({
              status: 'Published',
              page: 1,
              pageSize: 12,
              includeMedia: true,
              ...params,
            });
            return blogPostsStore
              .getPublishedBlogPosts()
              .map(convertBlogPostToContentItem);

          case 'books':
            await booksStore.fetchBooks({
              status: 'Published',
              page: 1,
              pageSize: 12,
              includeMedia: true,
              ...params,
            });
            return booksStore.getPublishedBooks().map(convertBookToContentItem);

          case 'portfolio':
            await portfolioStore.fetchPortfolioPieces({
              status: 'Published',
              page: 1,
              pageSize: 12,
              includeMedia: true,
              ...params,
            });
            return portfolioStore
              .getPublishedPortfolioPieces()
              .map(convertPortfolioToContentItem);

          default:
            return generateMockContent(contentType);
        }
      } catch (error) {
        console.warn(
          `Failed to load ${contentType} from API, falling back to mock data:`,
          error
        );
        return generateMockContent(contentType);
      }
    },
    [contentType, shouldUseApi, blogPostsStore, booksStore, portfolioStore]
  );

  const loadSingleContent = React.useCallback(
    async (id: string) => {
      if (!shouldUseApi) {
        const mockData = generateMockContent(contentType);
        return mockData.find((item) => item.id === id) || null;
      }

      try {
        switch (contentType) {
          case 'blog':
            await blogPostsStore.fetchBlogPost(id, true);
            const blogPost = blogPostsStore.getBlogPost(id);
            return blogPost ? convertBlogPostToContentItem(blogPost) : null;

          case 'books':
            await booksStore.fetchBook(id, true);
            const book = booksStore.getBook(id);
            return book ? convertBookToContentItem(book) : null;

          case 'portfolio':
            await portfolioStore.fetchPortfolioPiece(id, true);
            const portfolioPiece = portfolioStore.getPortfolioPiece(id);
            return portfolioPiece
              ? convertPortfolioToContentItem(portfolioPiece)
              : null;

          default:
            const mockData = generateMockContent(contentType);
            return mockData.find((item) => item.id === id) || null;
        }
      } catch (error) {
        console.warn(
          `Failed to load ${contentType} item ${id} from API, falling back to mock data:`,
          error
        );
        const mockData = generateMockContent(contentType);
        return mockData.find((item) => item.id === id) || null;
      }
    },
    [contentType, shouldUseApi, blogPostsStore, booksStore, portfolioStore]
  );

  const getLoadingState = React.useCallback(() => {
    if (!shouldUseApi) return false;

    switch (contentType) {
      case 'blog':
        return blogPostsStore.isLoadingList;
      case 'books':
        return booksStore.isLoadingList;
      case 'portfolio':
        return portfolioStore.isLoadingList;
      default:
        return false;
    }
  }, [contentType, shouldUseApi, blogPostsStore, booksStore, portfolioStore]);

  const getErrorState = React.useCallback(() => {
    if (!shouldUseApi) return null;

    switch (contentType) {
      case 'blog':
        return blogPostsStore.error;
      case 'books':
        return booksStore.error;
      case 'portfolio':
        return portfolioStore.error;
      default:
        return null;
    }
  }, [contentType, shouldUseApi, blogPostsStore, booksStore, portfolioStore]);

  return {
    loadContent,
    loadSingleContent,
    isLoading: getLoadingState(),
    error: getErrorState(),
    isUsingApi: shouldUseApi,
  };
};

// Placeholder converters for when we enable other APIs
const convertPortfolioToContentItem = (portfolio: any): ContentItem => {
  return {
    id: portfolio.slug,
    title: portfolio.title,
    description: portfolio.description,
    imageUrl: portfolio.featuredImageUrl || undefined,
    imageAlt: `${portfolio.title} image`,
    date: new Date(portfolio.publishDate),
    author: portfolio.authorSlug,
    category: portfolio.category,
    content: portfolio.content,
  };
};
