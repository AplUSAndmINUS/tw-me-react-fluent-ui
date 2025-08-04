/**
 * GitHub Activity Grid Component
 * Displays GitHub contribution activity in a grid format similar to GitHub's interface
 */

import React from 'react';
import { mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { GitHubActivityGrid, GitHubActivityGridItem, GitHubActivityWeek } from '../../../api/types';
import { Container } from '../../layouts/Container';
import Typography from '../typography/typography';

interface GitHubActivityGridProps {
  activityData: GitHubActivityGrid;
  className?: string;
  showTitle?: boolean;
  showStats?: boolean;
}

export const GitHubActivityGridComponent: React.FC<GitHubActivityGridProps> = ({
  activityData,
  className,
  showTitle = true,
  showStats = true,
}) => {
  const { theme } = useAppTheme();
  const isMobile = useMediaQuery('sm', 'less-than');

  // Compute contribution levels based on data
  const computeContributionLevel = (contributionCount: number, maxContributions: number): 0 | 1 | 2 | 3 | 4 => {
    if (contributionCount === 0) return 0;
    if (maxContributions === 0) return 1;
    
    const ratio = contributionCount / maxContributions;
    if (ratio <= 0.25) return 1;
    if (ratio <= 0.5) return 2;
    if (ratio <= 0.75) return 3;
    return 4;
  };

  // Find max contributions for level calculation
  const maxContributions = React.useMemo(() => {
    let max = 0;
    activityData.weeks.forEach(week => {
      week.days.forEach(day => {
        if (day.contributionCount > max) {
          max = day.contributionCount;
        }
      });
    });
    return max;
  }, [activityData]);

  // Color mapping for contribution levels
  const getContributionColor = (level: 0 | 1 | 2 | 3 | 4): string => {
    switch (level) {
      case 0:
        return theme.palette.neutralLighter; // No contributions
      case 1:
        return theme.palette.themeLight; // Low contributions
      case 2:
        return theme.palette.themeTertiary; // Medium-low contributions
      case 3:
        return theme.palette.themeSecondary; // Medium-high contributions
      case 4:
        return theme.palette.themePrimary; // High contributions
      default:
        return theme.palette.neutralLighter;
    }
  };

  const gridContainerStyles = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.m,
    padding: theme.spacing.l,
    backgroundColor: theme.semanticColors.bodyBackground,
    borderRadius: theme.borderRadius.l,
    boxShadow: theme.shadows.card,
    border: `1px solid ${theme.palette.neutralTertiaryAlt}`,
    transition: theme.animations.transitions.card,
  });

  const gridStyles = mergeStyles({
    display: 'grid',
    gridTemplateColumns: `repeat(${activityData.weeks.length}, 1fr)`,
    gap: '2px',
    maxWidth: '100%',
    overflow: 'auto',
    padding: theme.spacing.m,
    backgroundColor: theme.palette.neutralLighterAlt,
    borderRadius: theme.borderRadius.s,
    // Responsive adjustments for mobile
    [theme.mediaQueries.xs]: {
      gap: '1px',
      padding: theme.spacing.s,
    },
  });

  const weekStyles = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    // Responsive gap for mobile
    [theme.mediaQueries.xs]: {
      gap: '1px',
    },
  });

  const dayStyles = mergeStyles({
    width: isMobile ? '8px' : '12px',
    height: isMobile ? '8px' : '12px',
    borderRadius: theme.borderRadius.container.tiny,
    cursor: 'pointer',
    transition: theme.animations.transitions.button,
    border: `1px solid ${theme.palette.neutralTertiaryAlt}`,
    ':hover': {
      transform: 'scale(1.2)',
      boxShadow: theme.shadows.s,
      zIndex: theme.zIndices.tooltip,
    },
    ':focus': {
      outline: `2px solid ${theme.palette.themePrimary}`,
      outlineOffset: '2px',
    },
  });

  const statsStyles = mergeStyles({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing.m,
    marginTop: theme.spacing.m,
    padding: theme.spacing.m,
    backgroundColor: theme.palette.neutralLighterAlt,
    borderRadius: theme.borderRadius.s,
    // Stack on mobile
    [theme.mediaQueries.xs]: {
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: theme.spacing.s,
    },
  });

  const legendStyles = mergeStyles({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.xs,
    ...theme.typography.fonts.small,
    color: theme.palette.neutralSecondary,
  });

  const legendItemStyles = mergeStyles({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.xxs,
  });

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getContributionText = (count: number): string => {
    if (count === 0) return 'No contributions';
    if (count === 1) return '1 contribution';
    return `${count} contributions`;
  };

  return (
    <Container className={`${gridContainerStyles} ${className || ''}`}>
      {showTitle && (
        <Typography variant="h3" color={theme.palette.themePrimary}>
          GitHub Activity
        </Typography>
      )}

      <Container className={gridStyles} role="grid" aria-label="GitHub contribution activity grid">
        {activityData.weeks.map((week, weekIndex) => (
          <div key={weekIndex} className={weekStyles} role="row">
            {week.days.map((day, dayIndex) => {
              const level = computeContributionLevel(day.contributionCount, maxContributions);
              return (
                <div
                  key={`${weekIndex}-${dayIndex}`}
                  className={dayStyles}
                  style={{
                    backgroundColor: getContributionColor(level),
                  }}
                  title={`${formatDate(day.date)}: ${getContributionText(day.contributionCount)}`}
                  role="gridcell"
                  tabIndex={0}
                  aria-label={`${formatDate(day.date)}: ${getContributionText(day.contributionCount)}`}
                />
              );
            })}
          </div>
        ))}
      </Container>

      {showStats && (
        <Container className={statsStyles}>
          <Typography
            variant="p"
            color={theme.palette.neutralPrimary}
            fontWeight={theme.typography.fontWeights.medium}
          >
            Total Contributions: {activityData.totalContributions.toLocaleString()}
          </Typography>

          <Container className={legendStyles}>
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <div key={level} className={legendItemStyles}>
                <div
                  style={{
                    width: isMobile ? '8px' : '10px',
                    height: isMobile ? '8px' : '10px',
                    backgroundColor: getContributionColor(level as 0 | 1 | 2 | 3 | 4),
                    borderRadius: theme.borderRadius.container.tiny,
                    border: `1px solid ${theme.palette.neutralTertiaryAlt}`,
                  }}
                  aria-hidden="true"
                />
              </div>
            ))}
            <span>More</span>
          </Container>
        </Container>
      )}
    </Container>
  );
};

export default GitHubActivityGridComponent;