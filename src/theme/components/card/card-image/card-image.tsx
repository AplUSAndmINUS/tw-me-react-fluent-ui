import React from 'react';
import { mergeStyles } from '@fluentui/react';

import { useAppTheme } from '../../../hooks/useAppTheme';
import { useIsMobile } from '../../../hooks/useMediaQuery';
import useIsTextColorLight from '../../../hooks/useIsTextColorLight';
import ProgressBar from '../../progress-bar/progress-bar';
import { createTypographyStyles } from '../../header/settings/fontsize-settings';
import { useColorVisionFilter } from '../../../hooks/useColorVisionFilter';
import useGetPageTitle from '../../header/hooks/useGetPageTitle';
import { FadeSlideIn } from '../../animations';

interface ImageCardProps {
  altText?: string;
  image?: string;
  imageText?: string;
  orientation:
    | 'portrait'
    | 'landscape'
    | 'square'
    | 'mobile-landscape'
    | 'tablet-portrait'
    | 'large-portrait';
  delay?: number;
}

export const ImageCard: React.FC<ImageCardProps> = ({
  altText,
  image,
  imageText,
  orientation,
  delay = 0,
}) => {
  const { theme } = useAppTheme();
  const isMobile = useIsMobile();
  const { isLoading, isLight } = useIsTextColorLight(
    image ||
      'https://images.rawpixel.com/image_1100/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3JtMTExLWJiLTctam9iNTk3LmpwZw.jpg'
  );
  const { filter } = useColorVisionFilter();
  const typographyStyles = createTypographyStyles(theme);
  const title = useGetPageTitle();

  console.log('Title:', title);

  const cardClass = mergeStyles({
    position: 'relative',
    overflow: 'hidden',
    height: isMobile
      ? '50vh'
      : orientation === 'mobile-landscape'
        ? '350px'
        : orientation === 'landscape'
          ? '500px'
          : '425px',
    width: '100%',
    minWidth: '200px',
    maxWidth: orientation === 'landscape' ? '400px' : '450px',
    aspectRatio: isMobile ? '4/5' : '5/3',
    backgroundColor: theme.isInverted
      ? theme.gradients.components.card.dark
      : theme.gradients.components.card.light,
    borderRadius: 0,
    containerType: 'inline-size',
    containerName: 'card-image',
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
      bottom: isMobile ? '1.5rem' : '2rem',
      left: isMobile ? '1.5rem' : '2rem',
      zIndex: theme.zIndices.above,
      color: isLight ? theme.palette.black : theme.palette.white,
    },
  };

  return isLoading ? (
    <div id='imageCard' className={loadingClass}>
      <ProgressBar label='Loading...' autoCenter={false} />
    </div>
  ) : (
    <FadeSlideIn direction='right' duration={0.4} distance={16} delay={delay}>
      <div
        id='imageCard'
        className={cardClass}
        style={{
          boxShadow: theme.shadows.cardImage,
        }}
      >
        <h3 style={textStyles.root}>
          {title !== 'home' ? title : imageText || 'terence'}
        </h3>
        <img
          src={
            image ||
            'https://images.rawpixel.com/image_1100/cHJpdmF0ZS9zci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3JtMTExLWJiLTctam9iNTk3LmpwZw.jpg'
          }
          alt={title !== 'home' ? title : altText || imageText}
          className={imageClass}
        />
      </div>
    </FadeSlideIn>
  );
};

export default ImageCard;
