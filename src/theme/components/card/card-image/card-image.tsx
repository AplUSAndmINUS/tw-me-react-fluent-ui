import React, { useState, useEffect } from 'react';
import { mergeStyles } from '@fluentui/react';

import { useAppTheme } from '../../../hooks/useAppTheme';
import { useDeviceOrientation } from '../../../hooks/useMediaQuery';
import useIsTextColorLight from '../../../hooks/useIsTextColorLight';
import ProgressBar from '../../progress-bar/progress-bar';
import ImageLoadingSpinner from '../../loading-spinner/image-loading-spinner';
import { createTypographyStyles } from '../../header/settings/fontsize-settings';
import { useColorVisionFilter } from '../../../hooks/useColorVisionFilter';
import useGetPageTitle from '../../header/hooks/useGetPageTitle';
import { useContentFilterStore } from '../../../../store/store-specs/contentFilterStore';
import { useParams } from 'react-router-dom';
import { FadeSlideIn, FadeIn } from '../../animations';
import placeholderImage from './assets/placeholder.jpg';

interface ImageCardProps {
  altText?: string;
  image?: string;
  imageText?: string;
  delay?: number;
  useSpinner?: boolean; // Option to use the new spinner instead of progress bar
}

export const ImageCard: React.FC<ImageCardProps> = ({
  altText,
  image = '',
  imageText,
  delay = 0,
  useSpinner = false,
}) => {
  const { theme } = useAppTheme();
  const deviceOrientation = useDeviceOrientation();
  const { overrideImage } = useContentFilterStore();
  const { id } = useParams<{ id: string }>();

  // Use override image if available, otherwise fall back to provided image or placeholder
  const finalImage = overrideImage || image || placeholderImage;

  // State for handling image transitions
  const [currentImage, setCurrentImage] = useState(finalImage);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const { isLoading, isLight } = useIsTextColorLight(currentImage);
  const { filter } = useColorVisionFilter();
  const typographyStyles = createTypographyStyles(theme);
  const title = useGetPageTitle();

  // Don't show title when on detail view (when there's an ID in the URL)
  const showTitle = !id;

  // Handle image changes with transition effect
  useEffect(() => {
    if (finalImage !== currentImage) {
      setIsTransitioning(true);
      setImageLoaded(false);
      
      // Preload the new image
      const img = new Image();
      img.onload = () => {
        // Small delay to show loading state briefly for better UX
        setTimeout(() => {
          setCurrentImage(finalImage);
          setImageLoaded(true);
          setIsTransitioning(false);
        }, 300);
      };
      img.onerror = () => {
        // If image fails to load, still update to show placeholder or fallback
        setTimeout(() => {
          setCurrentImage(finalImage);
          setImageLoaded(true);
          setIsTransitioning(false);
        }, 300);
      };
      img.src = finalImage;
    }
  }, [finalImage, currentImage]);

  const getCardDimensions = (isSwitchLandscape: boolean = false) => {
    if (isSwitchLandscape) {
      // If the image needs to be landscaped, adjust dimensions accordingly
      return {
        height: 'min(60vh, 350px)',
        maxHeight: '500px',
        aspectRatio: '3/4',
        width: '100%',
        maxWidth: '100%',
        minWidth: '400px', // Reasonable minimum width for landscape
      };
    }

    // Default dimensions based on device orientation
    switch (deviceOrientation) {
      case 'portrait':
        return {
          height: 'min(60vh, 350px)',
          aspectRatio: '1/1',
          width: '90dvw',
        };
      case 'tablet-portrait':
        return {
          // height: 'min(55vh, 400px)',
          maxHeight: '360px',
          aspectRatio: '4/5',
          width: '100%',
          maxWidth: '100%',
          minWidth: '275px',
        };
      case 'large-portrait':
        return {
          // height: 'min(50vh, 600px)',
          maxHeight: '600px',
          aspectRatio: '3/4',
          width: '100%',
          maxWidth: '100%',
          minWidth: '350px',
        };
      case 'square':
        return {
          // height: 'min(70vh, 350px)',
          maxHeight: '450px',
          aspectRatio: '3/4',
          width: '100%',
          maxWidth: '100%',
          minWidth: '300px',
        };
      case 'mobile-landscape':
        return {
          // height: 'min(80vh, 350px)',
          maxHeight: '350px',
          aspectRatio: '3/2',
          width: '100%',
          maxWidth: '100%',
          minWidth: '250px',
        };
      case 'landscape':
      default:
        return {
          maxHeight: '550px',
          aspectRatio: '3/4', // Better ratio for the narrow left column
          width: '100%',
          maxWidth: '100%',
          minWidth: '400px', // Reasonable minimum width
        };
    }
  };

  const cardDimensions = getCardDimensions();

  const cardClass = mergeStyles({
    position: 'relative',
    overflow: 'hidden',
    height: cardDimensions.height || 'auto',
    maxHeight: cardDimensions.maxHeight,
    width: cardDimensions.width,
    minWidth: cardDimensions.minWidth,
    maxWidth: cardDimensions.maxWidth,
    aspectRatio: cardDimensions.aspectRatio,
    backgroundColor: theme.isInverted
      ? theme.gradients.components.card.dark
      : theme.gradients.components.card.light,
    borderRadius: 0,
    containerType: 'inline-size',
    containerName: 'card-image',
    margin: '0 auto',
    opacity: isLoading ? 0 : 1,
    transition: 'opacity 0.3s ease-in',
    display: 'block', // Change from flex to block
    // Prevent overflow from the grid container
    contain: 'layout size style',
    // Force width calculation
    boxSizing: 'border-box',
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
    // Ensure image respects the card's aspect ratio
    aspectRatio: 'inherit',
    // Prevent image overflow and ensure centering
    maxWidth: '100%',
    maxHeight: '100%',
    // Center the image within its container
    margin: '0 auto',
  });

  const getTextPosition = () => {
    switch (deviceOrientation) {
      case 'portrait':
      case 'tablet-portrait':
      case 'large-portrait':
        return {
          bottom: '1rem',
          left: '1rem',
        };
      case 'square':
        return {
          bottom: '1.5rem',
          left: '1.5rem',
        };
      case 'mobile-landscape':
        return {
          bottom: '1rem',
          left: '1rem',
        };
      case 'landscape':
      default:
        return {
          bottom: '2rem',
          left: '2rem',
        };
    }
  };

  const textPosition = getTextPosition();

  const textStyles = {
    root: {
      ...typographyStyles.cardImageText,
      position: 'absolute' as const,
      bottom: textPosition.bottom,
      left: textPosition.left,
      zIndex: theme.zIndices.above,
      color: isLight ? theme.palette.black : theme.palette.white,
      // Ensure text doesn't overflow the card
      maxWidth: 'calc(100% - 2rem)',
      wordWrap: 'break-word' as const,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      textShadow: isLight ? 'none' : theme.typography.textShadows.cardImage,
    },
  };

  return (isLoading || isTransitioning) ? (
    <div id='imageCard' className={loadingClass}>
      {useSpinner ? (
        <ImageLoadingSpinner size="medium" label="Loading image..." showLabel={false} />
      ) : (
        <ProgressBar label='Loading...' autoCenter={false} />
      )}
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
        {showTitle && <h3 style={textStyles.root}>{imageText || title}</h3>}
        <FadeIn duration={0.5} delay={0.1}>
          <img
            src={currentImage}
            alt={altText || imageText || title}
            className={imageClass}
            style={{
              opacity: imageLoaded ? 1 : 0,
              transition: 'opacity 0.3s ease-in-out',
            }}
            onLoad={() => setImageLoaded(true)}
          />
        </FadeIn>
      </div>
    </FadeSlideIn>
  );
};

export default ImageCard;
