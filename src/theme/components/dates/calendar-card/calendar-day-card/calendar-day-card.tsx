import React from 'react';
import { mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../../hooks/useAppTheme';
import { BaseCard } from '../../../card/base-card/base-card';
import { Typography } from '../../../typography/typography';

export interface CalendarDayCardProps {
  day?: number | string;
  onClick?: () => void;
  type: 'inactive' | 'active' | 'header' | 'selected' | 'today';
  hasEvents?: boolean;
  eventCount?: number;
  isDisabled?: boolean;
}

export const CalendarDayCard: React.FC<CalendarDayCardProps> = ({
  day,
  onClick,
  type,
  hasEvents = false,
  eventCount = 0,
  isDisabled = false,
}) => {
  const { theme } = useAppTheme();

  const getCardProps = () => {
    switch (type) {
      case 'inactive':
        return {
          interactive: false,
          elevation: 'low' as const,
          style: {
            backgroundColor: theme.palette.neutralLighterAlt,
            minHeight: '40px',
            opacity: 0.5,
          },
        };
      case 'header':
        return {
          interactive: false,
          elevation: 'low' as const,
          style: {
            backgroundColor: theme.palette.themePrimary,
            minHeight: '40px',
          },
        };
      case 'selected':
        return {
          interactive: true,
          elevation: 'medium' as const,
          selected: true,
          style: {
            backgroundColor: theme.palette.themeLight,
            minHeight: '40px',
          },
        };
      case 'today':
        return {
          interactive: true,
          elevation: 'medium' as const,
          style: {
            backgroundColor: theme.palette.themeLighter,
            border: `2px solid ${theme.palette.themePrimary}`,
            minHeight: '40px',
          },
        };
      default: // active
        return {
          interactive: !isDisabled,
          elevation: 'low' as const,
          style: {
            backgroundColor: theme.palette.white,
            minHeight: '40px',
          },
        };
    }
  };

  const contentClass = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.s1,
    minHeight: '40px',
    position: 'relative',
  });

  const eventIndicatorClass = mergeStyles({
    position: 'absolute',
    bottom: '2px',
    right: '2px',
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    backgroundColor: theme.palette.themePrimary,
    color: theme.semanticColors.bodyBackground,
  });

  const getTextColor = () => {
    if (type === 'header') return theme.palette.white;
    if (type === 'inactive') return theme.palette.neutralTertiary;
    return theme.palette.neutralPrimary;
  };

  const getTextVariant = () => {
    return type === 'header' ? 'h4' : 'h5'; // Upgraded from 'p'/'span' to larger variants
  };

  const cardProps = getCardProps();

  if (type === 'inactive' && !day) {
    return (
      <BaseCard {...cardProps}>
        <div className={contentClass} />
      </BaseCard>
    );
  }

  return (
    <BaseCard
      {...cardProps}
      onClick={onClick && !isDisabled ? onClick : undefined}
    >
      <div className={contentClass}>
        <Typography
          variant={getTextVariant()}
          color={getTextColor()}
          textAlign='center'
          textTransform={type === 'header' ? 'lowercase' : 'none'}
          margin='0'
        >
          {day}
        </Typography>
        {hasEvents && type !== 'header' && type !== 'inactive' && (
          <>
            <div className={eventIndicatorClass} />
            {eventCount > 0 && (
              <Typography
                variant='caption'
                color={theme.palette.neutralSecondary}
                margin='0'
                marginTop='2px'
              >
                {eventCount}
              </Typography>
            )}
          </>
        )}
      </div>
    </BaseCard>
  );
};

export default CalendarDayCard;
