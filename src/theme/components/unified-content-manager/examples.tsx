// Example of how to use UnifiedContentManager with custom data

import React from 'react';
import {
  UnifiedContentManager,
  ContentItem,
} from '../unified-content-manager/unified-content-manager';
import { BLOG_POSTS } from '../../../services/constants/data-blog';

// Transform your existing data to match the ContentItem interface
const transformBlogPosts = (): ContentItem[] => {
  return BLOG_POSTS.map((post) => ({
    id: post.id,
    title: post.title,
    description: post.description,
    imageUrl: post.media,
    imageAlt: post.mediaDescription,
    date: post.datePublished,
    author: post.author,
    category: post.category,
    content: post.content,
    // Include any additional properties specific to your blog posts
    metadata: post.metadata,
    comments: post.comments,
  }));
};

// Example custom data fetcher (for future API integration)
const fetchBlogData = async (): Promise<ContentItem[]> => {
  // This would be your actual API call
  // const response = await fetch('/api/blog-posts');
  // return response.json();

  // For now, return transformed mock data
  return transformBlogPosts();
};

// Example custom post finder
const findBlogPost = (
  posts: ContentItem[],
  id: string
): ContentItem | undefined => {
  return posts.find((post) => post.id === id);
};

// Example usage component
export const BlogWithCustomData: React.FC = () => {
  return (
    <UnifiedContentManager
      contentType='blog'
      posts={transformBlogPosts()} // Use real data
      customDataFetcher={fetchBlogData}
      customPostFinder={findBlogPost}
      showToolbar={true}
    />
  );
};

export default BlogWithCustomData;
