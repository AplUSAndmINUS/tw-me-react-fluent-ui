import React from 'react';
import { useParams, useNavigate, Outlet } from 'react-router-dom';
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
import {
  generateMockContent,
} from '../../utils/contentDataManager';
import { useBlogPostsStore } from '../../store/store-specs/blogPostsStore';

// Generic content item interface (keep existing)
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

const Loading = ({ children }: { children: React.ReactNode }) => (
  <React.Suspense
    fallback={<ProgressBar label='Loading...' description='Loading...' />}
  >
    {children}
  </React.Suspense>
);

const ContentManager: React.FC<{ contentType: string }> = ({ contentType }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    viewType,
    viewState,
    isCalendarOpen,
    goBackToList,
    selectedPost,
    selectPost,
  } = useContentFilterStore();

  const [displayPosts, setDisplayPosts] = React.useState<ContentItem[]>([]);
  const [post, setPost] = React.useState<ContentItem | null>(null);
  const [dataLoaded, setDataLoaded] = React.useState(false);
  const loadingRef = React.useRef(false); // Track if we're already loading

  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const isMobileLandscape = useDeviceOrientation() === 'mobile-landscape';
  const isTabletPortrait = useDeviceOrientation() === 'tablet-portrait';
  const isLargeScreen = useIsLargeDesktop();
  const isSquare = useDeviceOrientation() === 'square';

  // Use direct store access instead of the problematic useContentData hook to prevent infinite loops
  const blogPostsStore = useBlogPostsStore();
  const [hasInitialized, setHasInitialized] = React.useState(false);

  // Add a static flag to prevent multiple simultaneous API calls
  const isLoadingGlobalRef = React.useRef(false);

  // Load content data
  React.useEffect(() => {
    // Multiple protection layers to prevent infinite loops
    if (hasInitialized || loadingRef.current || isLoadingGlobalRef.current)
      return;

    const loadData = async () => {
      // Set all loading flags
      loadingRef.current = true;
      isLoadingGlobalRef.current = true;
      setDataLoaded(false);
      console.log(`🔄 Loading ${contentType} content...`);

      try {
        if (contentType === 'blog') {
          console.log(`🌐 Loading real API data for ${contentType}`);
          const blogParams = {
            status: 'Published' as const,
            page: 1,
            pageSize: 12,
            includeMedia: true,
          };
          console.log('🔄 Fetching blog posts with params:', blogParams);
          await blogPostsStore.fetchBlogPosts(blogParams);
          const blogPosts = blogPostsStore.getPublishedBlogPosts();
          console.log('✅ Blog posts fetched:', blogPosts.length, 'posts');

          // Convert to ContentItem format
          const contentItems = blogPosts.map((post) => ({
            id: post.slug,
            title: post.title,
            description: post.description,
            imageUrl: undefined, // Will add media support later
            imageAlt: `${post.title} featured image`,
            date: new Date(post.publishDate),
            author: post.authorSlug,
            category: post.category,
            content: post.content,
          }));

          setDisplayPosts(contentItems);
          setDataLoaded(true);
          setHasInitialized(true);
        } else {
          // For other content types, use mock data for now
          const mockContent = generateMockContent(contentType);
          console.log(
            `📋 Using ${mockContent.length} mock ${contentType} items`
          );
          setDisplayPosts(mockContent);
          setDataLoaded(true);
          setHasInitialized(true);
        }
      } catch (err) {
        console.error('❌ Error loading content:', err);
        // Fallback to mock data
        const mockContent = generateMockContent(contentType);
        console.log(`📋 Using ${mockContent.length} mock ${contentType} items`);
        setDisplayPosts(mockContent);
        setDataLoaded(true);
        setHasInitialized(true);
      } finally {
        // Clear all loading flags
        loadingRef.current = false;
        isLoadingGlobalRef.current = false;
      }
    };

    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentType]); // ONLY depend on contentType to prevent infinite loops

  // Reset state when content type changes
  React.useEffect(() => {
    setDataLoaded(false);
    setDisplayPosts([]);
    setPost(null);
    setHasInitialized(false); // Reset initialization state
    loadingRef.current = false;
    isLoadingGlobalRef.current = false; // Reset global loading flag
  }, [contentType]);

  // Handle detail view logic
  React.useEffect(() => {
    if (id && displayPosts.length > 0) {
      // Simplified: just find the post in existing data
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
    displayPosts,
    selectPost,
    navigate,
    contentType,
    viewState,
    goBackToList,
  ]);

  // Show loading state (simplified)
  if (!dataLoaded && !hasInitialized) {
    return <ProgressBar label='Loading content...' description='Loading...' />;
  }

  // For now, removing error state handling until we implement proper error management
  // We'll just continue with any data we have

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
      return <ProgressBar label='Loading post...' description='Loading...' />;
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
