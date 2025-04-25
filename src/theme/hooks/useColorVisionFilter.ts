import { useAppTheme } from '../ThemeProvider';
import { ThemeMode } from '../theme';

interface ColorVisionFilter {
  filter: string;
}

export const useColorVisionFilter = (): ColorVisionFilter => {
  const { themeMode } = useAppTheme();

  const getFilter = (mode: ThemeMode): string => {
    switch (mode) {
      case 'grayscale':
        // Enhanced grayscale with better contrast and brightness
        return 'grayscale(100%) contrast(100%) brightness(110%)';
      case 'protanopia':
        // Simulate red-colorblindness by:
        // - Moderate saturation to maintain some color while muting reds
        // - Shifting hue towards yellow-blue spectrum
        // - Adjusting contrast and brightness for better visibility
        return 'saturate(85%) contrast(100%) hue-rotate(180deg) sepia(20%) brightness(115%)';
      case 'deuteranopia':
        // Simulate green-colorblindness by:
        // - Heavy desaturation to remove green perception
        // - Strong shift towards yellow/blue spectrum
        // - Increased sepia to push greens towards browns
        return 'saturate(50%) contrast(105%) hue-rotate(165deg) sepia(10%) brightness(105%)';

      case 'tritanopia':
        return 'saturate(115%) hue-rotate(270deg) brightness(115%)';
      default:
        return 'none';
    }
  };

  return {
    filter: getFilter(themeMode),
  };
};
