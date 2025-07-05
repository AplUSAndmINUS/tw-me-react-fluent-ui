import React from 'react';
import { Text, mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../hooks/useAppTheme';
import { BaseCard } from '../card/base-card/base-card';
import { ImageCard } from '../card/card-image/card-image';
import { GridCard } from '../card';
import { StaggeredContainer, StaggeredGrid } from './staggered-container';
import { ContentContainer } from '../../layouts/ContentContainer';

export const StaggeredDemo: React.FC = () => {
  const { theme } = useAppTheme();

  const containerClass = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.l2,
    padding: theme.spacing.l2,
  });

  const sectionClass = mergeStyles({
    marginBottom: theme.spacing.xl,
  });

  const titleClass = mergeStyles({
    fontSize: theme.fonts.large.fontSize,
    fontWeight: theme.fonts.large.fontWeight,
    color: theme.palette.neutralPrimary,
    marginBottom: theme.spacing.m,
    textTransform: 'lowercase',
  });

  const cardContentClass = mergeStyles({
    padding: theme.spacing.l1,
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

  const sampleBlogData = [
    {
      id: 'blog-1',
      title: 'building modern react apps',
      description: 'exploring the latest patterns in react development',
      date: new Date('2024-07-15'),
      imageUrl: 'https://via.placeholder.com/400x250?text=React+Modern',
    },
    {
      id: 'blog-2',
      title: 'fluent ui design system',
      description: 'implementing consistent design with microsoft fluent ui',
      date: new Date('2024-07-10'),
      imageUrl: 'https://via.placeholder.com/400x250?text=Fluent+UI',
    },
    {
      id: 'blog-3',
      title: 'typescript best practices',
      description:
        'writing maintainable typescript code for large applications',
      date: new Date('2024-06-20'),
      imageUrl: 'https://via.placeholder.com/400x250?text=TypeScript',
    },
  ];

  return (
    <ContentContainer fullWidth>
      <div className={containerClass}>
        {/* Blog-style Layout: Image first, then staggered content */}
        <div className={sectionClass}>
          <Text className={titleClass}>blog-style staggered layout</Text>
          <Text style={{ marginBottom: theme.spacing.l1 }}>
            Image card slides in from right first, then content cards cascade up
            one by one
          </Text>

          <div className={layoutClass}>
            {/* Left: Image Card (appears first) */}
            <StaggeredContainer initialDelay={0} stagger={0.15}>
              <ImageCard
                orientation='portrait'
                imageText='featured post'
                altText='Featured blog post image'
                image='https://via.placeholder.com/400x600?text=Featured+Post'
              />
            </StaggeredContainer>

            {/* Right: Content Cards (stagger after image) */}
            <StaggeredContainer initialDelay={0.2} stagger={0.1}>
              {sampleBlogData.map((post) => (
                <BaseCard
                  key={post.id}
                  onClick={() => console.log('Post clicked:', post.id)}
                  style={{ marginBottom: theme.spacing.m }}
                >
                  <div className={cardContentClass}>
                    <Text variant='large'>{post.title}</Text>
                    <Text>{post.description}</Text>
                    <Text
                      variant='small'
                      style={{ color: theme.palette.neutralSecondary }}
                    >
                      {post.date.toLocaleDateString()}
                    </Text>
                  </div>
                </BaseCard>
              ))}
            </StaggeredContainer>
          </div>
        </div>

        {/* Grid Layout with Staggered Animation */}
        <div className={sectionClass}>
          <Text className={titleClass}>staggered grid layout</Text>
          <Text style={{ marginBottom: theme.spacing.l1 }}>
            All cards animate in sequence with 0.1s delays
          </Text>

          <StaggeredGrid columns={3} stagger={0.1} gap='1rem'>
            {sampleBlogData.map((post, index) => (
              <GridCard
                key={post.id}
                {...post}
                onClick={() => console.log('Grid card clicked:', post.id)}
              />
            ))}
            <GridCard
              id='extra-1'
              title='extra post 1'
              description='demonstrates staggered grid animation'
              date={new Date()}
              onClick={() => console.log('Extra 1 clicked')}
            />
            <GridCard
              id='extra-2'
              title='extra post 2'
              description='each card appears with a slight delay'
              date={new Date()}
              onClick={() => console.log('Extra 2 clicked')}
            />
            <GridCard
              id='extra-3'
              title='extra post 3'
              description='creating a cascading effect'
              date={new Date()}
              onClick={() => console.log('Extra 3 clicked')}
            />
          </StaggeredGrid>
        </div>

        {/* Manual Stagger Control */}
        <div className={sectionClass}>
          <Text className={titleClass}>custom stagger timing</Text>
          <Text style={{ marginBottom: theme.spacing.l1 }}>
            Image starts immediately, content waits 0.3s, then each card appears
            with 0.2s delays
          </Text>

          <div className={layoutClass}>
            <StaggeredContainer initialDelay={0} stagger={0}>
              <ImageCard
                orientation='landscape'
                imageText='immediate'
                altText='Shows immediately'
                image='https://via.placeholder.com/400x300?text=Immediate'
              />
            </StaggeredContainer>

            <StaggeredContainer initialDelay={0.3} stagger={0.2}>
              <BaseCard onClick={() => console.log('First card')}>
                <div className={cardContentClass}>
                  <Text variant='large'>first content (0.3s delay)</Text>
                  <Text>appears after image loads</Text>
                </div>
              </BaseCard>

              <BaseCard onClick={() => console.log('Second card')}>
                <div className={cardContentClass}>
                  <Text variant='large'>second content (0.5s delay)</Text>
                  <Text>appears 0.2s after first</Text>
                </div>
              </BaseCard>

              <BaseCard onClick={() => console.log('Third card')}>
                <div className={cardContentClass}>
                  <Text variant='large'>third content (0.7s delay)</Text>
                  <Text>appears 0.2s after second</Text>
                </div>
              </BaseCard>
            </StaggeredContainer>
          </div>
        </div>
      </div>
    </ContentContainer>
  );
};

export default StaggeredDemo;
