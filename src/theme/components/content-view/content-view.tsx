import React from 'react';
import { isDayjs } from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { MDXProvider } from '@mdx-js/react';
import ReactMarkdown from 'react-markdown';
import DOMPurify from 'dompurify';

import { BaseCard } from '../card/base-card/base-card';
import { useAppTheme } from '../../hooks/useAppTheme';
import { Container } from '../../layouts/Container';
import { Typography } from '../typography/typography';
import { AuthorTagline } from '../author-tagline/author-tagline';
import { FluentButton } from '../button/button';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { useContentFilterStore } from '../../../store/store-specs/contentFilterStore';
import { useIsMobile, useIsTablet } from '../../hooks/useMediaQuery';
import { ContentItem } from '../../../pages/unified-content-page/unified-content-page';
import {
  getNavigationInfo,
  getListButtonText,
  getBasePath,
} from '../../../utils/contentNavigation';

// Use dynamic import for html-react-parser
// @ts-ignore - will be imported dynamically
const parse = async (content: string) => {
  try {
    const htmlReactParser = await import('html-react-parser');
    return htmlReactParser.default(content);
  } catch (error) {
    console.error('Error parsing HTML:', error);
    return content; // Fallback to plain text if parsing fails
  }
};

// Implementation of MDX component handler
// This hook compiles MDX content to React components
const useMDXComponent = (mdxContent: string) => {
  const [Component, setComponent] = React.useState<React.ComponentType | null>(null);

  React.useEffect(() => {
    // Compile the MDX content
    const compileAndSetComponent = async () => {
      if (!mdxContent) {
        setComponent(() => () => null);
        return;
      }

      try {
        // Use the MDX compiler to transform the MDX string to a component
        const { compile } = await import('@mdx-js/mdx');

        // Create a string that exports the MDX as a React component
        const code = String(
          await compile(mdxContent, {
            outputFormat: 'function-body',
            development: process.env.NODE_ENV !== 'production',
          })
        );

        // Create a function that returns the MDX component
        // eslint-disable-next-line no-new-func, @typescript-eslint/no-implied-eval
        const fn = new Function(
          'React',
          'MDXProvider',
          `${code}; return MDXContent;`
        );

        // Create the component
        const MDXComponent = fn(React, MDXProvider);
        setComponent(() => MDXComponent);
      } catch (error) {
        console.error('Error compiling MDX:', error);

        // Fallback to ReactMarkdown if compilation fails
        setComponent(() => () => <ReactMarkdown>{mdxContent}</ReactMarkdown>);
      }
    };

    compileAndSetComponent();
  }, [mdxContent]);

  // Return a component that renders either the compiled MDX or a loading state
  return Component || (() => <div>Loading MDX content...</div>);
};

// ContentRenderer component to handle different content formats
const ContentRenderer: React.FC<{
  content: string;
  format?: 'markdown' | 'mdx' | 'html' | 'text';
  style?: React.CSSProperties;
  className?: string;
}> = ({ content, format = 'text', style, className }) => {
  const baseStyles: React.CSSProperties = {
    lineHeight: '1.6',
    ...style,
  };

  // Always call React hooks at the top level, even if we don't always use the result
  const MDXContentComponent = useMDXComponent(content);

  // State for HTML parsing - defined at the top level to avoid conditional hook calls
  const [parsedContent, setParsedContent] = React.useState<
    string | React.ReactElement | React.ReactNode
  >(content);

  // Effect for HTML parsing - defined at the top level to avoid conditional hook calls
  React.useEffect(() => {
    if (format === 'html') {
      // Sanitize and parse HTML content
      const sanitizedContent = DOMPurify.sanitize(content);
      parse(sanitizedContent).then((result) => {
        setParsedContent(result);
      });
    }
  }, [content, format]);

  switch (format) {
    case 'markdown':
      return (
        <div style={baseStyles} className={className}>
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      );
    case 'mdx': {
      return (
        <div style={baseStyles} className={className}>
          <MDXProvider>
            {MDXContentComponent && <MDXContentComponent />}
          </MDXProvider>
        </div>
      );
    }
    case 'html': {
      return (
        <div style={baseStyles} className={className}>
          {/* Content is sanitized with DOMPurify before parsing */}
          {parsedContent}
        </div>
      );
    }
    case 'text':
    default:
      return (
        <div style={baseStyles} className={className}>
          {content}
        </div>
      );
  }
};

export interface ContentViewProps {
  post: any; // Replace 'any' with the actual type of post
  contentType?: string;
  allPosts?: ContentItem[];
  format?: 'markdown' | 'mdx' | 'html' | 'text'; // Content format specification
}

export const ContentView: React.FC<ContentViewProps> = ({
  post,
  contentType = '',
  allPosts = [],
  format = 'text', // Default to plain text for backward compatibility
}) => {
  const { theme } = useAppTheme();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const { goBackToList } = useContentFilterStore();

  // Get navigation information
  const navigationInfo = getNavigationInfo(allPosts, post.id);
  const listButtonText = getListButtonText(contentType);
  const basePath = getBasePath(contentType);

  // Navigation handlers
  const handlePreviousPost = () => {
    if (navigationInfo.previousPost) {
      navigate(`${basePath}/${navigationInfo.previousPost.id}`);
    }
  };

  const handleNextPost = () => {
    if (navigationInfo.nextPost) {
      navigate(`${basePath}/${navigationInfo.nextPost.id}`);
    }
  };

  const handleBackToList = () => {
    goBackToList(navigate);
  };

  // No duplicate useMDXComponent declaration needed here

  // Content container styles that apply the layout
  const contentContainerStyles = {
    maxWidth: isMobile ? '100%' : isTablet ? '600px' : '58dvw',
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
      <BaseCard
        style={contentViewStyles}
        elevation='medium'
        interactive={false}
        padding={isMobile ? theme.spacing.m : theme.spacing.xl}
      >
        <Typography
          variant='h2'
          fontSize={theme.typography.fontSizes.xl}
          color={theme.palette.themePrimary}
          style={{
            marginTop: isMobile ? theme.spacing.m : theme.spacing.s,
            marginBottom: isMobile ? theme.spacing.xxs : theme.spacing.s2,
          }}
        >
          {post.title}
        </Typography>
        {post.date && (
          <Typography
            variant='h5'
            fontSize={theme.typography.fontSizes.clamp4}
            color={theme.palette.themeTertiary}
            style={{
              marginBottom: isMobile ? 0 : theme.spacing.s,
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
          isMobile={isMobile}
          author={
            post.displayName ||
            post.authorDisplayName ||
            post.author ||
            'Terence Waters'
          }
          tagline={post.tagline}
        />
        <ContentRenderer
          content={post.description}
          format={format}
          style={{
            color: theme.palette.neutralPrimary,
            margin: isMobile ? '0 0 1rem 0' : '1rem 0',
            fontFamily: theme.typography.fontFamilies.base,
          }}
        />
      </BaseCard>
      <Container
        padding={
          isMobile
            ? '1rem 0'
            : `0 calc(${theme.spacing.xl} + ${theme.spacing.l})`
        }
      >
        <Container
          display='flex'
          flexDirection='row'
          justifyContent='space-between'
          alignItems='center'
          gap={theme.spacing.m}
          padding={isMobile ? '0' : `0 ${theme.spacing.xl} ${theme.spacing.l}`}
        >
          {/* Previous and Next buttons container */}
          <Container
            display='flex'
            gap={theme.spacing.s}
            justifyContent='flex-start'
            alignItems='center'
          >
            {navigationInfo.hasPrevious && (
              <FluentButton
                variant='secondary'
                size='small'
                onClick={handlePreviousPost}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: theme.spacing.s1,
                }}
              >
                <FluentIcon
                  iconName='ChevronLeft'
                  size='small'
                  color={theme.isInverted ? 'black' : 'white'}
                />
                <Typography
                  variant='h5'
                  fontSize={theme.typography.fontSizes.clamp4}
                  color={theme.semanticColors.bodyBackground}
                  padding='0.5rem'
                >
                  go back
                </Typography>
              </FluentButton>
            )}

            {navigationInfo.hasNext && (
              <FluentButton
                variant='secondary'
                size='small'
                onClick={handleNextPost}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: theme.spacing.s1,
                }}
              >
                <Typography
                  variant='h5'
                  fontSize={theme.typography.fontSizes.clamp4}
                  color={theme.semanticColors.bodyBackground}
                  padding='0.5rem'
                >
                  next entry
                </Typography>
                <FluentIcon
                  iconName='ChevronRight'
                  size='small'
                  color={theme.isInverted ? 'black' : 'white'}
                />
              </FluentButton>
            )}
          </Container>

          {/* Back to list button */}
          <FluentButton
            variant='secondary'
            size='small'
            onClick={handleBackToList}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: theme.spacing.s1,
              margin: '0 auto',
              minWidth: isMobile ? '150px' : '200px',
            }}
          >
            <Typography
              variant='h5'
              fontSize={theme.typography.fontSizes.clamp4}
              color={theme.semanticColors.bodyBackground}
              padding='0.5rem'
            >
              {listButtonText}
            </Typography>
          </FluentButton>
        </Container>
      </Container>
    </Container>
  );
};

export default ContentView;
