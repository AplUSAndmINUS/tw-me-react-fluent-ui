import React from 'react';
import { mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../ThemeProvider';
import { useIsMobile } from '../../../hooks/useMediaQuery';
import { useMobileScroll } from '../../../hooks/useMobileScroll';
import useIsTextColorLight from '../../../hooks/useIsTextColorLight';
import LineSpinner from '../../loading-spinner/loading-spinner';

interface ImageCardProps {
  altText?: string;
  image?: string;
  imageText?: string;
}

export const ImageCard: React.FC<ImageCardProps> = ({
  altText,
  image,
  imageText,
}) => {
  const { theme } = useAppTheme();
  const isMobile = useIsMobile();
  const isScrolledPast = useMobileScroll();
  const { isLoading, isLight } = useIsTextColorLight(
    image ||
      'https://images.rawpixel.com/image_1100/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3JtMTExLWJiLTctam9iNTk3LmpwZw.jpg'
  );

  const cardClass = mergeStyles({
    position: 'relative',
    overflow: 'hidden',
    height: isMobile ? '50vh' : '425px',
    width: '100%',
    maxWidth: '450px',
    aspectRatio: isMobile ? '4/5' : '3/4',
    backgroundColor: theme.palette.neutralLighter,
    borderRadius: 0,
    containerType: 'inline-size',
    margin: 'auto',
    opacity: isLoading ? 0 : 1,
    transition: 'opacity 0.3s ease-in',
    display: 'flex',
    flexDirection: 'column',
  });

  const loadingClass = mergeStyles({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    backgroundColor: theme.palette.neutralLighter,
    borderRadius: 0,
    containerType: 'inline-size',
    margin: 'auto',
    border: `1px solid ${theme.palette.neutralLighter}`,
  });

  const imageClass = mergeStyles({
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center center',
    display: 'block',
  });

  const textStyles = {
    root: {
      position: 'absolute' as const,
      bottom: isMobile ? '1.5rem' : '2rem',
      left: isMobile ? '1.5rem' : '2rem',
      zIndex: theme.zIndices.above,
      color: isLight ? theme.palette.black : theme.palette.white,
      fontSize: 'clamp(4rem, 4cqi, 6rem)',
      fontWeight: theme.typography.fontWeights.thin,
      textTransform: 'lowercase' as const,
      fontVariationSettings: "'wght' 200, 'wdth' 100, 'slnt' 0",
      textShadow: theme.typography.textShadows.cardImage,
      fontFamily: theme.typography.fonts.h2.fontFamily,
      letterSpacing: theme.typography.fonts.h2.letterSpacing,
      lineHeight: theme.typography.lineHeights.tight,
    } as React.CSSProperties,
  };

  return isLoading ? (
    <div className={loadingClass}>
      <LineSpinner />
    </div>
  ) : (
    <div
      className={cardClass}
      style={{
        boxShadow: theme.shadows.cardImage,
      }}
    >
      <h3 style={textStyles.root}>{imageText || 'terence'}</h3>
      <img
        src={
          image ||
          'https://images.rawpixel.com/image_1100/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3JtMTExLWJiLTctam9iNTk3LmpwZw.jpg'
        }
        alt={altText || imageText}
        className={imageClass}
      />
    </div>
  );
};

export default ImageCard;
