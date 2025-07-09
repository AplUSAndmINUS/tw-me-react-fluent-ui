import React from 'react';
import { useNavigate } from 'react-router-dom';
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
  posts?: BlogPost[];
  className?: string;
}

// Mock data generator
const generateMockPosts = (count: number): BlogPost[] => {
  return Array.from({ length: count }, (_, index) => ({
    id: `blog-post-${index + 1}`,
    title: `Blog Post ${index + 1}`,
    date: faker.date.past(),
    description: `This is the description for blog post ${index + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
    imageUrl: faker.image.urlPicsumPhotos({ width: 600, height: 400 }),
    imageAlt: `Blog Post ${index + 1} Image`,
  }));
};

export const ContentDisplay: React.FC<ContentDisplayProps> = ({
  posts,
  className = '',
}) => {
  const navigate = useNavigate();
  const { viewType, viewState, selectedPost, isCalendarOpen, selectPost } =
    useContentFilterStore();
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const isMobileLandscape = useDeviceOrientation() === 'mobile-landscape';
  const isTabletPortrait = useDeviceOrientation() === 'tablet-portrait';
  const isLargeScreen = useIsLargeDesktop();
  const isSquare = useDeviceOrientation() === 'square';

  // Use mock data if no posts provided
  const displayPosts = posts || generateMockPosts(12);

  // If a post is selected, show the content view
  if (viewState === 'detail' && selectedPost) {
    return <ContentView post={selectedPost} />;
  }

  // If calendar is open, show calendar instead of content
  if (isCalendarOpen) {
    return <Calendar className={className} />;
  }

  // Grid columns configuration
  const getGridColumns = () => {
    if (viewType === 'large-tile') {
      // Large tiles always use single column layout
      return isMobile ? 1 : 2;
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
      onClick: () => selectPost(post, navigate),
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
      gap={viewType === 'small-tile' ? '1rem 2rem' : '1rem'}
      className={className}
      style={getContainerStyle()}
    >
      {displayPosts.map(renderCard)}
    </LayoutGrid>
  );
};

export default ContentDisplay;
