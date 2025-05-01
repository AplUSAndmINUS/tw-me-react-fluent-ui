import React from 'react';

import { useColorVisionFilter } from '../hooks/useColorVisionFilter';
import { IExtendedTheme, ThemeMode } from '../theme';
import backgroundImageOneLandscape from '../../assets/images/HomePageCover4kLandscape.jpg';
import backgroundImageOnePortrait from '../../assets/images/HomePageCover4kPortrait.jpeg';
import backgroundImageTwoLandscape from '../../assets/images/HomePageCover4kLandscape2.jpg';
import backgroundImageTwoPortrait from '../../assets/images/HomePageCover4kPortrait2.jpg';

interface BackgroundLayerProps {
  isHomePage: boolean;
  backgroundImage: 'one' | 'two';
  orientation: 'portrait' | 'landscape' | 'square' | 'mobile-landscape';
  themeMode: ThemeMode;
  theme: IExtendedTheme;
  layoutPreference: 'left-handed' | 'right-handed';
}

const getBackgroundImage = (
  backgroundImage: 'one' | 'two',
  orientation: string
) => {
  if (backgroundImage === 'one') {
    return orientation === 'landscape'
      ? backgroundImageOneLandscape
      : orientation === 'portrait'
        ? backgroundImageOnePortrait
        : backgroundImageOneLandscape;
  }
  return orientation === 'landscape'
    ? backgroundImageTwoLandscape
    : orientation === 'portrait'
      ? backgroundImageTwoPortrait
      : backgroundImageTwoLandscape;
};

const getBackgroundPosition = (
  orientation: string,
  backgroundImage: 'one' | 'two'
) => {
  if (orientation === 'square') {
    return backgroundImage === 'one' ? '80% center' : '20% center';
  }
  if (orientation === 'portrait') {
    return backgroundImage === 'one' ? 'center' : '33% center';
  }
  return 'center';
};

const getBackgroundGradient = (themeMode: ThemeMode, theme: IExtendedTheme) => {
  switch (themeMode) {
    case 'high-contrast':
      return theme.gradients.light.background;
    case 'dark':
      return theme.gradients.dark.background;
    case 'protanopia':
    case 'deuteranopia':
    case 'tritanopia':
    case 'grayscale':
      return theme.gradients.light.background;
    default:
      return theme.gradients.light.background;
  }
};

export const BackgroundLayer: React.FC<BackgroundLayerProps> = ({
  isHomePage,
  backgroundImage,
  orientation,
  themeMode,
  theme,
  layoutPreference,
}) => {
  const { filter } = useColorVisionFilter();

  if (!isHomePage) {
    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: getBackgroundGradient(themeMode, theme),
          zIndex: -1,
        }}
      />
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `url(${getBackgroundImage(backgroundImage, orientation)})`,
        backgroundSize: 'cover',
        backgroundPosition: getBackgroundPosition(orientation, backgroundImage),
        backgroundRepeat: 'no-repeat',
        transform:
          layoutPreference === 'left-handed' && orientation !== 'portrait'
            ? 'scaleX(-1)'
            : 'none',
        filter: filter,
        zIndex: -1,
      }}
    />
  );
};
