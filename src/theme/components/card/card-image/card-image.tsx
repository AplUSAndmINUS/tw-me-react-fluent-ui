import React from 'react';
import { mergeStyles } from '@fluentui/react';

import { useAppTheme } from '../../../ThemeProvider';
import { useIsMobile, useIsSmallMobile } from '../../../hooks/useMediaQuery';
import useIsTextColorLight from '../../../hooks/useIsTextColorLight';
import LineSpinner from '../../loading-spinner/loading-spinner';
import { createTypographyStyles } from '../../../styles/typography-styles';
import { useColorVisionFilter } from '../../../hooks/useColorVisionFilter';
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
  const isSmallMobile = useIsSmallMobile();
  const { filter } = useColorVisionFilter();
  const { isLoading, isLight } = useIsTextColorLight(
    image ||
      'https://images.rawpixel.com/image_1100/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3JtMTExLWJiLTctam9iNTk3LmpwZw.jpg'
  );

  const typographyStyles = createTypographyStyles(theme, isSmallMobile);

  const cardClass = mergeStyles({
    position: 'relative',
    overflow: 'hidden',
    height: isSmallMobile
      ? 'min(60vh, 425px)'
      : isMobile
        ? 'min(50vh, 425px)'
        : '425px',
    width: isSmallMobile ? '95%' : '100%',
    maxWidth: '450px',
    aspectRatio: isSmallMobile ? '5/6' : isMobile ? '4/5' : '3/4',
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
    filter: filter,
  });

  const textStyles = {
    root: {
      ...typographyStyles.cardImageText,
      position: 'absolute' as const,
      bottom: isSmallMobile ? '1rem' : isMobile ? '1.5rem' : '2rem',
      left: isSmallMobile ? '1rem' : isMobile ? '1.5rem' : '2rem',
      zIndex: theme.zIndices.above,
      color: isLight ? theme.palette.black : theme.palette.white,
    },
  };

  return isLoading ? (
    <div className={loadingClass}>
      <LineSpinner />
    </div>
  ) : (
    <div
      id='imageCard'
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
