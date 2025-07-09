import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ContentView } from '../content-view/content-view';
import { useContentFilterStore } from '../../../store/store-specs/contentFilterStore';

// Mock data for demonstration - replace with actual data fetching
const mockPosts = [
  {
    id: 'blog-post-1',
    title: 'Blog Post 1',
    description: 'This is a sample blog post description.',
    date: new Date('2024-01-15'),
    author: 'Terence Waters',
    imageUrl: '/placeholder-image.jpg',
  },
  {
    id: 'book-1',
    title: 'My First Book',
    description: 'This is a sample book description.',
    date: new Date('2023-12-01'),
    author: 'Terence Waters',
    imageUrl: '/placeholder-image.jpg',
  },
  // Add more mock data as needed
];

export const ContentRouteWrapper: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { selectPost, selectedPost, goBackToList } = useContentFilterStore();

  useEffect(() => {
    if (id) {
      // Find the post by ID - replace this with actual data fetching
      const post = mockPosts.find((p) => p.id === id);
      if (post) {
        selectPost(post);
      } else {
        // Post not found, redirect back
        navigate(-1);
      }
    }
  }, [id, selectPost, navigate]);

  // Override goBackToList to navigate back in browser history
  const handleGoBack = React.useCallback(() => {
    goBackToList();
    navigate(-1);
  }, [goBackToList, navigate]);

  // Temporarily override the store's goBackToList method
  React.useEffect(() => {
    const originalGoBack = useContentFilterStore.getState().goBackToList;
    useContentFilterStore.setState({
      goBackToList: handleGoBack,
    });

    return () => {
      useContentFilterStore.setState({
        goBackToList: originalGoBack,
      });
    };
  }, [handleGoBack]);

  if (!selectedPost) {
    return <div>Loading...</div>;
  }

  return <ContentView post={selectedPost} />;
};

export default ContentRouteWrapper;
