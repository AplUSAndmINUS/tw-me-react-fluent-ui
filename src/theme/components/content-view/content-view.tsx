import React from 'react';
import { isDayjs } from 'dayjs';

import { BaseCard } from '../card/base-card/base-card';
import { useAppTheme } from '../../hooks/useAppTheme';
import { Container } from '../../layouts/Container';
import { Typography } from '../typography/typography';
import { AuthorTagline } from '../author-tagline/author-tagline';
import { FluentButton } from '../button/button';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { useContentFilterStore } from '../../../store/store-specs/contentFilterStore';
import { useIsMobile, useIsTablet } from '../../hooks/useMediaQuery';

export const ContentView: React.FC<{
  post: any; // Replace 'any' with the actual type of post
}> = ({ post }) => {
  const { theme } = useAppTheme();
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const { goBackToList } = useContentFilterStore();

  // Content container styles that apply the layout
  const contentContainerStyles = {
    maxWidth: isMobile ? '100%' : isTablet ? '600px' : '55dvw',
    margin: '0 auto',
    padding: theme.spacing.m,
    borderRadius: theme.effects.roundedCorner4,
  };

  // Individual content styles
  const contentViewStyles = {
    padding: isMobile ? theme.spacing.m : theme.spacing.xl,
    margin: isMobile ? '0' : theme.spacing.l,
    width: '100%',
  };

  return (
    <Container style={contentContainerStyles}>
      <FluentButton
        variant='secondary'
        size='small'
        onClick={goBackToList}
        style={{
          marginBottom: theme.spacing.m,
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing.s1,
        }}
      >
        <FluentIcon iconName='ChevronLeft' size='xSmall' />
        Go Back
      </FluentButton>
      <BaseCard
        style={contentViewStyles}
        elevation='medium'
        interactive={false}
      >
        <Typography
          variant='h3'
          fontSize={theme.typography.fontSizes.xl}
          color={theme.palette.themePrimary}
          style={{ marginBottom: theme.spacing.s }}
        >
          {post.title}
        </Typography>
        {post.date && (
          <Typography
            variant='h5'
            fontSize={theme.typography.fontSizes.clamp4}
            color={theme.palette.themeTertiary}
            style={{
              marginBottom: theme.spacing.s,
              display: 'block',
            }}
          >
            {isDayjs(post.date)
              ? post.date.format('DD MMM, YYYY')
              : new Date(post.date)
                  .toLocaleDateString('en-GB', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })
                  .toLowerCase()}
          </Typography>
        )}
        <AuthorTagline
          author={post.author || 'Terence Waters'}
          tagline={post.tagline}
        />
        <Typography
          variant='p'
          style={{ lineHeight: '1.6' }}
          color={theme.palette.neutralPrimary}
          margin='1rem 0 2rem 0'
        >
          {post.description}
        </Typography>
      </BaseCard>
    </Container>
  );
};

export default ContentView;
