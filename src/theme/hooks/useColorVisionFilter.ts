import { useAppTheme } from '../ThemeProvider';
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
        // Enhanced grayscale with better contrast and brightness
        return `grayscale(100%) contrast(110%) ${darkModeBrightness}`;
      case 'protanopia':
        // Simulate red-colorblindness by:
        // - Moderate saturation to maintain some color while muting reds
        // - Shifting hue towards yellow-blue spectrum
        // - Adjusting contrast and brightness for better visibility
        return `saturate(85%) contrast(120%) hue-rotate(-30deg) sepia(20%) ${darkModeBrightness}`;
      case 'deuteranopia':
        // Simulate green-colorblindness by:
        // - Heavy desaturation to remove green perception
        // - Strong shift towards yellow/blue spectrum
        // - Increased sepia to push greens towards browns
        return `saturate(50%) contrast(105%) hue-rotate(165deg) sepia(10%) ${darkModeBrightness}`;

      case 'tritanopia':
        return `saturate(150%) hue-rotate(90deg) ${darkModeBrightness}`;
      default:
        return theme.isInverted ? 'brightness(85%)' : 'none';
    }
  };

  return {
    filter: getFilter(themeMode),
  };
};
