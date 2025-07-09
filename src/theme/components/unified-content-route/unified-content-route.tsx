import React from 'react';
import { useParams } from 'react-router-dom';
import { ContentView } from '../content-view/content-view';
import { useContentFilterStore } from '../../../store/store-specs/contentFilterStore';

export const UnifiedContentRoute: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { selectedPost } = useContentFilterStore();

  // If we have a selected post from the store, show it
  if (selectedPost && id) {
    return <ContentView post={selectedPost} />;
  }

  // Fallback loading state
  return <div>Loading...</div>;
};

export default UnifiedContentRoute;
