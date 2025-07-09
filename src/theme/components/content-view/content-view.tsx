import React from 'react';

import { BaseCard } from '../card/base-card/base-card';
import { useAppTheme } from '../../hooks/useAppTheme';
import { Container } from '../../layouts/Container';
import { Typography } from '../typography/typography';
import { useIsMobile, useIsTablet } from '../../hooks/useMediaQuery';

export const ContentView: React.FC<{
  post: any; // Replace 'any' with the actual type of post
}> = ({ post }) => {
  const { theme } = useAppTheme();
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  
  // Content container styles that apply the layout
  const contentContainerStyles = {
    maxWidth: isMobile ? '100%' : isTablet ? '600px' : '60dvw',
    margin: '0 auto',
    padding: theme.spacing.m,
    borderRadius: theme.effects.roundedCorner4,
  };

  // Individual content styles
  const contentViewStyles = {
    padding: isMobile ? theme.spacing.m : theme.spacing.l,
    margin: isMobile? '0' : theme.spacing.l,
    width: '100%',
  };

  return (
    <Container style={contentContainerStyles}>
      <BaseCard
        style={contentViewStyles}
        elevation='medium'
        interactive={false}
      >
        <Typography variant='h3' style={{ marginBottom: theme.spacing.m }}>
          {post.title}
        </Typography>
        {post.date && (
          <Typography
            variant='caption'
            style={{
              color: theme.palette.neutralSecondary,
              marginBottom: theme.spacing.m,
              display: 'block',
            }}
          >
            {new Date(post.date).toLocaleDateString()}
          </Typography>
        )}
        {post.imageUrl && (
          <img
            src={post.imageUrl}
            alt={post.imageAlt || post.title}
            style={{
              width: '100%',
              height: 'auto',
              borderRadius: theme.effects.roundedCorner4,
              marginBottom: theme.spacing.m,
            }}
          />
        )}
        <Typography variant='p' style={{ lineHeight: '1.6' }}>
          {post.description}
        </Typography>
      </BaseCard>
    </Container>
  );
};

export default ContentView;
