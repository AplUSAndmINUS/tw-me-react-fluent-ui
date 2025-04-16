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
  const { fluentTheme } = useAppTheme();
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
    if (image) img.src = image;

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
    };
  }, [image, isLight]);

  const cardClass = mergeStyles({
    position: 'relative',
    overflow: 'hidden',
    minHeight: '33vh',
    backgroundColor: fluentTheme.palette.neutralLighter,
    borderRadius: fluentTheme.effects.roundedCorner2,
    boxShadow: fluentTheme.effects.elevation4,
  });

  const imageClass = mergeStyles({
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    minHeight: '33vh',
  });

  const textClass = mergeStyles({
    // position: isScrolledPast ? 'fixed' : 'absolute',
    // padding: isScrolledPast ? '16px' : isMobile ? '8px' : '12px',
    zIndex: 100,
    // top: isScrolledPast ? 0 : 'auto',
    // left: isScrolledPast ? 0 : 'auto',
    // bottom: !isScrolledPast ? 0 : 'auto',
    // right: !isScrolledPast ? 0 : 'auto',
    color: '#fff',
      // isLight || (isScrolledPast && !fluentTheme.isInverted) ? '#333' : '#fff',
    fontSize: fluentTheme.fonts.xLarge.fontSize,
    fontWeight: fluentTheme.fonts.xLarge.fontWeight,
    textTransform: 'lowercase',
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
