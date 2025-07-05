import React from 'react';
import { Text, mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { useIsMobile } from '../../../hooks/useMediaQuery';
import { LayoutGrid } from '../../../layouts/LayoutGrid';
import { BaseCard } from '../base-card/base-card';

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

  const containerClass = mergeStyles({
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    minHeight: '80px',
  });

  const imageContainerClass = mergeStyles({
    width: isMobile ? '80px' : '100px',
    height: isMobile ? '60px' : '80px',
    flexShrink: 0,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: theme.palette.neutralLighter,
    marginRight: theme.spacing.s2,
  });

  const imageClass = mergeStyles({
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  });

  const contentClass = mergeStyles({
    padding: theme.spacing.s2,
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
    color: theme.palette.neutralPrimary,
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
  });

  const dateClass = mergeStyles({
    fontSize: theme.fonts.xSmall.fontSize,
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
        <div className={loadingClass}>
          <Text>Loading...</Text>
        </div>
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
          <Text className={titleClass}>{title}</Text>
          {description && (
            <Text className={descriptionClass}>{description}</Text>
          )}
          {date && <Text className={dateClass}>{formatDate(date)}</Text>}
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
