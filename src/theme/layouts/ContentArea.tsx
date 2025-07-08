import React from 'react';

interface ContentAreaProps {
  children: React.ReactNode;
  position: 'left' | 'right';
  orientation:
    | 'portrait'
    | 'landscape'
    | 'square'
    | 'mobile-landscape'
    | 'tablet-portrait'
    | 'large-portrait';
  isHomePage: boolean;
  readingDirection: 'ltr' | 'rtl';
  isEntering: boolean;
  layoutPreference: 'left-handed' | 'right-handed';
  nested?: boolean;
  style?: React.CSSProperties;
}

export const ContentArea: React.FC<ContentAreaProps> = ({
  children,
  position,
  orientation,
  isHomePage,
  readingDirection,
  isEntering,
  layoutPreference,
  nested,
  style,
}) => {
  // Check if children contain ImageCard component by ID
  const hasCardImage = React.Children.toArray(children).some(
    (child) =>
      React.isValidElement(child) && (child.props as any)?.id === 'imageCard'
  );

  const getPlaceItems = () => {
    if (orientation === 'portrait') {
      return isHomePage ? 'end center' : 'start center';
    }
    if (orientation === 'mobile-landscape' && isHomePage) {
      return 'center';
    }
    return 'center';
  };

  const getTransform = () => {
    if (orientation === 'mobile-landscape' && isHomePage) {
      return position === 'left' ? 'scale(0.9)' : 'scale(0.85)';
    }
    return 'none';
  };

  const getPadding = (): React.CSSProperties => {
    if (orientation === 'portrait') {
      return isHomePage
        ? { padding: 0 }
        : position === 'left'
          ? { padding: '0 0 1rem 0' }
          : {
              padding: '0 1rem 2rem 1rem', // Add horizontal padding for text content
              maxWidth: '100%',
              boxSizing: 'border-box' as const,
            };
    } else if (orientation === 'tablet-portrait') {
      return !isHomePage ? { padding: '1rem 0.1rem' } : {};
    }
    return {};
  };

  return (
    <div
      className={`viewport-${position}`}
      style={{
        ...(nested ? { padding: 0 } : {}),
        ...(isEntering
          ? {
              animation: 'fadeIn 0.3s ease-in-out',
              animationFillMode: 'forwards',
            }
          : {}),
        textAlign: isHomePage
          ? 'center'
          : readingDirection === 'rtl'
            ? 'right'
            : 'left',
        display: 'grid',
        placeItems: getPlaceItems(),
        maxWidth: '100%',
        width: '100%',
        // Ensure content never overflows horizontally
        minWidth: 0, // Allow flex shrinking
        wordWrap: 'break-word',
        overflowWrap: 'break-word',
        hyphens: 'auto',
        height:
          orientation === 'portrait'
            ? 'auto'
            : orientation === 'mobile-landscape'
              ? '95dvh'
              : orientation === 'square'
                ? 'min(100vh, 700px)'
                : orientation === 'large-portrait'
                  ? 'min(100vh, 1100px)'
                  : 'min(100vh, 900px)',
        overflowY: hasCardImage
          ? 'clip'
          : orientation === 'portrait' ||
              (orientation === 'mobile-landscape' && isHomePage)
            ? 'clip'
            : 'auto',
        overflowX: 'clip',
        transform: getTransform(),
        ...getPadding(),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
