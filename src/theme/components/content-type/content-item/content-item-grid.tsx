import React from 'react';

import { useAppTheme } from '../../../ThemeProvider';
import { useIsMobile } from '../../../hooks/useMediaQuery';

interface ContentItem {
  image: string;
  title: string;
  date: string;
  id: string;
  description: string;
}

// Small Content Grid Item
interface SmallContentGridItemProps {
  handleClick: () => void;
  imgPostUrl?: string;
  imgDesc?: string;
  isLoading?: boolean;
  id: string;
  title: string;
  description: string;
}

// Large Content Grid Item
interface LargeContentGridItemProps {
  handleClick: () => void;
  imgPostUrl?: string;
  imgDesc?: string;
  id: string;
  isLoading?: boolean;
  date: Date;
  title: string;
  description: string;
}

// Content Square Grid Item
interface ContentSquareProps {
  handleClick: () => void;
  imgPostUrl?: string;
  imgDesc?: string;
  isLoading?: boolean;
  id: string;
  date: Date;
  title: string;
}

export const SmallContentGridItem: React.FC<SmallContentGridItemProps> = ({
  handleClick,
  imgPostUrl,
  imgDesc,
  isLoading,
  id,
  title,
  description,
}) => {
  const { fluentTheme } = useAppTheme();
  const isMobile = useIsMobile();

  const itemStyles: React.CSSProperties = {
    display: 'flex',
    textDecoration: 'none',
    color: 'inherit',
  };

  const imageContainerStyles: React.CSSProperties = {
    position: 'relative',
    width: !isMobile ? '140px' : '125px',
    height: !isMobile ? '85px' : '60px',
    marginLeft: fluentTheme.spacing.s1,
    marginRight: fluentTheme.spacing.s2,
    flexShrink: !isMobile ? 0 : 1,
  };

  const imageStyles: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };

  const contentStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
  };

  return (
    <div style={{ borderRadius: 0 }}>
      {isLoading ? (
        <div>Loading...</div> // Replace with your loading component
      ) : (
        <div>
          <div style={imageContainerStyles}>
            <img
              src={imgPostUrl || 'https://via.placeholder.com/640x480'}
              alt={imgDesc || 'Content image'}
              style={imageStyles}
            />
          </div>
          <div style={contentStyles}>
            <h4
              style={{
                margin: 0,
                textTransform: fluentTheme.typography.fonts.h4
                  .textTransform as React.CSSProperties['textTransform'],
              }}
            >
              {title}
            </h4>
            <h5
              style={{
                margin: 0,
                textTransform: fluentTheme.typography.fonts.h5
                  .textTransform as React.CSSProperties['textTransform'],
              }}
            >
              {description.slice(0, 50)}...
            </h5>
          </div>
        </div>
      )}
    </div>
  );
};

export const LargeContentGridItem: React.FC<LargeContentGridItemProps> = ({
  handleClick,
  imgPostUrl,
  imgDesc,
  isLoading,
  id,
  date,
  title,
  description,
}) => {
  const { fluentTheme } = useAppTheme();
  const isMobile = useIsMobile();

  const itemStyles: React.CSSProperties = {
    display: 'flex',
    textDecoration: 'none',
    color: 'inherit',
    borderRadius: 0,
    minHeight: '150px',
  };

  const imageContainerStyles: React.CSSProperties = {
    position: 'relative',
    width: isMobile ? '125px' : '175px',
    height: isMobile ? '85px' : '110px',
    marginRight: fluentTheme.spacing.s2,
    flexShrink: 0,
  };

  const imageStyles: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };

  const contentStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
  };

  const titleStyles: React.CSSProperties = {
    margin: 0,
    paddingBottom: isMobile ? fluentTheme.spacing.s1 : 0,
    textTransform: fluentTheme.typography.fonts.h4
      .textTransform as React.CSSProperties['textTransform'],
  };

  const dateStyles: React.CSSProperties = {
    marginBottom: '0.75rem',
    textTransform: fluentTheme.typography.fonts.h5
      .textTransform as React.CSSProperties['textTransform'],
  };

  const descriptionStyles: React.CSSProperties = {
    overflow: 'hidden',
    fontSize: '1rem',
    letterSpacing: '0.1px',
    lineHeight: 1.2,
    textOverflow: 'ellipsis',
    WebkitLineClamp: 3,
    lineClamp: 3,
    WebkitBoxOrient: 'vertical',
    display: '-webkit-box',
  };

  return (
    <div style={itemStyles}>
      {isLoading ? (
        <div>Loading...</div> // Replace with your loading component
      ) : (
        <div
          key={'link-' + id}
          // to={`post/${id}`}
          onClick={handleClick}
          style={{ display: 'flex', textDecoration: 'none', color: 'inherit' }}
        >
          <div style={imageContainerStyles}>
            <img
              src={imgPostUrl || 'https://via.placeholder.com/640x480'}
              alt={imgDesc || 'Content image'}
              style={imageStyles}
            />
          </div>
          <div style={contentStyles}>
            <h4 style={titleStyles}>{title}</h4>
            {!isMobile && <h5 style={dateStyles}>{date.toDateString()}</h5>}
            <p style={descriptionStyles}>{description}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export const ContentSquare: React.FC<ContentSquareProps> = ({
  handleClick,
  imgPostUrl,
  imgDesc,
  isLoading,
  id,
  date,
  title,
}) => {
  const { fluentTheme } = useAppTheme();

  const itemStyles: React.CSSProperties = {
    borderRadius: 0,
    width: '100%',
  };

  const imageContainerStyles: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    height: '150px',
    padding: fluentTheme.spacing.s2,
  };

  const imageStyles: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };

  const contentStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const titleStyles: React.CSSProperties = {
    marginTop: fluentTheme.spacing.s2,
    fontSize: '1.25rem',
    textTransform: fluentTheme.typography.fonts.h4
      .textTransform as React.CSSProperties['textTransform'],
    textAlign: 'center',
  };

  const dateStyles: React.CSSProperties = {
    fontSize: '1rem',
    textTransform: fluentTheme.typography.fonts.h5
      .textTransform as React.CSSProperties['textTransform'],
    textAlign: 'center',
  };

  return (
    <div style={itemStyles}>
      {isLoading ? (
        <div>Loading...</div> // Replace with your loading component
      ) : (
        <div
          key={'Link-' + id}
          style={{ textDecoration: 'none', width: '100%' }}
          onClick={handleClick}
        >
          <div style={imageContainerStyles}>
            <img
              src={imgPostUrl || 'https://via.placeholder.com/640x480'}
              alt={imgDesc || 'Blog post image filler'}
              style={imageStyles}
            />
          </div>
          <div style={contentStyles}>
            <h4 style={titleStyles}>{title}</h4>
            <h5 style={dateStyles}>{date.toDateString()}</h5>
          </div>
        </div>
      )}
    </div>
  );
};


export const ContentItemGrid: React.FC<{
  posts: ContentItem[];
  onPostClick: (id: string) => void;
  variant?: 'small' | 'large' | 'square';
}> = ({ posts, onPostClick, variant = 'small' }) => {
  const ContentItem = React.useMemo(() => {
    switch (variant) {
      case 'small':
        return SmallContentGridItem;
      case 'large':
        return LargeContentGridItem;
      case 'square':
        return ContentSquare;
      default:
        return SmallContentGridItem;
    }
  }, [variant]);

  return (
    <div className='content-grid content-cards'>
      {posts.map((post) => (
        <ContentItem
          key={post.id}
          id={post.id}
          title={post.title}
          description={post.description}
          imgPostUrl={post.image}
          date={new Date(post.date)}
          handleClick={() => onPostClick(post.id)}
        />
      ))}
    </div>
  );
};
