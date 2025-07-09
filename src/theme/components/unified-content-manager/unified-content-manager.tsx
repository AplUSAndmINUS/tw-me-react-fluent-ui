import React, { useEffect } from 'react';
import { useParams, useNavigate, Outlet } from 'react-router-dom';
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

// Generic content item interface - flexible for any content type
export interface ContentItem {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  imageAlt?: string;
  date?: Date;
  author?: string;
  category?: string;
  content?: string;
  media?: string;
  [key: string]: any; // Allow additional properties for different content types
}

export interface UnifiedContentManagerProps {
  contentType: string; // 'blog', 'portfolio', 'books', 'videos', etc.
  posts?: ContentItem[];
  className?: string;
  showToolbar?: boolean;
  customDataFetcher?: (contentType: string) => Promise<ContentItem[]>;
  customPostFinder?: (
    posts: ContentItem[],
    id: string
  ) => ContentItem | undefined;
}

// Mock data generators for different content types
const generateMockContent = (
  contentType: string,
  count: number = 12
): ContentItem[] => {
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
          category: faker.helpers.arrayElement([
            'Web Development',
            'Mobile App',
            'Design',
            'Full-Stack',
          ]),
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
          category: faker.helpers.arrayElement([
            'Fiction',
            'Non-Fiction',
            'Technical',
            'Biography',
          ]),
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
          category: faker.helpers.arrayElement([
            'Tutorial',
            'Vlog',
            'Review',
            'Documentary',
          ]),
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
          category: faker.helpers.arrayElement([
            'Electronic',
            'Acoustic',
            'Jazz',
            'Classical',
          ]),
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
          category: faker.helpers.arrayElement([
            'Technology',
            'Personal',
            'Tutorial',
            'News',
          ]),
          author: 'Terence Waters',
        };
    }
  });
};

export const UnifiedContentManager: React.FC<UnifiedContentManagerProps> = ({
  contentType,
  posts,
  className = '',
  showToolbar = false,
  customDataFetcher,
  customPostFinder,
}) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    viewType,
    viewState,
    selectedPost,
    isCalendarOpen,
    selectPost,
    goBackToList,
  } = useContentFilterStore();

  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const isMobileLandscape = useDeviceOrientation() === 'mobile-landscape';
  const isTabletPortrait = useDeviceOrientation() === 'tablet-portrait';
  const isLargeScreen = useIsLargeDesktop();
  const isSquare = useDeviceOrientation() === 'square';

  // Use provided posts, fetch custom data, or generate mock data
  const displayPosts = React.useMemo(() => {
    if (posts) return posts;
    // In the future, if customDataFetcher is provided, use it
    // For now, use mock data
    return generateMockContent(contentType);
  }, [posts, contentType]);

  // Handle URL-based post selection
  useEffect(() => {
    if (id) {
      // Find the post by ID
      const findPost =
        customPostFinder ||
        ((posts: ContentItem[], id: string) => posts.find((p) => p.id === id));

      const post = findPost(displayPosts, id);
      if (post) {
        selectPost(post, navigate);
      } else {
        // Post not found, redirect back to main content list
        const basePath = window.location.pathname
          .split('/')
          .slice(0, -1)
          .join('/');
        navigate(basePath || `/${contentType}`);
      }
    } else {
      // No ID in URL, ensure we're in list view
      if (viewState === 'detail') {
        goBackToList(navigate);
      }
    }
  }, [
    id,
    displayPosts,
    selectPost,
    navigate,
    contentType,
    customPostFinder,
    viewState,
    goBackToList,
  ]);

  // If a post is selected via URL or click, show the content view
  if (viewState === 'detail' && selectedPost && id) {
    return <ContentView post={selectedPost} />;
  }

  // If calendar is open, show calendar instead of content
  if (isCalendarOpen) {
    return <Calendar className={className} />;
  }

  // Grid columns configuration
  const getGridColumns = () => {
    if (viewType === 'large-tile') {
      return isMobile ? 1 : 2;
    } else if (viewType === 'grid') {
      return isMobile ? 1 : isTablet ? 2 : !isLargeScreen ? 3 : 4;
    } else {
      return isMobile || isTabletPortrait
        ? 1
        : isTablet || isSquare || isMobileLandscape
          ? 2
          : 3;
    }
  };

  const columns = getGridColumns();

  const renderCard = (post: ContentItem) => {
    const commonProps = {
      id: post.id,
      title: post.title,
      description: post.description,
      imageUrl: post.imageUrl || post.media, // Support both imageUrl and media properties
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
    <>
      <LayoutGrid
        columns={columns}
        gap={viewType === 'small-tile' ? '1rem 2rem' : '1rem'}
        className={className}
        style={getContainerStyle()}
      >
        {displayPosts.map(renderCard)}
      </LayoutGrid>

      {/* Render nested route content (for detail views) */}
      <Outlet />
    </>
  );
};

export default UnifiedContentManager;
