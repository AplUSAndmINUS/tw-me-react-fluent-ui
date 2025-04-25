import React from 'react';
import { Text, mergeStyles } from '@fluentui/react';
import { useAppTheme } from '../../../ThemeProvider';
import { useIsMobile } from '../../../hooks/useMediaQuery';
// import { useMobileScroll } from '../../../utils/hooks/useMobileScroll';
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
  const [isLoading, setIsLoading] = React.useState(true);
  const [isLight, setIsColorLight] = React.useState(false);
  const { theme } = useAppTheme();
  const isMobile = useIsMobile();
  // const isScrolledPast = useMobileScroll();

  const isColorLight = (r: number, g: number, b: number) => {
    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return luminance > 128;
  };

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    if (!image) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = image;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0, img.width, img.height);

      const imageData = ctx.getImageData(0, 0, img.width, img.height);
      const { data } = imageData;
      let r = 0,
        g = 0,
        b = 0;

      for (let i = 0; i < data.length; i += 4) {
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
      }

      const pixelCount = data.length / 4;
      r = Math.round(r / pixelCount);
      g = Math.round(g / pixelCount);
      b = Math.round(b / pixelCount);

      setIsColorLight(isColorLight(r, g, b));
      setIsLoading(false);
    };

    img.onerror = (error) => {
      console.error('Image failed to load', error);
      setIsLoading(false);
    };
  }, [image]);

  const cardClass = mergeStyles({
    position: 'relative',
    overflow: 'hidden',
    minHeight: isMobile ? '60vh' : '500px',
    maxHeight: isMobile ? '60vh' : '500px',
    width: '100%',
    maxWidth: '375px',
    aspectRatio: '1/1',
    backgroundColor: theme.palette.neutralLighter,
    borderRadius: 0,
    boxShadow: isMobile ? 'none' : theme.effects.elevation4,
    containerType: 'inline-size',
    margin: 'auto',
  });

  const imageClass = mergeStyles({
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center center',
  });

  const textClass = mergeStyles({
    position: 'absolute',
    bottom: isMobile ? '1.5rem' : '2rem',
    left: isMobile ? '1.5rem' : '2rem',
    zIndex: 100,
    color: isLight ? theme.palette.black : theme.palette.white,
    fontSize: isMobile ? 'clamp(2rem, 3vh, 3.5rem)' : 'clamp(2rem, 4cqi, 3rem)',
    fontWeight: theme.typography.fontWeights.extraLight.toString(),
    textTransform: 'lowercase' as const,
    textShadow: '0 2px 4px rgba(0,0,0,0.3)',
    fontFamily: theme.typography.fonts.h2.fontFamily,
    letterSpacing: theme.typography.fonts.h2.letterSpacing,
    lineHeight: theme.typography.lineHeights.tight.toString(),
  });

  return isLoading ? (
    <div className={cardClass}>
      <LineSpinner />
    </div>
  ) : (
    <div className={cardClass}>
      <Text className={textClass}>{imageText || 'terence'}</Text>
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

// <Card
//   id="imageCard"
//   sx={{
//     minWidth: {
//       xs: '100%',
//       lg: '200px',
//     },
//     minHeight: {
//       xs: '33vh',
//       sm: '45vh !important',
//       md: '450px',
//     },
//     maxWidth: {
//       xs: 'auto',
//       sm: '360px',
//       lg: '420px',
//     },
//     maxHeight: {
//       lg: '650px',
//     },
//     overflow: 'hidden',
//     background: {
//       xs: 'linear-gradient(45deg, black, transparent)',
//       md: 'none',
//     },
//     boxShadow: {
//       xs: isDarkMode ? '1px 2px 3px rgba(0,0,0,0.25)' : 'none',
//       md: '2px 4px 4px rgba(0,0,0,0.5)',
//     },
//     position: 'relative',
//     borderRadius: 0,
//   }}
// >
