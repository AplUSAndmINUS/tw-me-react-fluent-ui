import React from 'react';
import { useParams, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import ProgressBar from '../../theme/components/progress-bar/progress-bar';
import PageWrapper from '../page-wrapper/page-wrapper';
import { FilterToolbar } from '../../theme/components/filter-toolbar/filter-toolbar';
import { LayoutGrid } from '../../theme/layouts/LayoutGrid';
import { UnifiedCard } from '../../theme/components/card/unified-card/unified-card';
import { Calendar } from '../../theme/components/dates/calendar/calendar';
import { ContentView } from '../../theme/components/content-view/content-view';
import { useContentFilterStore } from '../../store/store-specs/contentFilterStore';
import { ContentSquare } from '../../theme/components/content-square/content-square';
import { ROUTES } from '../../routing/constants';
import Services from '../services/services';
import ContactMe from '../contact-me/contact-me';
import {
  useDeviceOrientation,
  useIsLargeDesktop,
  useIsMobile,
  useIsTablet,
} from '../../theme/hooks/useMediaQuery';

// Generic content item interface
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
  [key: string]: any;
}

interface UnifiedContentPageProps {
  contentType:
    | 'blog'
    | 'music'
    | 'videos'
    | 'books'
    | 'github'
    | 'livestreams'
    | 'portfolio'
    | 'my-content'
    | 'services'
    | 'about'
    | 'personal-training'
    | 'education-training'
    | 'consulting'
    | 'development'
    | 'design'
    | 'contact-me';
}

// Consolidated mock data generator
const generateMockContent = (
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

      case 'my-content':
        // Generate content squares for my-content (like portfolio main page)
        return {
          ...baseContent,
          title: `Content Item ${index + 1}`,
          description: `Interactive content showcasing various projects and work.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 600, height: 400 }),
          imageAlt: `Content Item ${index + 1} Image`,
          category: faker.helpers.arrayElement([
            'Portfolio',
            'Blog',
            'Videos',
            'GitHub',
          ]),
        };

      case 'services':
        return {
          ...baseContent,
          title: `Service ${index + 1}`,
          description: `Professional service offering with expertise and quality.`,
          imageUrl: faker.image.urlPicsumPhotos({ width: 600, height: 400 }),
          imageAlt: `Service ${index + 1} Image`,
          category: faker.helpers.arrayElement([
            'Consulting',
            'Development',
            'Design',
            'Training',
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

const Loading = ({ children }: { children: React.ReactNode }) => (
  <React.Suspense
    fallback={<ProgressBar label='Loading...' description='Loading...' />}
  >
    {children}
  </React.Suspense>
);

const ContentManager: React.FC<{ contentType: string }> = ({ contentType }) => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const {
    viewType,
    viewState,
    isCalendarOpen,
    goBackToList,
    selectedPost,
    selectPost,
  } = useContentFilterStore();
  const [post, setPost] = React.useState<ContentItem | null>(null);

  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const isMobileLandscape = useDeviceOrientation() === 'mobile-landscape';
  const isTabletPortrait = useDeviceOrientation() === 'tablet-portrait';
  const isLargeScreen = useIsLargeDesktop();
  const isSquare = useDeviceOrientation() === 'square';

  // Generate mock data (always call hooks in same order)
  const displayPosts = React.useMemo(
    () => generateMockContent(contentType),
    [contentType]
  );

  // Handle detail view logic (must be called before any conditional returns)
  React.useEffect(() => {
    if (id) {
      const foundPost = displayPosts.find((p) => p.id === id);
      if (foundPost) {
        setPost(foundPost);
        selectPost(foundPost);
      } else {
        navigate(`/${contentType}`);
      }
    } else if (viewState === 'detail') {
      goBackToList();
      setPost(null);
    }
  }, [
    id,
    location.pathname,
    selectPost,
    navigate,
    contentType,
    displayPosts,
    viewState,
    goBackToList,
  ]);

  // Special handling for my-content: render ContentSquares instead of cards
  if (contentType === 'my-content') {
    return (
      <LayoutGrid
        columns={isMobile || isTablet ? 2 : 3}
        maxWidth='900px'
        margin='0 auto'
        gap='1.5rem'
      >
        {ROUTES.map((route) => {
          if (route.isContentScreen) {
            return (
              <ContentSquare
                key={route.path}
                name={route.name}
                date={new Date().toString()}
                onClick={() => navigate(`/${route.path}`)}
              />
            );
          }
          return null;
        })}
      </LayoutGrid>
    );
  }

  // Special handling for services/about content types: render Services component
  if (
    contentType === 'about' ||
    contentType === 'services' ||
    contentType === 'personal-training' ||
    contentType === 'education-training' ||
    contentType === 'consulting' ||
    contentType === 'development' ||
    contentType === 'design'
  ) {
    return <Services currentView={contentType} />;
  }

  // Special handling for contact-me: render ContactMe component
  if (contentType === 'contact-me') {
    return <ContactMe />;
  }

  // If we have an ID, show the detail view
  if (id) {
    const displayPost = post || selectedPost;
    if (!displayPost) {
      return <div>Loading...</div>;
    }
    return <ContentView post={displayPost} />;
  }

  // If calendar is open, show calendar
  if (isCalendarOpen) {
    return <Calendar />;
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
      imageUrl: post.imageUrl || post.media,
      imageAlt: post.imageAlt,
      date: post.date,
      onClick: () => {
        const currentPath = window.location.pathname;
        const pathParts = currentPath.split('/').filter((part) => part);
        const basePath =
          pathParts.length > 0 ? `/${pathParts[0]}` : `/${contentType}`;
        navigate(`${basePath}/${post.id}`);
      },
    };

    // Map view types to unified card view types
    const getCardViewType = () => {
      switch (viewType) {
        case 'grid':
          return 'grid' as const;
        case 'small-tile':
          return 'small' as const;
        case 'large-tile':
          return 'large' as const;
        default:
          return 'grid' as const;
      }
    };

    return (
      <UnifiedCard
        key={post.id}
        {...commonProps}
        viewType={getCardViewType()}
      />
    );
  };

  // Show list view
  return (
    <>
      <FilterToolbar />
      <LayoutGrid columns={columns} gap='1rem' style={{ marginBottom: '20px' }}>
        {displayPosts.map(renderCard)}
      </LayoutGrid>
      <Outlet />
    </>
  );
};

export const UnifiedContentPage: React.FC<UnifiedContentPageProps> = ({
  contentType,
}) => {
  const { id } = useParams<{ id: string }>();
  const isMobile = useIsMobile();

  // For services content types, let PageWrapper handle the title logic
  // For other content types, only hide the image title when in detail view (when there's an ID)
  const shouldShowImageTitle = React.useMemo(() => {
    // If it's a services-related content type or contact-me, don't override PageWrapper's logic
    if (isMobile) {
      if (
        contentType === 'personal-training' ||
        contentType === 'education-training' ||
        contentType === 'consulting' ||
        contentType === 'development' ||
        contentType === 'design' ||
        contentType === 'contact-me'
      ) {
        return undefined; // Let PageWrapper decide
      }
    }

    // For other content types, hide title only when there's an ID (detail view)
    return !id;
  }, [contentType, isMobile, id]);

  return (
    <Loading>
      <PageWrapper showImageTitle={shouldShowImageTitle}>
        <ContentManager contentType={contentType} />
      </PageWrapper>
    </Loading>
  );
};

export default UnifiedContentPage;
