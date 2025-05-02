import React from 'react';

interface ContentAreaProps {
  children: React.ReactNode;
  position: 'left' | 'right';
  orientation: 'portrait' | 'landscape' | 'square' | 'mobile-landscape' | 'tablet-portrait' | 'large-portrait';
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

  const getPadding = () => {
    if (orientation === 'portrait') {
      return isHomePage
        ? { padding: 0 }
        : position === 'left'
          ? { padding: '0 0 1rem 0' }
          : { padding: '0 0 2rem 0' };
    }
    if (orientation === 'mobile-landscape') {
      const shouldAddTopPadding =
        !isHomePage &&
        ((layoutPreference === 'right-handed' &&
          readingDirection === 'ltr' &&
          position === 'right') ||
          (layoutPreference === 'left-handed' &&
            readingDirection === 'ltr' &&
            position === 'right') ||
          (layoutPreference === 'right-handed' &&
            readingDirection === 'rtl' &&
            position === 'right') ||
          (layoutPreference === 'left-handed' &&
            readingDirection === 'rtl' &&
            position === 'right'));

      return {
        paddingTop: shouldAddTopPadding ? '5rem' : 0,
        paddingBottom: '2rem',
      };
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
        height: orientation === 'portrait' ? 'auto' : 'min(100vh, 800px)',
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
