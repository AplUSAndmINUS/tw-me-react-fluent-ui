import React from 'react';
import { mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { useIsMobile } from '../../../hooks/useMediaQuery';
import { BaseCard } from '../base-card/base-card';
import { Typography } from '../../typography/typography';
import { ProgressBar } from '../../progress-bar/progress-bar';
import { useColorVisionFilter } from '../../../hooks/useColorVisionFilter';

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
    filter: filter // Apply color vision filter if available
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
    textTransform: 'lowercase',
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
    color: theme.palette.neutralTertiary,
    margin: 0,
    marginTop: 'auto',
    textTransform: 'lowercase',
  });

  const loadingClass = mergeStyles({
    width: '100%',
    height: '120px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.neutralSecondary,
  });

  const formatDate = (dateValue?: string | Date): string => {
    if (!dateValue) return '';
    const date =
      typeof dateValue === 'string' ? new Date(dateValue) : dateValue;
    return date.toLocaleDateString();
  };

  if (isLoading) {
    return (
      <BaseCard elevation={elevation}>
        <ProgressBar className={loadingClass} />
      </BaseCard>
    );
  }

  return (
    <BaseCard elevation={elevation} onClick={onClick}>
      <div className={containerClass}>
        {imageUrl && (
          <div className={imageContainerClass}>
            <img
              src={imageUrl}
              alt={imageAlt || title}
              className={imageClass}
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
            <Typography variant='caption' className={dateClass}>
              {formatDate(date)}
            </Typography>
          )}
        </div>
      </div>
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
