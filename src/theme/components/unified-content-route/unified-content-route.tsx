import React, { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import { ContentView } from '../content-view/content-view';
import { useContentFilterStore } from '../../../store/store-specs/contentFilterStore';

// Mock data generator (same as in UnifiedContentManager)
const generateMockContent = (contentType: string, count: number = 12) => {
  return Array.from({ length: count }, (_, index) => {
    const id = `${contentType}-${index + 1}`;

    switch (contentType) {
      case 'portfolio':
        return {
          id,
          title: `Portfolio Project ${index + 1}`,
          description: `This is a ${contentType} project showcasing my skills in development and design.`,
          date: faker.date.past(),
          imageUrl: faker.image.urlPicsumPhotos({ width: 600, height: 400 }),
          imageAlt: `Portfolio Project ${index + 1} Image`,
          category: 'Web Development',
          author: 'Terence Waters',
        };

      case 'books':
        return {
          id,
          title: `Book Title ${index + 1}`,
          description: `An engaging book about various topics and insights.`,
          date: faker.date.past(),
          imageUrl: faker.image.urlPicsumPhotos({ width: 400, height: 600 }),
          imageAlt: `Book ${index + 1} Cover`,
          category: 'Non-Fiction',
          author: 'Terence Waters',
        };

      case 'videos':
        return {
          id,
          title: `Video Content ${index + 1}`,
          description: `An informative video covering interesting topics.`,
          date: faker.date.past(),
          imageUrl: faker.image.urlPicsumPhotos({ width: 800, height: 450 }),
          imageAlt: `Video ${index + 1} Thumbnail`,
          category: 'Tutorial',
          author: 'Terence Waters',
        };

      case 'livestreams':
        return {
          id,
          title: `Livestream ${index + 1}`,
          description: `A live streaming session covering various topics and interactions.`,
          date: faker.date.past(),
          imageUrl: faker.image.urlPicsumPhotos({ width: 800, height: 450 }),
          imageAlt: `Livestream ${index + 1} Thumbnail`,
          category: 'Live Coding',
          author: 'Terence Waters',
        };

      case 'music':
        return {
          id,
          title: `Music Track ${index + 1}`,
          description: `A musical composition with unique style and creativity.`,
          date: faker.date.past(),
          imageUrl: faker.image.urlPicsumPhotos({ width: 500, height: 500 }),
          imageAlt: `Music Track ${index + 1} Cover`,
          category: 'Electronic',
          author: 'Terence Waters',
        };

      case 'github':
        return {
          id,
          title: `GitHub Project ${index + 1}`,
          description: `An open source project showcasing development skills and contributions.`,
          date: faker.date.past(),
          imageUrl: faker.image.urlPicsumPhotos({ width: 600, height: 400 }),
          imageAlt: `GitHub Project ${index + 1} Image`,
          category: 'Web Development',
          author: 'Terence Waters',
        };

      default: // 'blog' and others
        return {
          id,
          title: `${contentType.charAt(0).toUpperCase() + contentType.slice(1)} Post ${index + 1}`,
          description: `This is a ${contentType} post with interesting content and insights.`,
          date: faker.date.past(),
          imageUrl: faker.image.urlPicsumPhotos({ width: 600, height: 400 }),
          imageAlt: `${contentType} Post ${index + 1} Image`,
          category: 'Technology',
          author: 'Terence Waters',
        };
    }
  });
};

export const UnifiedContentRoute: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedPost, selectPost } = useContentFilterStore();
  const [post, setPost] = useState<any>(null);

  useEffect(() => {
    if (id) {
      // Get content type from URL path
      const pathParts = location.pathname.split('/').filter((part) => part);
      const contentType = pathParts[0] || 'blog';

      // Generate mock data for this content type
      const mockPosts = generateMockContent(contentType);

      // Find the post by ID
      const foundPost = mockPosts.find((p) => p.id === id);

      if (foundPost) {
        setPost(foundPost);
        // Update store state
        selectPost(foundPost);
      } else {
        // Post not found, redirect back to main content list
        navigate(`/${contentType}`);
      }
    }
  }, [id, location.pathname, selectPost, navigate]);

  // Use post from state or selectedPost from store
  const displayPost = post || selectedPost;

  if (!displayPost || !id) {
    return <div>Loading...</div>;
  }

  return <ContentView post={displayPost} />;
};

export default UnifiedContentRoute;
