import React from 'react';
import { mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { useIsMobile } from '../../../hooks/useMediaQuery';
import { LayoutGrid } from '../../../layouts/LayoutGrid';
import { BaseCard } from '../base-card/base-card';
import { Typography } from '../../typography/typography';
import { ProgressBar } from '../../progress-bar/progress-bar';
import { useColorVisionFilter } from '../../../hooks/useColorVisionFilter';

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

  const containerClass = mergeStyles({
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    minHeight: '80px',
  });

  const imageContainerClass = mergeStyles({
    width: isMobile ? '100px' : '150px',
    height: '100%', // Use full height to match content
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
    textTransform: 'lowercase',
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
    color: theme.palette.neutralTertiary,
    margin: 0,
    textTransform: 'lowercase',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  });

  const loadingClass = mergeStyles({
    width: '100%',
    height: '80px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.themePrimary,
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
