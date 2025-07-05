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

// Sample data for demonstrations
const sampleCardData = [
  {
    id: '1',
    title: 'React Performance Optimization',
    description:
      'Learn how to optimize React applications for better performance and user experience.',
    date: new Date('2024-01-15'),
    imageUrl: 'https://via.placeholder.com/300x200?text=React',
  },
  {
    id: '2',
    title: 'TypeScript Best Practices',
    description:
      'Discover the best practices for writing maintainable TypeScript code.',
    date: new Date('2024-01-10'),
    imageUrl: 'https://via.placeholder.com/300x200?text=TypeScript',
  },
  {
    id: '3',
    title: 'Modern CSS Techniques',
    description:
      'Explore modern CSS techniques including Grid, Flexbox, and Container Queries.',
    date: new Date('2024-01-05'),
    imageUrl: 'https://via.placeholder.com/300x200?text=CSS',
  },
  {
    id: '4',
    title: 'Azure DevOps Pipeline',
    description:
      'Setting up CI/CD pipelines with Azure DevOps for React applications.',
    date: new Date('2024-01-01'),
    imageUrl: 'https://via.placeholder.com/300x200?text=Azure',
  },
  {
    id: '5',
    title: 'Fluent UI Components',
    description:
      'Building consistent user interfaces with Microsoft Fluent UI components.',
    date: new Date('2023-12-28'),
    imageUrl: 'https://via.placeholder.com/300x200?text=FluentUI',
  },
  {
    id: '6',
    title: 'Web Accessibility',
    description:
      'Making web applications accessible to all users with ARIA and semantic HTML.',
    date: new Date('2023-12-25'),
    imageUrl: 'https://via.placeholder.com/300x200?text=A11y',
  },
];

export interface CardDemoProps {
  className?: string;
}

export const CardDemo: React.FC<CardDemoProps> = ({ className = '' }) => {
  const { theme } = useAppTheme();

  const handleCardClick = (id: string) => {
    console.log(`Card clicked: ${id}`);
    // Navigate to detail page or perform action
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

  const descriptionClass = mergeStyles({
    fontSize: theme.fonts.medium.fontSize,
    color: theme.palette.neutralSecondary,
    marginBottom: theme.spacing.l1,
    lineHeight: '1.5',
  });

  return (
    <ContentContainer className={className} fullWidth>
      {/* Grid Cards Section */}
      <div className={sectionClass}>
        <Text className={titleClass}>grid cards</Text>
        <Text className={descriptionClass}>
          Responsive grid layout: 2 columns on mobile, 3 on tablet, 4 on desktop
        </Text>
        <GridCardContainer gap='1rem'>
          {sampleCardData.map((card) => (
            <GridCard
              key={card.id}
              {...card}
              onClick={() => handleCardClick(card.id)}
            />
          ))}
        </GridCardContainer>
      </div>

      {/* Large Cards Section */}
      <div className={sectionClass}>
        <Text className={titleClass}>large cards</Text>
        <Text className={descriptionClass}>
          Full-width cards with horizontal layout on desktop, vertical on mobile
        </Text>
        <LargeCardContainer gap='1rem'>
          {sampleCardData.slice(0, 3).map((card) => (
            <LargeCard
              key={card.id}
              {...card}
              onClick={() => handleCardClick(card.id)}
            />
          ))}
        </LargeCardContainer>
      </div>

      {/* Small Cards Section */}
      <div className={sectionClass}>
        <Text className={titleClass}>small cards</Text>
        <Text className={descriptionClass}>
          Compact cards: 50% width on desktop, full width on mobile
        </Text>
        <SmallCardContainer gap='1rem'>
          {sampleCardData.slice(0, 4).map((card) => (
            <SmallCard
              key={card.id}
              {...card}
              onClick={() => handleCardClick(card.id)}
            />
          ))}
        </SmallCardContainer>
      </div>

      {/* Different Elevations Demo */}
      <div className={sectionClass}>
        <Text className={titleClass}>elevation variations</Text>
        <Text className={descriptionClass}>
          Cards with different shadow elevations
        </Text>
        <GridCardContainer gap='1rem'>
          <GridCard
            {...sampleCardData[0]}
            elevation='low'
            onClick={() => handleCardClick(sampleCardData[0].id)}
          />
          <GridCard
            {...sampleCardData[1]}
            elevation='medium'
            onClick={() => handleCardClick(sampleCardData[1].id)}
          />
          <GridCard
            {...sampleCardData[2]}
            elevation='high'
            onClick={() => handleCardClick(sampleCardData[2].id)}
          />
        </GridCardContainer>
      </div>

      {/* Loading States Demo */}
      <div className={sectionClass}>
        <Text className={titleClass}>loading states</Text>
        <Text className={descriptionClass}>Cards showing loading states</Text>
        <GridCardContainer gap='1rem'>
          <GridCard id='loading-1' title='' isLoading={true} />
          <GridCard id='loading-2' title='' isLoading={true} />
        </GridCardContainer>
      </div>
    </ContentContainer>
  );
};

export default CardDemo;
