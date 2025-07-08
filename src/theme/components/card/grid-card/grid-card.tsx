import React from 'react';
import { mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { useIsMobile, useIsTablet } from '../../../hooks/useMediaQuery';
import { LayoutGrid } from '../../../layouts/LayoutGrid';
import { BaseCard } from '../base-card/base-card';
import { Typography } from '../../typography/typography';
import { ProgressBar } from '../../progress-bar/progress-bar';
import { useColorVisionFilter } from '../../../hooks/useColorVisionFilter';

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
  });

  const contentClass = mergeStyles({
    padding: theme.spacing.m,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.s1,
    minHeight: '100px',
  });

  const titleClass = mergeStyles({
    fontSize: theme.fonts.medium.fontSize,
    fontWeight: theme.fonts.medium.fontWeight,
    color: theme.palette.themePrimary,
    margin: 0,
    lineHeight: '1.3',
    textTransform: 'lowercase',
  });

  const descriptionClass = mergeStyles({
    fontSize: theme.fonts.small.fontSize,
    color: theme.palette.neutralSecondary,
    margin: 0,
    lineHeight: '1.4',
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    textOverflow: 'ellipsis',
    textTransform: 'lowercase',
  });

  const dateClass = mergeStyles({
    fontSize: theme.fonts.xSmall.fontSize,
    color: theme.palette.neutralTertiary,
    margin: 0,
    marginTop: 'auto',
    textTransform: 'lowercase',
  });

  const loadingClass = mergeStyles({
    width: '100%',
    height: '200px',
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
      {imageUrl && (
        <div className={imageContainerClass}>
          <img src={imageUrl} alt={imageAlt || title} className={imageClass} />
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
