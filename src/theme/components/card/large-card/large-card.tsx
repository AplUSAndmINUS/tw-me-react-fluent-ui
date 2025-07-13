import React from 'react';
import { mergeStyles } from '@fluentui/react';

import { useAppTheme } from '../../../hooks/useAppTheme';
import { useDateFormatter } from '../../../hooks/useDateFormatter';
import { useIsMobile } from '../../../hooks/useMediaQuery';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

import { BaseCard } from '../base-card/base-card';
import { Typography } from '../../typography/typography';
import { ProgressBar } from '../../progress-bar/progress-bar';
import { useColorVisionFilter } from '../../../hooks/useColorVisionFilter';
import { FadeIn } from '../../animations/fade-animations';

export interface LargeCardProps {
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

export const LargeCard: React.FC<LargeCardProps> = ({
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

  const containerClass = mergeStyles({
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    width: '100%',
    minHeight: 'auto', // Remove forced minimum height to prevent extra spacing
  });

  const imageContainerClass = mergeStyles({
    width: isMobile ? '100%' : '160px',
    height: isMobile ? '160px' : 'auto', // Use full height to match content on desktop
    minHeight: isMobile ? '160px' : 'auto', // Reduce minimum height on desktop
    flexShrink: 0,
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
    flex: 1,
    minWidth: 0, // Allows text truncation
    justifyContent: 'flex-start', // Align content to top to prevent spacing issues
  });

  const titleClass = mergeStyles({
    fontSize: theme.fonts.large.fontSize,
    fontWeight: theme.fonts.large.fontWeight,
    color: theme.palette.themePrimary,
    margin: 0,
    lineHeight: '1.3',
    textTransform: 'uppercase',
  });

  const descriptionClass = mergeStyles({
    fontSize: theme.fonts.medium.fontSize,
    color: theme.palette.neutralSecondary,
    margin: 0,
    lineHeight: '1.4',
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: isMobile ? 2 : 3, // Allow more lines on desktop for better fit
    WebkitBoxOrient: 'vertical',
    textOverflow: 'ellipsis',
    textTransform: 'lowercase',
    // Fallback for browsers that don't support WebkitLineClamp
    maxHeight: isMobile ? '2.8em' : '4.2em', // Keep the same heights
  });

  const dateClass = mergeStyles({
    fontSize: theme.fonts.small.fontSize,
    color: theme.palette.themeTertiary,
    margin: 0,
    marginTop: 'auto',
    textTransform: 'lowercase',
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
            <Typography variant='h2' className={titleClass}>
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

export interface LargeCardContainerProps {
  children: React.ReactNode;
  className?: string;
  gap?: string;
}

export const LargeCardContainer: React.FC<LargeCardContainerProps> = ({
  children,
  className = '',
  gap = '1rem',
}) => {
  const containerClass = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    gap: gap,
    width: '100%',
  });

  return <div className={`${containerClass} ${className}`}>{children}</div>;
};

export default LargeCard;
