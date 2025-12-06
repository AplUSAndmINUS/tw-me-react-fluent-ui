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
import { useContentFormatDetection } from '../../hooks/useContentFormatDetection';
import { ContentItem } from '../../../pages/unified-content-page/unified-content-page';
import {
  getNavigationInfo,
  getListButtonText,
  getBasePath,
} from '../../../utils/contentNavigation';
import {
  // debugAuthorResolution,
  resolveAuthorName,
} from '../../../utils/authorUtils';
import {
  createBlogTypographyStyles,
  createContentContainerStyles,
} from '../../utils/blogTypography';

/**
 * Content rendering approach:
 * - Markdown: Uses ReactMarkdown library
 * - MDX: Uses MDXProvider and dynamic compilation
 * - HTML: Uses DOMPurify + dangerouslySetInnerHTML
 * - Text: Rendered as plain text
 *
 * Format is auto-detected if not explicitly provided
 */

// Implementation of MDX component handler
// This hook compiles MDX content to React components
const useMDXComponent = (mdxContent: string) => {
  const [Component, setComponent] = React.useState<React.ComponentType | null>(
    null
  );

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
}> = ({ content, format, style, className }) => {
  const { theme } = useAppTheme();
  const blogStyles = createBlogTypographyStyles(theme);

  const baseStyles: React.CSSProperties = {
    lineHeight: '1.6',
    ...createContentContainerStyles(theme),
    ...style,
  };

  // Auto-detect the content format if not explicitly specified
  const detectedFormat = useContentFormatDetection(content);

  // Use explicitly provided format or detected format
  // This is a critical part - ensure format is only used if explicitly provided
  const contentFormat = format || detectedFormat;

  // Enhanced logging for debugging content format issues
  React.useEffect(() => {
    // Log debug information about content format
    /* DEBUG LOGS - Commented out to reduce console noise
    console.log(
      `[ContentRenderer] Content format decision:
      - Explicitly provided format: ${format || 'none'}
      - Auto-detected format: ${detectedFormat}
      - Final format being used: ${contentFormat}
      - Content type check: ${typeof content}
      - Content length: ${content?.length || 0} characters
      `
    );

    if (content) {
      console.log(
        `[ContentRenderer] Content preview: "${content.slice(0, 100)}..."`
      );
    }

    // For HTML content specifically, log sanitized output
    if (contentFormat === 'html') {
      const sanitized = DOMPurify.sanitize(content || '');
      console.log(
        `[ContentRenderer] Sanitized HTML: "${sanitized.slice(0, 100)}..."`
      );

      // Additional debug for HTML content
      console.log(`[ContentRenderer] HTML content characteristics:
        - Original contains < character: ${(content || '').includes('<')}
        - Original contains > character: ${(content || '').includes('>')}
        - Original contains <p> tag: ${(content || '').includes('<p>')}
        - Original contains <div> tag: ${(content || '').includes('<div>')}
      `);
    }
    */
  }, [format, detectedFormat, contentFormat, content]);

  // Always call React hooks at the top level, even if we don't always use the result
  const MDXContentComponent = useMDXComponent(content);

  // Create CSS styles for blog typography that can be applied to rendered content
  const createBlogTypographyCSS = React.useCallback(() => {
    const styles = `
      .blog-content h1 {
        font-family: ${blogStyles.h1.fontFamily};
        font-size: ${blogStyles.h1.fontSize};
        font-weight: ${blogStyles.h1.fontWeight};
        line-height: ${blogStyles.h1.lineHeight};
        color: ${blogStyles.h1.color};
        margin-top: ${blogStyles.h1.marginTop};
        margin-bottom: ${blogStyles.h1.marginBottom};
        font-variation-settings: ${blogStyles.h1.fontVariationSettings};
        letter-spacing: ${blogStyles.h1.letterSpacing};
      }
      
      .blog-content h2 {
        font-family: ${blogStyles.h2.fontFamily};
        font-size: ${blogStyles.h2.fontSize};
        font-weight: ${blogStyles.h2.fontWeight};
        line-height: ${blogStyles.h2.lineHeight};
        color: ${blogStyles.h2.color};
        margin-top: ${blogStyles.h2.marginTop};
        margin-bottom: ${blogStyles.h2.marginBottom};
        font-variation-settings: ${blogStyles.h2.fontVariationSettings};
        letter-spacing: ${blogStyles.h2.letterSpacing};
        text-shadow: none;
      }
      
      .blog-content h3 {
        font-family: ${blogStyles.h3.fontFamily};
        font-size: ${blogStyles.h3.fontSize};
        font-weight: ${blogStyles.h3.fontWeight};
        line-height: ${blogStyles.h3.lineHeight};
        color: ${blogStyles.h3.color};
        margin-top: ${blogStyles.h3.marginTop};
        margin-bottom: ${blogStyles.h3.marginBottom};
        font-variation-settings: ${blogStyles.h3.fontVariationSettings};
        letter-spacing: ${blogStyles.h3.letterSpacing};
      }
      
      .blog-content h4 {
        font-family: ${blogStyles.h4.fontFamily};
        font-size: ${blogStyles.h4.fontSize};
        font-weight: ${blogStyles.h4.fontWeight};
        line-height: ${blogStyles.h4.lineHeight};
        color: ${blogStyles.h4.color};
        margin-top: ${blogStyles.h4.marginTop};
        margin-bottom: ${blogStyles.h4.marginBottom};
        font-variation-settings: ${blogStyles.h4.fontVariationSettings};
        letter-spacing: ${blogStyles.h4.letterSpacing};
      }
      
      .blog-content h5 {
        font-family: ${blogStyles.h5.fontFamily};
        font-size: ${blogStyles.h5.fontSize};
        font-weight: ${blogStyles.h5.fontWeight};
        line-height: ${blogStyles.h5.lineHeight};
        color: ${blogStyles.h5.color};
        margin-top: ${blogStyles.h5.marginTop};
        margin-bottom: ${blogStyles.h5.marginBottom};
        font-variation-settings: ${blogStyles.h5.fontVariationSettings};
        letter-spacing: ${blogStyles.h5.letterSpacing};
      }
      
      .blog-content h6 {
        font-family: ${blogStyles.h6.fontFamily};
        font-size: ${blogStyles.h6.fontSize};
        font-weight: ${blogStyles.h6.fontWeight};
        line-height: ${blogStyles.h6.lineHeight};
        color: ${blogStyles.h6.color};
        margin-top: ${blogStyles.h6.marginTop};
        margin-bottom: ${blogStyles.h6.marginBottom};
        font-variation-settings: ${blogStyles.h6.fontVariationSettings};
        letter-spacing: ${blogStyles.h6.letterSpacing};
        text-transform: ${blogStyles.h6.textTransform};
      }
      
      .blog-content p {
        font-family: ${blogStyles.paragraph.fontFamily};
        font-size: ${blogStyles.paragraph.fontSize};
        font-weight: ${blogStyles.paragraph.fontWeight};
        line-height: ${blogStyles.paragraph.lineHeight};
        color: ${blogStyles.paragraph.color};
        margin-bottom: ${blogStyles.paragraph.marginBottom};
        font-variation-settings: ${blogStyles.paragraph.fontVariationSettings};
        letter-spacing: ${blogStyles.paragraph.letterSpacing};
      }
      
      .blog-content blockquote {
        font-family: ${blogStyles.blockquote.fontFamily};
        font-size: ${blogStyles.blockquote.fontSize};
        font-weight: ${blogStyles.blockquote.fontWeight};
        line-height: ${blogStyles.blockquote.lineHeight};
        color: ${blogStyles.blockquote.color};
        margin-top: ${blogStyles.blockquote.marginTop};
        margin-bottom: ${blogStyles.blockquote.marginBottom};
        margin-left: ${blogStyles.blockquote.marginLeft};
        padding-left: ${blogStyles.blockquote.paddingLeft};
        border-left: ${blogStyles.blockquote.borderLeft};
        font-style: ${blogStyles.blockquote.fontStyle};
        font-variation-settings: ${blogStyles.blockquote.fontVariationSettings};
      }
      
      .blog-content code {
        font-family: ${blogStyles.code.fontFamily};
        font-size: ${blogStyles.code.fontSize};
        font-weight: ${blogStyles.code.fontWeight};
        line-height: ${blogStyles.code.lineHeight};
        color: ${blogStyles.code.color};
        background-color: ${blogStyles.code.backgroundColor};
        padding: ${blogStyles.code.padding};
        border-radius: ${blogStyles.code.borderRadius};
        border: ${blogStyles.code.border};
      }
      
      .blog-content pre {
        font-family: ${blogStyles.pre.fontFamily};
        font-size: ${blogStyles.pre.fontSize};
        font-weight: ${blogStyles.pre.fontWeight};
        line-height: ${blogStyles.pre.lineHeight};
        color: ${blogStyles.pre.color};
        background-color: ${blogStyles.pre.backgroundColor};
        padding: ${blogStyles.pre.padding};
        border-radius: ${blogStyles.pre.borderRadius};
        border: ${blogStyles.pre.border};
        overflow: ${blogStyles.pre.overflow};
        margin-top: ${blogStyles.pre.marginTop};
        margin-bottom: ${blogStyles.pre.marginBottom};
      }
      
      .blog-content pre code {
        background-color: transparent;
        padding: 0;
        border: none;
        border-radius: 0;
      }
      
      .blog-content ul, .blog-content ol {
        font-family: ${blogStyles.list.fontFamily};
        font-size: ${blogStyles.list.fontSize};
        font-weight: ${blogStyles.list.fontWeight};
        line-height: ${blogStyles.list.lineHeight};
        color: ${blogStyles.list.color};
        margin-bottom: ${blogStyles.list.marginBottom};
        padding-left: ${blogStyles.list.paddingLeft};
        font-variation-settings: ${blogStyles.list.fontVariationSettings};
      }
      
      .blog-content li {
        margin-bottom: ${blogStyles.listItem.marginBottom};
      }
      
      .blog-content a {
        color: ${blogStyles.link.color};
        text-decoration: ${blogStyles.link.textDecoration};
        font-weight: ${blogStyles.link.fontWeight};
        transition: ${blogStyles.link.transition};
      }
      
      .blog-content a:hover {
        color: ${theme.semanticColors.linkHovered};
        text-decoration: none;
      }
      
      .blog-content a:visited {
        color: ${theme.palette.neutralSecondary};
      }
      
      .blog-content strong, .blog-content b {
        font-weight: ${blogStyles.strong.fontWeight};
        font-variation-settings: ${blogStyles.strong.fontVariationSettings};
      }
      
      .blog-content em, .blog-content i {
        font-style: ${blogStyles.em.fontStyle};
        font-variation-settings: ${blogStyles.em.fontVariationSettings};
      }
      
      .blog-content img {
        max-width: 100%;
        height: auto;
        border-radius: ${theme.borderRadius.m};
        margin: ${theme.spacing.m} 0;
        box-shadow: ${theme.shadows.s};
      }
      
      .blog-content hr {
        border: none;
        height: 1px;
        background-color: ${theme.palette.neutralTertiaryAlt};
        margin: ${theme.spacing.xl} 0;
      }
      
      .blog-content table {
        width: 100%;
        border-collapse: collapse;
        margin: ${theme.spacing.m} 0;
        font-family: ${blogStyles.paragraph.fontFamily};
        font-size: ${blogStyles.paragraph.fontSize};
        line-height: ${blogStyles.paragraph.lineHeight};
      }
      
      .blog-content th, .blog-content td {
        padding: ${theme.spacing.s} ${theme.spacing.m};
        border: 1px solid ${theme.palette.neutralTertiaryAlt};
        text-align: left;
      }
      
      .blog-content th {
        background-color: ${theme.palette.neutralLighter};
        font-weight: ${blogStyles.strong.fontWeight};
      }
    `;
    return styles;
  }, [blogStyles, theme]);
  // Inject styles for this content
  React.useEffect(() => {
    const styleId = 'blog-typography-styles';
    let styleElement = document.getElementById(styleId) as HTMLStyleElement;

    if (!styleElement) {
      styleElement = document.createElement('style');
      styleElement.id = styleId;
      document.head.appendChild(styleElement);
    }

    styleElement.textContent = createBlogTypographyCSS();

    return () => {
      // Don't remove on cleanup as other components might be using it
    };
  }, [createBlogTypographyCSS, theme]); // Re-inject when theme changes

  // We don't need the HTML parser state anymore since we're using dangerouslySetInnerHTML directly

  switch (contentFormat) {
    case 'markdown':
      try {
        return (
          <div
            style={baseStyles}
            className={`blog-content markdown-content ${className || ''}`}
          >
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        );
      } catch (error) {
        console.error(
          '[ContentRenderer] Error rendering Markdown content:',
          error
        );
        // Fallback to plain text if Markdown rendering fails
        return (
          <div
            style={{ ...baseStyles, whiteSpace: 'pre-wrap' }}
            className={`blog-content markdown-content-fallback ${className || ''}`}
          >
            {content}
          </div>
        );
      }
    case 'mdx': {
      try {
        return (
          <div
            style={baseStyles}
            className={`blog-content mdx-content ${className || ''}`}
          >
            <MDXProvider>
              {MDXContentComponent && <MDXContentComponent />}
            </MDXProvider>
          </div>
        );
      } catch (error) {
        console.error('[ContentRenderer] Error rendering MDX content:', error);
        // Fallback to markdown if MDX rendering fails
        return (
          <div
            style={baseStyles}
            className={`blog-content mdx-content-fallback ${className || ''}`}
          >
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        );
      }
    }
    case 'html': {
      // Ensure we're working with a string
      const htmlContent = typeof content === 'string' ? content : '';

      /* DEBUG LOG - Commented out to reduce console noise
      console.log(
        '[ContentRenderer] Processing HTML content:',
        htmlContent.slice(0, 100)
      );
      */

      // Sanitize the HTML for security but keep all safe tags and attributes
      const sanitizedContent = DOMPurify.sanitize(htmlContent, {
        ADD_ATTR: ['target', 'rel', 'class', 'id', 'style'], // Allow common attributes
        FORBID_TAGS: ['script', 'iframe'], // Block only dangerous tags
        FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover'], // Block event handlers
        USE_PROFILES: { html: true }, // Use the HTML profile (more permissive)
      });

      // If sanitizing removed everything meaningful, it might not be valid HTML
      const strippedHtml = sanitizedContent.replace(/<[^>]*>/g, '').trim();
      const hasActualContent = strippedHtml.length > 0;

      /* DEBUG LOG - Commented out to reduce console noise
      console.log(`[ContentRenderer] HTML rendering: 
        - Original content length: ${htmlContent.length} chars
        - Sanitized content length: ${sanitizedContent.length} chars
        - Content without HTML tags: ${strippedHtml.length} chars
        - Sample of sanitized HTML: ${sanitizedContent.slice(0, 100)}
      `);
      */

      // Check if we actually have HTML tags after sanitization
      // const hasHtmlTags = sanitizedContent !== strippedHtml;
      /* DEBUG LOG - Commented out to reduce console noise
      if (!hasHtmlTags) {
        console.log(
          '[ContentRenderer] Warning: No HTML tags found after sanitization'
        );
      }
      */

      // If after sanitization we've lost all HTML tags, something might be wrong
      // In this case, we'll force a warning but still try to render the sanitized content
      if (sanitizedContent.indexOf('<') === -1) {
        console.warn(
          '[ContentRenderer] Critical warning: All HTML tags were removed during sanitization!'
        );
      }

      // We need to decide whether to use dangerouslySetInnerHTML or render fallback content
      // We can't do both in the same div (that's what's causing the error)
      if (hasActualContent) {
        return (
          <div
            style={{ ...baseStyles, wordBreak: 'break-word' }}
            className={`blog-content html-content ${className || ''}`}
            dangerouslySetInnerHTML={{ __html: sanitizedContent }}
          />
        );
      } else {
        // Fallback when there's no actual content
        return (
          <div
            style={{ ...baseStyles, wordBreak: 'break-word' }}
            className={`blog-content html-content ${className || ''}`}
          >
            <p>No HTML content to display</p>
          </div>
        );
      }
    }
    case 'text':
    default:
      // For plain text, preserve whitespace and line breaks
      return (
        <div
          style={{ ...baseStyles, whiteSpace: 'pre-wrap' }}
          className={`blog-content text-content ${className || ''}`}
        >
          {content}
        </div>
      );
  }
};

export interface ContentViewProps {
  post: any; // Replace 'any' with the actual type of post
  contentType?: string;
  allPosts?: ContentItem[];
  format?: 'markdown' | 'mdx' | 'html' | 'text'; // Content format specification (optional - will auto-detect if not provided)
}

export const ContentView: React.FC<ContentViewProps> = ({
  post,
  contentType = '',
  allPosts = [],
  format, // Don't set a default - let auto-detection work
}) => {
  // Debug log the props passed to ContentView
  React.useEffect(() => {
    /* DEBUG LOG - Commented out to reduce console noise
    console.log('[ContentView] Props received:', {
      postId: post?.id,
      contentType,
      format,
      contentPreview: post?.content?.slice(0, 50),
    });
    */
  }, [post, contentType, format]);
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
    maxWidth: isMobile ? '100%' : isTablet ? '700px' : '1000px',
    margin: '0 auto',
    padding: theme.spacing.m,
    borderRadius: theme.effects.roundedCorner4,
  };

  // Individual content styles
  const contentViewStyles = {
    padding: isMobile ? theme.spacing.m : theme.spacing.xl,
    margin: isMobile ? '0' : theme.spacing.l,
    width: '100%',
    // For non-mobile devices, set a max height and enable scrolling within the card
    ...(isMobile ? {} : {
      maxHeight: 'calc(100vh - 8rem)', // Leave space for navigation buttons
      overflowY: 'auto' as const,
      display: 'flex',
      flexDirection: 'column' as const,
    }),
  };

  // Blog-specific typography styles for better readability
  const blogStyles = createBlogTypographyStyles(theme);

  /* DEBUG LOGS - Commented out to reduce console noise
  console.log('[ContentView] Rendering post:', post);

  // Add debugging for author resolution
  console.log(
    '[ContentView] Author resolution debug:',
    debugAuthorResolution(post)
  );
  */

  return (
    <Container style={contentContainerStyles}>
      <BaseCard
        style={contentViewStyles}
        elevation='medium'
        interactive={false}
        padding={isMobile ? theme.spacing.m : theme.spacing.xl}
      >
        {/* Header content that should always be visible */}
        <div style={{ flexShrink: 0 }}>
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
            author={resolveAuthorName(post)}
            tagline={post.tagline}
          />
          {post.description && (
            <>
              <Typography
                variant='p'
                fontSize={theme.typography.fontFamilies.base}
                color={theme.palette.neutralSecondary}
              >
                {post.description}
              </Typography>
              <hr />
            </>
          )}
        </div>
        
        {/* Scrollable content area for non-mobile devices */}
        <div 
          style={{
            ...(isMobile ? {} : {
              flex: 1,
              overflowY: 'auto',
              minHeight: 0, // Allow shrinking
            })
          }}
        >
          <ContentRenderer
            content={post.content}
            format={format} // Only pass the format if explicitly provided
            style={{
              color: theme.palette.neutralPrimary,
              margin: isMobile ? '0 0 1rem 0' : '1rem 0',
              fontFamily: theme.typography.fontFamilies.base,
            }}
          />
        </div>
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
