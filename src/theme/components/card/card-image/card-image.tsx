import React from 'react';
import { CardMedia, Typography } from '@mui/material';

import { useChangeTheme } from '../../../utils/hooks/useChangeTheme';
import { useIsMobileOrTablet } from '../../../utils/hooks/useIsMobileOrTablet';
import { useMobileScroll } from '../../../utils/hooks/useMobileScroll';
import LineSpinner from '../../loading-spinner/loading-spinner';
import CardImage from './styled';

interface MuiImageCardProps {
  altText?: string;
  image?: string;
  imageText?: string;
}

export const MuiImageCard = ({
  altText,
  image,
  imageText,
}: MuiImageCardProps) => {
  const [isLoading, setIsLoading] = React.useState(true);
  const [isLight, setisColorLight] = React.useState(false);
  const { isDarkMode } = useChangeTheme();
  const isMobile = useIsMobileOrTablet();
  const isScrolledPast = useMobileScroll();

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
    // // console.log('Image:', image);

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
      // console.log('Image data:', imageData);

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

      // console.log(`Average color: rgb(${r}, ${g}, ${b})`);

      setisColorLight(isColorLight(r, g, b));
      setIsLoading(false);
      // console.log('isLight:', isLight);
    };

    img.onerror = (error) => {
      console.error('Image failed to load', error);
    };
  }, [image, isLight]);

  return isLoading ? (
    <>
      <CardImage id='imageCard' isDarkMode={isDarkMode}>
        <LineSpinner />
      </CardImage>
    </>
  ) : (
    <CardImage isDarkMode={isDarkMode} id='imageCard'>
      <Typography
        padding={isScrolledPast ? 4 : isMobile ? 2 : 3}
        position={isScrolledPast ? 'fixed' : 'absolute'}
        textTransform='lowercase'
        zIndex={100}
        top={isScrolledPast ? 0 : 'auto'}
        left={isScrolledPast ? 0 : 'auto'}
        bottom={!isScrolledPast ? 0 : 'auto'}
        right={!isScrolledPast ? 0 : 'auto'}
        color={isLight || (isScrolledPast && !isDarkMode) ? '#333' : '#fff'}
        variant='h2'
      >
        {imageText || 'terence'}
      </Typography>
      <CardMedia
        component='img'
        image={
          image ||
          'https://images.rawpixel.com/image_1100/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3JtMTExLWJiLTctam9iNTk3LmpwZw.jpg'
        }
        alt={altText || imageText}
        sx={{
          objectFit: 'cover',
          minHeight: '33vh',
        }}
      />
    </CardImage>
  );
};

export default MuiImageCard;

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
