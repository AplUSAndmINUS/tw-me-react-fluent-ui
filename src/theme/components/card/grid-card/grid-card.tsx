import React from 'react';
import { mergeStyles } from '@fluentui/react';

import { useAppTheme } from '../../../hooks/useAppTheme';
import { useIsMobile, useIsTablet } from '../../../hooks/useMediaQuery';
import { useDateFormatter } from '../../../hooks/useDateFormatter';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

import { LayoutGrid } from '../../../layouts/LayoutGrid';
import { BaseCard } from '../base-card/base-card';
import { Typography } from '../../typography/typography';
import { ProgressBar } from '../../progress-bar/progress-bar';
import { useColorVisionFilter } from '../../../hooks/useColorVisionFilter';
import { FadeIn } from '../../animations/fade-animations';

export interface GridCardProps {
  id: string;
  title: string;
  description?: string;
  date?: string | Date;
  imageUrl?: string;
  imageAlt?: string;
  onClick?: () => void;
  isLoading?: boolean;
  elevation?: 'low' | 'medium' | 'high';
}

export const GridCard: React.FC<GridCardProps> = ({
  id,
  title,
  description,
  date,
  imageUrl,
  imageAlt,
  onClick,
  isLoading = false,
  elevation = 'medium',
}) => {
  const { theme } = useAppTheme();
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const { filter } = useColorVisionFilter();
  const { shouldReduceMotion } = useReducedMotion();
  const formattedDate = useDateFormatter(date || '');

  // Loading state management
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const [contentReady, setContentReady] = React.useState(false);

  // Content is ready when we have the required text data
  React.useEffect(() => {
    if (title) {
      // Small delay to simulate content processing
      const timer = setTimeout(() => {
        setContentReady(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [title]);

  // Both image and content must be ready for card to show
  const isCardReady = !isLoading && imageLoaded && contentReady;

  const imageContainerClass = mergeStyles({
    width: '100%',
    height: isMobile ? '120px' : isTablet ? '130px' : '160px',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: theme.palette.neutralLighter,
  });

  const imageClass = mergeStyles({
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    filter: filter, // Apply color vision filter if available
    opacity: imageLoaded ? 1 : 0,
    transition: shouldReduceMotion ? 'none' : 'opacity 0.3s ease-in-out',
  });

  const contentClass = mergeStyles({
    padding: theme.spacing.m,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.s1,
    minHeight: '100px',
  });

  const loadingClass = mergeStyles({
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.neutralSecondary,
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: theme.semanticColors.bodyBackground,
    zIndex: 1,
  });

  if (isLoading) {
    return (
      <BaseCard elevation={elevation}>
        <ProgressBar className={loadingClass} />
      </BaseCard>
    );
  }

  return (
    <BaseCard
      elevation={elevation}
      onClick={onClick}
      style={{ position: 'relative' }}
    >
      {/* Loading overlay - shows when content is not ready */}
      {!isCardReady && (
        <div className={loadingClass}>
          <ProgressBar label='Loading...' autoCenter={false} />
        </div>
      )}

      {/* Card content with fade in when ready */}
      <FadeIn duration={0.3} delay={0}>
        {imageUrl && (
          <div className={imageContainerClass}>
            <img
              src={imageUrl}
              alt={imageAlt || title}
              className={imageClass}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageLoaded(true)} // Consider loaded even on error to prevent infinite loading
            />
          </div>
        )}
        <div className={contentClass}>
          <Typography variant='h2'>{title}</Typography>
          {description && (
            <Typography variant='label'>{description}</Typography>
          )}
          {date && <Typography variant='p'>{formattedDate}</Typography>}
        </div>
      </FadeIn>
    </BaseCard>
  );
};

export interface GridCardContainerProps {
  children: React.ReactNode;
  className?: string;
  gap?: string;
}

export const GridCardContainer: React.FC<GridCardContainerProps> = ({
  children,
  className = '',
  gap = '1rem',
}) => {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  const getColumns = () => {
    if (isMobile) return 2;
    if (isTablet) return 3;
    return 4;
  };

  return (
    <LayoutGrid
      display='grid'
      templateColumns={`repeat(${getColumns()}, 1fr)`}
      gap={gap}
      className={className}
      fullWidth
    >
      {children}
    </LayoutGrid>
  );
};

export default GridCard;
