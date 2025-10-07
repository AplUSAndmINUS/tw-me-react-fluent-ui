/**
 * GitHub Activity Page Component
 * Displays GitHub activity grid and repository information
 */

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SpinnerSize } from '@fluentui/react/lib/Spinner';
import { Container } from '../../theme/layouts/Container';
import { LayoutGrid } from '../../theme/layouts/LayoutGrid';
import { UnifiedCard } from '../../theme/components/card';
import GitHubActivityGridComponent from '../../theme/components/github-activity-grid/github-activity-grid';
import FluentSpinner from '../../theme/components/loading-spinner/loading-spinner';
import FluentButton from '../../theme/components/button/button';
import Typography from '../../theme/components/typography/typography';
import { useGitHubStore } from '../../store/store-specs/githubStore';
import { useAppTheme } from '../../theme/hooks/useAppTheme';
import { useIsMobile, useIsTablet } from '../../theme/hooks/useMediaQuery';
import { FadeUp } from '../../theme/components/animations/fade-animations';

export const GitHubActivityPage: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useAppTheme();
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  const {
    activityGrid,
    repositories,
    isLoadingActivity,
    isLoadingList,
    activityError,
    error,
    fetchActivityGrid,
    fetchRepositories,
    getAllRepositories,
  } = useGitHubStore();

  // Fetch GitHub data on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        // Fetch current year activity
        await fetchActivityGrid();
        
        // Fetch repositories for AplUSAndmINUS
        await fetchRepositories({
          page: 1,
          pageSize: 12,
          type: 'public',
          sort: 'updated',
          direction: 'desc',
          includeArchived: false,
          includeForks: true,
        });
      } catch (err) {
        console.error('Error loading GitHub data:', err);
      }
    };

    loadData();
  }, [fetchActivityGrid, fetchRepositories]);

  const repositories_list = getAllRepositories();

  const handleRepositoryClick = (repo: any) => {
    navigate(`/github/${repo.id}`);
  };

  const handleRetry = () => {
    fetchActivityGrid();
    fetchRepositories();
  };

  const isLoading = isLoadingActivity || isLoadingList;
  const hasError = activityError || error;

  if (isLoading && !activityGrid && repositories_list.length === 0) {
    return (
      <Container 
        style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '400px',
          padding: theme.spacing.l,
        }}
      >
        <FluentSpinner
          size={SpinnerSize.large}
          label="Loading GitHub activity..."
          showLabel={true}
        />
      </Container>
    );
  }

  if (hasError && !activityGrid && repositories_list.length === 0) {
    return (
      <Container
        style={{
          textAlign: 'center',
          padding: theme.spacing.xl,
          margin: '0 auto',
          backgroundColor: theme.palette.neutralLighter,
          borderRadius: theme.borderRadius.l,
          boxShadow: theme.shadows.m,
          maxWidth: '600px',
        }}
      >
        <Typography
          variant="h2"
          color={theme.semanticColors.errorText}
          fontSize={theme.typography.fonts.large.fontSize}
          marginBottom={theme.spacing.m}
        >
          ⚠️
        </Typography>

        <Typography
          variant="h2"
          color={theme.palette.themePrimary}
          marginBottom={theme.spacing.m}
          style={theme.typography.fonts.h3}
        >
          Error Loading GitHub Data
        </Typography>

        <Typography
          variant="p"
          marginBottom={theme.spacing.m}
          color={theme.palette.neutralSecondary}
          style={theme.typography.fonts.body}
        >
          {hasError || 'Unable to load GitHub activity and repositories.'}
        </Typography>

        <FluentButton
          onClick={handleRetry}
          variant="primary"
          text="🔄 Retry"
          size="medium"
        />
      </Container>
    );
  }

  const gridColumns = isMobile ? 1 : isTablet ? 2 : 3;

  return (
    <Container style={{ padding: `0 ${theme.spacing.m}` }}>
      {/* GitHub Activity Grid */}
      {activityGrid && (
        <FadeUp>
          <GitHubActivityGridComponent 
            activityData={activityGrid}
            showTitle={true}
            showStats={true}
          />
        </FadeUp>
      )}

      {/* Repository Grid */}
      {repositories_list.length > 0 && (
        <FadeUp>
          <Container style={{ marginTop: theme.spacing.xl }}>
            <Typography 
              variant="h3" 
              color={theme.palette.themePrimary}
              marginBottom={theme.spacing.m}
              style={theme.typography.fonts.h3}
            >
              Recent Repositories
            </Typography>
            
            <LayoutGrid columns={gridColumns} gap={theme.spacing.m}>
              {repositories_list.slice(0, 12).map((repo) => (
                <UnifiedCard
                  key={repo.id}
                  id={repo.id.toString()}
                  title={repo.name}
                  description={repo.description || 'No description provided'}
                  imageUrl={repo.owner.avatarUrl}
                  imageAlt={`${repo.owner.login} avatar`}
                  date={new Date(repo.updatedAt)}
                  onClick={() => handleRepositoryClick(repo)}
                  viewType="grid"
                  delay={0.1}
                />
              ))}
            </LayoutGrid>
          </Container>
        </FadeUp>
      )}

      {/* Navigation buttons */}
      <FadeUp>
        <Container 
          style={{ 
            marginTop: theme.spacing.xl,
            display: 'flex',
            justifyContent: 'center',
            gap: theme.spacing.m,
            flexWrap: 'wrap',
          }}
        >
          <FluentButton
            onClick={() => navigate('/github')}
            variant="secondary"
            isOutlined={true}
            text="← Back to GitHub"
            size="medium"
          />
          
          <FluentButton
            onClick={() => window.open('https://github.com/aplusandminus', '_blank')}
            variant="primary"
            text="View on GitHub →"
            size="medium"
          />
        </Container>
      </FadeUp>
    </Container>
  );
};

export default GitHubActivityPage;