import React from 'react';
import { mergeStyles } from '@fluentui/react';
import { useParams } from 'react-router-dom';

import { useAppTheme } from '../../../hooks/useAppTheme';
import { useDeviceOrientation } from '../../../hooks/useMediaQuery';
import useIsTextColorLight from '../../../hooks/useIsTextColorLight';
import useGetPageTitle from '../../header/hooks/useGetPageTitle';
import { useColorVisionFilter } from '../../../hooks/useColorVisionFilter';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { useContentFilterStore } from '../../../../store/store-specs/contentFilterStore';

import ProgressBar from '../../progress-bar/progress-bar';
import ImageLoadingSpinner from '../../loading-spinner/image-loading-spinner';
import { createTypographyStyles } from '../../header/settings/fontsize-settings';
import { FadeSlideIn, FadeIn } from '../../animations';
import placeholderImage from './assets/placeholder.jpg';

interface ImageCardProps {
  altText?: string;
  image?: string;
  imageText?: string;
  delay?: number;
  useSpinner?: boolean; // Option to use the new spinner instead of progress bar
  showTitle?: boolean; // Control whether to show the title on the image
}

export const ImageCard: React.FC<ImageCardProps> = ({
  altText,
  image = '',
  imageText,
  delay = 0,
  useSpinner = false,
  showTitle: showTitleProp,
}) => {
  const { theme } = useAppTheme();
  const deviceOrientation = useDeviceOrientation();
  const { overrideImage } = useContentFilterStore();
  const { shouldReduceMotion } = useReducedMotion();
  const { id } = useParams<{ id: string }>();

  // Use override image if available, otherwise fall back to provided image or placeholder
  const finalImage = overrideImage || image || placeholderImage;

  // State for handling image transitions
  const [currentImage, setCurrentImage] = React.useState(finalImage);
  const [isTransitioning, setIsTransitioning] = React.useState(false);
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const [isLandscape, setIsLandscape] = React.useState(false);

  const { isLoading, isLight } = useIsTextColorLight(currentImage);
  const { filter } = useColorVisionFilter();
  const typographyStyles = createTypographyStyles(theme);
  const title = useGetPageTitle();

  // Don't show title when on detail view (when there's an ID in the URL) or when explicitly disabled
  const showTitle = showTitleProp !== undefined ? showTitleProp : !id;

  // Landscape detection for the current image and device orientation
  React.useEffect(() => {
    if (currentImage) {
      const img = new Image();
      img.onload = () => {
        const isImageLandscape = img.naturalWidth > img.naturalHeight;
        setIsLandscape(isImageLandscape);
      };
      img.src = currentImage;
    }
  }, [currentImage, deviceOrientation]);

  // Handle image changes with transition effect
  React.useEffect(() => {
    if (finalImage !== currentImage) {
      setIsTransitioning(true);
      setImageLoaded(false);

      // Preload the new image
      const img = new Image();
      img.onload = () => {
        // Detect if the image is landscape
        const isImageLandscape = img.naturalWidth > img.naturalHeight;
        setIsLandscape(isImageLandscape);

        // Small delay to show loading state briefly for better UX
        setTimeout(() => {
          setCurrentImage(finalImage);
          setImageLoaded(true);
          setIsTransitioning(false);
        }, 300);
      };
      img.onerror = () => {
        // If image fails to load, still update to show placeholder or fallback
        setIsLandscape(false); // Default to portrait on error
        setTimeout(() => {
          setCurrentImage(finalImage);
          setImageLoaded(true);
          setIsTransitioning(false);
        }, 300);
      };
      img.src = finalImage;
    }
  }, [finalImage, currentImage]);

  const getCardDimensions = (): {
    height?: string;
    maxHeight?: string;
    minHeight?: string;
    aspectRatio?: string;
    width?: string;
    maxWidth?: string;
    minWidth?: string;
    transform?: string;
  } => {
    // Base dimensions for each device orientation
    const baseDimensions: {
      height?: string;
      maxHeight?: string;
      minHeight?: string;
      aspectRatio?: string;
      width?: string;
      maxWidth?: string;
      minWidth?: string;
    } = (() => {
      switch (deviceOrientation) {
        case 'portrait':
          return {
            maxHeight: '425px',
            aspectRatio: '1/1',
            width: '90dvw',
          };
        case 'tablet-portrait':
          return {
            maxHeight: '360px',
            aspectRatio: '4/5',
            width: '100%',
            maxWidth: '100%',
            minWidth: '275px',
          };
        case 'large-portrait':
          return {
            maxHeight: '600px',
            aspectRatio: '3/4',
            width: '100%',
            maxWidth: '100%',
            minWidth: '350px',
          };
        case 'square':
          return {
            maxHeight: '450px',
            aspectRatio: '4/5  ',
            width: '100%',
            maxWidth: '100%',
            minWidth: '300px',
          };
        case 'mobile-landscape':
          return {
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
            aspectRatio: '4/5', // Better ratio for most portrait images
            width: '100%',
            maxWidth: '100%',
            minWidth: '350px', // Reasonable minimum width
          };
      }
    })();

    // If the image is landscape, remove aspectRatio and apply scale
    if (isLandscape) {
      const { aspectRatio, ...dimensionsWithoutAspectRatio } = baseDimensions;

      // Ensure landscape images have proper dimensions even without aspectRatio
      const landscapeDimensions = {
        ...dimensionsWithoutAspectRatio,
        // For landscape images, we want them to maintain their width but be flexible in height
        // If there's no explicit height, provide a fallback based on device orientation
        height:
          dimensionsWithoutAspectRatio.height ||
          (() => {
            switch (deviceOrientation) {
              case 'portrait':
                return 'min(40vh, 250px)';
              case 'tablet-portrait':
              case 'large-portrait':
                return 'auto';
              case 'square':
                return 'min(50vh, 300px)';
              case 'mobile-landscape':
                return 'min(60vh, 250px)';
              case 'landscape':
              default:
                return 'auto';
            }
          })(),
        minHeight: '200px', // Prevent total collapse
        transform: 'scale(1.3)',
      };

      return landscapeDimensions;
    }

    return baseDimensions;
  };

  const cardDimensions = getCardDimensions();

  const cardClass = mergeStyles({
    position: 'relative',
    overflow: 'hidden',
    height: cardDimensions.height || 'auto',
    maxHeight: cardDimensions.maxHeight,
    minHeight: cardDimensions.minHeight,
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
    transition: shouldReduceMotion ? 'none' : 'opacity 0.3s ease-in',
    display: 'block', // Change from flex to block
    // Prevent overflow from the grid container
    contain: 'layout size style',
    // Force width calculation
    boxSizing: 'border-box',
    // Apply transform if specified (for landscape images)
    transform: cardDimensions.transform || 'none',
  });

  const loadingClass = mergeStyles({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
    borderRadius: 0,
    containerType: 'inline-size',
    margin: 'auto',
  });

  const imageClass = mergeStyles({
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center center',
    display: 'block',
    filter: filter,
    // Ensure image fills the entire container without white space
    minWidth: '100%',
    minHeight: '100%',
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
      maxWidth: 'calc(100% - 3rem)',
      wordWrap: 'break-word' as const,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      textShadow: isLight ? 'none' : theme.typography.textShadows.cardImage,
    },
  };

  return isLoading || isTransitioning ? (
    <div id='imageCard' className={loadingClass}>
      {useSpinner ? (
        <ImageLoadingSpinner
          size='medium'
          label='Loading image...'
          showLabel={false}
        />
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
              transition: shouldReduceMotion
                ? 'none'
                : 'opacity 0.3s ease-in-out',
            }}
            onLoad={() => setImageLoaded(true)}
          />
        </FadeIn>
      </div>
    </FadeSlideIn>
  );
};

export default ImageCard;
