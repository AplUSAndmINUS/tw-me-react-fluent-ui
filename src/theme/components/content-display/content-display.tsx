import React from 'react';
import { faker } from '@faker-js/faker';

import { LayoutGrid } from '../../layouts/LayoutGrid';
import { GridCard } from '../card/grid-card/grid-card';
import { LargeCard } from '../card/large-card/large-card';
import { SmallCard } from '../card/small-card/small-card';
import { Calendar } from '../dates/calendar/calendar';
import { ContentView } from '../content-view/content-view';
import { useContentFilterStore } from '../../../store/store-specs/contentFilterStore';
import {
  useDeviceOrientation,
  useIsLargeDesktop,
  useIsMobile,
  useIsTablet,
} from '../../hooks/useMediaQuery';

export interface BlogPost {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  imageAlt?: string;
  date?: Date;
}

export interface ContentDisplayProps {
  post?: BlogPost; // Optional post for ContentView
  posts?: BlogPost[];
  onPostClick?: (post: BlogPost) => void;
  className?: string;
}

// Mock data generator
const generateMockPosts = (count: number): BlogPost[] => {
  return Array.from({ length: count }, (_, index) => ({
    id: `blog-post-${index + 1}`,
    title: 'Blog Posts',
    date: faker.date.past(),
    description: 'A collection of recent blog posts.',
    imageUrl: faker.image.avatar(),
    imageAlt: 'Blog Post Image',
  }));
};

// Mock blog post for ContentView
const mockPost: BlogPost = {
  id: 'blog-post-1',
  title: 'Blog Post Title',
  date: faker.date.past(),
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ' +
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ' +
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ',
  // Optional fields',
  imageUrl: faker.image.avatar(),
  imageAlt: 'Sample Blog Post Image',
};

export const ContentDisplay: React.FC<ContentDisplayProps> = ({
  posts,
  post = mockPost, // Use mock post if not provided
  onPostClick = (post) => console.log('Blog Post Clicked:', post.id),
  className = '',
}) => {
  const { viewType, isCalendarOpen } = useContentFilterStore();
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const isMobileLandscape = useDeviceOrientation() === 'mobile-landscape';
  const isTabletPortrait = useDeviceOrientation() === 'tablet-portrait';
  const isLargeScreen = useIsLargeDesktop();
  const isSquare = useDeviceOrientation() === 'square';

  // Use mock data if no posts provided
  const displayPosts = posts || generateMockPosts(12);

  if (post && post.id) {
    return <ContentView post={post} />
  }

  // If calendar is open, show calendar instead of content
  if (isCalendarOpen) {
    return <Calendar className={className} />;
  }

  // Grid columns configuration
  const getGridColumns = () => {
    if (viewType === 'large-tile') {
      // Large tiles always use single column layout
      return isMobile ? 1 : !isLargeScreen ? 2 : 3;
    } else if (viewType === 'grid') {
      // columnsGrid logic
      return isMobile ? 1 : isTablet ? 2 : !isLargeScreen ? 3 : 4;
    } else {
      // columns logic for small-tile
      return isMobile || isTabletPortrait
        ? 1
        : isTablet || isSquare || isMobileLandscape
          ? 2
          : 3;
    }
  };

  const columns = getGridColumns();

  const renderCard = (post: BlogPost) => {
    const commonProps = {
      id: post.id,
      title: post.title,
      description: post.description,
      imageUrl: post.imageUrl,
      imageAlt: post.imageAlt,
      date: post.date,
      onClick: () => onPostClick(post),
    };

    switch (viewType) {
      case 'grid':
        return <GridCard key={post.id} {...commonProps} />;
      case 'small-tile':
        return <SmallCard key={post.id} {...commonProps} />;
      case 'large-tile':
        return <LargeCard key={post.id} {...commonProps} />;
      default:
        return <GridCard key={post.id} {...commonProps} />;
    }
  };

  const getContainerStyle = () => {
    return { marginBottom: '20px' };
  };

  return (
    <LayoutGrid
      columns={columns}
      gap='1rem'
      className={className}
      style={getContainerStyle()}
    >
      {displayPosts.map(renderCard)}
    </LayoutGrid>
  );
};

export default ContentDisplay;
