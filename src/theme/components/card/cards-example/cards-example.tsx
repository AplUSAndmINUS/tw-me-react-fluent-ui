import React from 'react';
import { Text, mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { ContentContainer } from '../../../layouts/ContentContainer';
import {
  GridCard,
  GridCardContainer,
  LargeCard,
  LargeCardContainer,
  SmallCard,
  SmallCardContainer,
} from '../index';

const sampleBlogPosts = [
  {
    id: '1',
    title: 'getting started with react',
    description:
      'learn the fundamentals of react development and modern javascript',
    date: new Date('2024-01-15'),
    imageUrl: 'https://via.placeholder.com/400x250?text=React+Blog',
  },
  {
    id: '2',
    title: 'typescript best practices',
    description:
      'essential patterns and practices for writing maintainable typescript',
    date: new Date('2024-01-10'),
    imageUrl: 'https://via.placeholder.com/400x250?text=TypeScript',
  },
  {
    id: '3',
    title: 'azure devops setup',
    description: 'configuring ci/cd pipelines for modern web applications',
    date: new Date('2024-01-05'),
    imageUrl: 'https://via.placeholder.com/400x250?text=Azure+DevOps',
  },
  {
    id: '4',
    title: 'fluent ui components',
    description: 'building consistent interfaces with microsoft design system',
    date: new Date('2024-01-01'),
    imageUrl: 'https://via.placeholder.com/400x250?text=Fluent+UI',
  },
];

const samplePortfolioItems = [
  {
    id: 'p1',
    title: 'e-commerce platform',
    description:
      'full-stack react application with azure backend services and stripe integration for online retail',
    date: new Date('2023-12-20'),
    imageUrl: 'https://via.placeholder.com/600x300?text=E-commerce',
  },
  {
    id: 'p2',
    title: 'data visualization dashboard',
    description:
      'interactive dashboard built with d3.js and react for real-time analytics and business intelligence',
    date: new Date('2023-12-15'),
    imageUrl: 'https://via.placeholder.com/600x300?text=Dashboard',
  },
];

export const CardsExample: React.FC = () => {
  const { theme } = useAppTheme();

  const handleCardClick = (id: string, type: string) => {
    console.log(`${type} card clicked:`, id);
    // Navigate or perform action
  };

  const sectionClass = mergeStyles({
    marginBottom: theme.spacing.xl,
  });

  const titleClass = mergeStyles({
    fontSize: theme.fonts.xLarge.fontSize,
    fontWeight: theme.fonts.xLarge.fontWeight,
    color: theme.palette.neutralPrimary,
    marginBottom: theme.spacing.m,
    textTransform: 'lowercase',
  });

  return (
    <ContentContainer fullWidth padding={theme.spacing.l1}>
      <Text className={titleClass}>card examples</Text>

      {/* Blog Grid Cards */}
      <div className={sectionClass}>
        <Text
          as='h2'
          variant='large'
          styles={{ root: { marginBottom: theme.spacing.m } }}
        >
          blog posts (grid cards)
        </Text>
        <GridCardContainer gap='1rem'>
          {sampleBlogPosts.map((post) => (
            <GridCard
              key={post.id}
              {...post}
              onClick={() => handleCardClick(post.id, 'blog')}
            />
          ))}
        </GridCardContainer>
      </div>

      {/* Portfolio Large Cards */}
      <div className={sectionClass}>
        <Text
          as='h2'
          variant='large'
          styles={{ root: { marginBottom: theme.spacing.m } }}
        >
          portfolio items (large cards)
        </Text>
        <LargeCardContainer gap='1rem'>
          {samplePortfolioItems.map((item) => (
            <LargeCard
              key={item.id}
              {...item}
              onClick={() => handleCardClick(item.id, 'portfolio')}
            />
          ))}
        </LargeCardContainer>
      </div>

      {/* Recent Articles Small Cards */}
      <div className={sectionClass}>
        <Text
          as='h2'
          variant='large'
          styles={{ root: { marginBottom: theme.spacing.m } }}
        >
          recent articles (small cards)
        </Text>
        <SmallCardContainer gap='1rem'>
          {sampleBlogPosts.slice(0, 2).map((post) => (
            <SmallCard
              key={post.id}
              {...post}
              onClick={() => handleCardClick(post.id, 'recent')}
            />
          ))}
        </SmallCardContainer>
      </div>
    </ContentContainer>
  );
};

export default CardsExample;
