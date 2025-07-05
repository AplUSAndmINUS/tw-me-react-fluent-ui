import React from 'react';

import { useAppTheme } from '../../../hooks/useAppTheme';
import { useIsMobile } from '../../../hooks/useMediaQuery';
// Import new card components
import {
  GridCard,
  GridCardContainer,
  LargeCard,
  LargeCardContainer,
  SmallCard,
  SmallCardContainer,
} from '../../card';

interface ContentItem {
  image: string;
  title: string;
  date: string;
  id: string;
  description: string;
}

// Small Content Grid Item
interface SmallContentGridItemProps {
  handleClick: () => void;
  imgPostUrl?: string;
  imgDesc?: string;
  isLoading?: boolean;
  id: string;
  title: string;
  description: string;
}

// Large Content Grid Item
interface LargeContentGridItemProps {
  handleClick: () => void;
  imgPostUrl?: string;
  imgDesc?: string;
  id: string;
  isLoading?: boolean;
  date: Date;
  title: string;
  description: string;
}

// Content Square Grid Item
interface ContentSquareProps {
  handleClick: () => void;
  imgPostUrl?: string;
  imgDesc?: string;
  isLoading?: boolean;
  id: string;
  date: Date;
  title: string;
}

// Legacy components - updated to use new card system
export const SmallContentGridItem: React.FC<SmallContentGridItemProps> = ({
  handleClick,
  imgPostUrl,
  imgDesc,
  isLoading,
  id,
  title,
  description,
}) => {
  return (
    <SmallCard
      id={id}
      title={title}
      description={description}
      imageUrl={imgPostUrl}
      imageAlt={imgDesc}
      onClick={handleClick}
      isLoading={isLoading}
    />
  );
};

export const LargeContentGridItem: React.FC<LargeContentGridItemProps> = ({
  handleClick,
  imgPostUrl,
  imgDesc,
  isLoading,
  id,
  date,
  title,
  description,
}) => {
  return (
    <LargeCard
      id={id}
      title={title}
      description={description}
      date={date}
      imageUrl={imgPostUrl}
      imageAlt={imgDesc}
      onClick={handleClick}
      isLoading={isLoading}
    />
  );
};

export const ContentSquare: React.FC<ContentSquareProps> = ({
  handleClick,
  imgPostUrl,
  imgDesc,
  isLoading,
  id,
  date,
  title,
}) => {
  return (
    <GridCard
      id={id}
      title={title}
      date={date}
      imageUrl={imgPostUrl}
      imageAlt={imgDesc}
      onClick={handleClick}
      isLoading={isLoading}
    />
  );
};

export const ContentItemGrid: React.FC<{
  posts: ContentItem[];
  onPostClick: (id: string) => void;
  variant?: 'small' | 'large' | 'square';
}> = ({ posts, onPostClick, variant = 'small' }) => {
  // Convert string dates to Date objects
  const processedPosts = posts.map((post) => ({
    ...post,
    date: new Date(post.date),
  }));

  if (variant === 'large') {
    return (
      <LargeCardContainer>
        {processedPosts.map((post) => (
          <LargeCard
            key={post.id}
            id={post.id}
            title={post.title}
            description={post.description}
            date={post.date}
            imageUrl={post.image}
            onClick={() => onPostClick(post.id)}
          />
        ))}
      </LargeCardContainer>
    );
  }

  if (variant === 'small') {
    return (
      <SmallCardContainer>
        {processedPosts.map((post) => (
          <SmallCard
            key={post.id}
            id={post.id}
            title={post.title}
            description={post.description}
            date={post.date}
            imageUrl={post.image}
            onClick={() => onPostClick(post.id)}
          />
        ))}
      </SmallCardContainer>
    );
  }

  // Default to grid/square variant
  return (
    <GridCardContainer>
      {processedPosts.map((post) => (
        <GridCard
          key={post.id}
          id={post.id}
          title={post.title}
          description={post.description}
          date={post.date}
          imageUrl={post.image}
          onClick={() => onPostClick(post.id)}
        />
      ))}
    </GridCardContainer>
  );
};
