import React from 'react';
import { Text, mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../hooks/useAppTheme';
import { ViewportGrid } from '../../layouts/ViewportGrid';
import { ImageCard } from '../card/card-image/card-image';
import { StaggeredContainer } from './staggered-container';
import { GridCard } from '../card';

// Sample blog data
const blogPosts = [
  {
    id: 'post-1',
    title: 'getting started with react',
    description: 'a comprehensive guide to building modern react applications',
    date: new Date('2024-07-15'),
    imageUrl: 'https://via.placeholder.com/400x250?text=React+Guide',
  },
  {
    id: 'post-2',
    title: 'mastering typescript',
    description: 'advanced typescript patterns for scalable applications',
    date: new Date('2024-07-10'),
    imageUrl: 'https://via.placeholder.com/400x250?text=TypeScript',
  },
  {
    id: 'post-3',
    title: 'design systems with fluent ui',
    description: 'building consistent user interfaces with microsoft fluent ui',
    date: new Date('2024-07-05'),
    imageUrl: 'https://via.placeholder.com/400x250?text=Fluent+UI',
  },
  {
    id: 'post-4',
    title: 'performance optimization',
    description: 'techniques for building fast and efficient web applications',
    date: new Date('2024-06-30'),
    imageUrl: 'https://via.placeholder.com/400x250?text=Performance',
  },
];

export const BlogPageExample: React.FC = () => {
  const { theme } = useAppTheme();

  const contentClass = mergeStyles({
    padding: theme.spacing.l2,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.l2,
  });

  const titleClass = mergeStyles({
    fontSize: theme.fonts.xLarge.fontSize,
    fontWeight: theme.fonts.xLarge.fontWeight,
    color: theme.palette.neutralPrimary,
    textTransform: 'lowercase',
    marginBottom: theme.spacing.m,
  });

  const layoutClass = mergeStyles({
    display: 'grid',
    gridTemplateColumns: '1fr 2fr',
    gap: theme.spacing.l2,
    alignItems: 'start',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  });

  const gridClass = mergeStyles({
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: theme.spacing.l1,
  });

  const handlePostClick = (id: string) => {
    console.log('Blog post clicked:', id);
    // Navigate to blog post detail
  };

  return (
    <ViewportGrid
      leftChildren={
        <div className={contentClass}>
          <Text className={titleClass}>my blog</Text>

          {/* Hero Section: Featured post image + recent posts */}
          <div className={layoutClass}>
            {/* Featured Image - appears first */}
            <StaggeredContainer initialDelay={0} stagger={0}>
              <ImageCard
                orientation='portrait'
                imageText='featured'
                altText='Featured blog post'
                image='https://via.placeholder.com/400x600?text=Featured+Post'
              />
            </StaggeredContainer>

            {/* Recent Posts - cascade in after image */}
            <div>
              <Text
                variant='large'
                style={{
                  marginBottom: theme.spacing.m,
                  textTransform: 'lowercase',
                  color: theme.palette.neutralPrimary,
                }}
              >
                recent posts
              </Text>

              <StaggeredContainer initialDelay={0.2} stagger={0.1}>
                {blogPosts.slice(0, 3).map((post) => (
                  <div key={post.id} style={{ marginBottom: theme.spacing.m }}>
                    <GridCard
                      {...post}
                      onClick={() => handlePostClick(post.id)}
                    />
                  </div>
                ))}
              </StaggeredContainer>
            </div>
          </div>

          {/* All Posts Grid - staggered animation */}
          <div>
            <Text
              className={titleClass}
              style={{ marginTop: theme.spacing.xl }}
            >
              all posts
            </Text>

            <div className={gridClass}>
              <StaggeredContainer initialDelay={0.5} stagger={0.08}>
                {blogPosts.map((post) => (
                  <GridCard
                    key={post.id}
                    {...post}
                    onClick={() => handlePostClick(post.id)}
                  />
                ))}
              </StaggeredContainer>
            </div>
          </div>
        </div>
      }
      rightChildren={
        <div style={{ padding: theme.spacing.l2 }}>
          <Text variant='large' style={{ textTransform: 'lowercase' }}>
            sidebar content
          </Text>
          <Text>
            This could be your bio, recent activity, categories, tags, etc.
          </Text>
        </div>
      }
    />
  );
};

export default BlogPageExample;
