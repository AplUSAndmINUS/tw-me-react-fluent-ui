import { useAppTheme } from './useAppTheme';
import { ThemeMode } from '../theme';

interface ColorVisionFilter {
  filter: string;
}

export const useColorVisionFilter = (): ColorVisionFilter => {
  const { themeMode, theme } = useAppTheme();

  const getFilter = (mode: ThemeMode): string => {
    const darkModeBrightness = theme.isInverted
      ? 'brightness(65%)'
      : 'brightness(105%)';

    switch (mode) {
      case 'grayscale':
      case 'grayscale-dark':
        // Enhanced grayscale with better contrast and brightness
        return `grayscale(100%) contrast(100%) ${darkModeBrightness}`;
      case 'protanopia':
        // Simulate red-colorblindness by:
        // - Lower saturation to reduce overall color intensity
        // - Shifting hue further towards blue spectrum
        // - Reduced sepia to minimize red/brown tints
        // - Adjusted contrast for clarity
        return `saturate(65%) contrast(110%) hue-rotate(-45deg) sepia(10%) ${darkModeBrightness}`;
      case 'deuteranopia':
        // Simulate green-colorblindness by:
        // - Heavy desaturation to remove green perception
        // - Strong shift towards yellow/blue spectrum
        // - Increased sepia to push greens towards browns
        return `saturate(50%) contrast(105%) hue-rotate(165deg) sepia(10%) ${darkModeBrightness}`;

      case 'tritanopia':
        return `saturate(105%) hue-rotate(90deg) ${darkModeBrightness}`;
      default:
        return theme.isInverted ? 'brightness(85%)' : 'none';
    }
  };

  return {
    filter: getFilter(themeMode),
  };
};
