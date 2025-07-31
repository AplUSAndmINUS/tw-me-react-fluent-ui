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
import { borderRadius, shadows } from '../../theme/theme';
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
          minHeight: '400px' 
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
          padding: '2rem',
          margin: '0 auto',
          backgroundColor: theme.palette.neutralLighter,
          borderRadius: borderRadius.l,
          boxShadow: shadows.m,
        }}
      >
        <Typography
          variant="h2"
          color={theme.palette.red}
          fontSize={theme.typography.fontSizes.clamp5}
          marginBottom="1rem"
        >
          ⚠️
        </Typography>

        <Typography
          variant="h2"
          color={theme.palette.themePrimary}
          marginBottom="1rem"
        >
          Error Loading GitHub Data
        </Typography>

        <Typography
          variant="p"
          marginBottom="1rem"
          color={theme.palette.neutralSecondary}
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
    <Container style={{ padding: '0 1rem' }}>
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
          <Container style={{ marginTop: '2rem' }}>
            <Typography 
              variant="h3" 
              color={theme.palette.themePrimary}
              marginBottom="1rem"
            >
              Recent Repositories
            </Typography>
            
            <LayoutGrid columns={gridColumns} gap="1rem">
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
                  category={repo.language || 'No language'}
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
            marginTop: '2rem',
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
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