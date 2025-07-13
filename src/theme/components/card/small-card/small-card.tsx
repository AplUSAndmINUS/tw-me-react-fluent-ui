import React from 'react';
import { mergeStyles } from '@fluentui/react';

import { useAppTheme } from '../../../hooks/useAppTheme';
import { useIsMobile } from '../../../hooks/useMediaQuery';
import { useDateFormatter } from '../../../hooks/useDateFormatter';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

import { LayoutGrid } from '../../../layouts/LayoutGrid';
import { BaseCard } from '../base-card/base-card';
import { Typography } from '../../typography/typography';
import { ProgressBar } from '../../progress-bar/progress-bar';
import { useColorVisionFilter } from '../../../hooks/useColorVisionFilter';
import { FadeIn } from '../../animations/fade-animations';

export interface SmallCardProps {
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

export const SmallCard: React.FC<SmallCardProps> = ({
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
  const filter = useColorVisionFilter().filter;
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

  const containerClass = mergeStyles({
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    minHeight: '80px',
  });

  const imageContainerClass = mergeStyles({
    width: isMobile ? '110px' : '125px',
    height: 'auto', // Use full height to match content
    minHeight: isMobile ? '60px' : '90px', // Minimum height for consistency
    flexShrink: 0,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: theme.semanticColors.bodyBackground,
    marginRight: theme.spacing.s2,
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
    padding: `${theme.spacing.m} ${theme.spacing.s}`,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.s1,
    flex: 1,
    minWidth: 0, // Allows text truncation
    justifyContent: 'center',
  });

  const titleClass = mergeStyles({
    fontSize: theme.fonts.medium.fontSize,
    fontWeight: theme.fonts.medium.fontWeight,
    color: theme.palette.themePrimary,
    margin: 0,
    lineHeight: '1.3',
    textTransform: 'uppercase', // Changed from lowercase to uppercase
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  });

  const descriptionClass = mergeStyles({
    fontSize: theme.fonts.small.fontSize,
    color: theme.palette.neutralSecondary,
    margin: 0,
    lineHeight: '1.4',
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 1,
    WebkitBoxOrient: 'vertical',
    textOverflow: 'ellipsis',
    textTransform: 'lowercase',
    // Fallback for browsers that don't support WebkitLineClamp
    maxHeight: '1.4em', // Approximately one line
  });

  const dateClass = mergeStyles({
    fontSize: theme.fonts.tiny.fontSize,
    color: theme.palette.themeTertiary,
    margin: 0,
    textTransform: 'lowercase',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  });

  const loadingClass = mergeStyles({
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.themePrimary,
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
        <div className={containerClass}>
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
            <Typography variant='h4' className={titleClass}>
              {title}
            </Typography>
            {description && (
              <Typography variant='label' className={descriptionClass}>
                {description}
              </Typography>
            )}
            {date && (
              <Typography variant='p' className={dateClass}>
                {formattedDate}
              </Typography>
            )}
          </div>
        </div>
      </FadeIn>
    </BaseCard>
  );
};

export interface SmallCardContainerProps {
  children: React.ReactNode;
  className?: string;
  gap?: string;
}

export const SmallCardContainer: React.FC<SmallCardContainerProps> = ({
  children,
  className = '',
  gap = '1rem',
}) => {
  const isMobile = useIsMobile();

  return (
    <LayoutGrid
      display='grid'
      templateColumns={isMobile ? '1fr' : 'repeat(2, 1fr)'}
      gap={gap}
      className={className}
      fullWidth
    >
      {children}
    </LayoutGrid>
  );
};

export default SmallCard;
