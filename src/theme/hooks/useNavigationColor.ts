import { useAppTheme } from '../ThemeProvider';
import { useNavigationStore } from '../../store/store-specs/navigationStore';
import { useMobileScroll } from './useMobileScroll';
import { useDeviceOrientation } from './useMediaQuery';

interface NavigationColorProps {
  isActiveModal?: boolean;
  isHovered?: boolean;
  isHighContrast?: boolean;
}

export const useNavigationColor = ({
  isActiveModal = false,
  isHovered = false,
  isHighContrast = false,
}: NavigationColorProps = {}) => {
  const { theme } = useAppTheme();
  const { currentView } = useNavigationStore();
  const isScrolledPast = useMobileScroll();
  const orientation = useDeviceOrientation();

  const shouldUseWhiteColor = () => {
    // If modal is active, never use white
    if (isActiveModal) {
      return false;
    }

    // High contrast mode always uses white
    if (theme.themeMode === 'high-contrast') {
      return true;
    }

    // Home page with no active modal
    if (currentView === 'home' && !isActiveModal) {
      return true;
    }

    // Not scrolled past and not on home page in portrait mode only
    if (
      !isScrolledPast &&
      currentView !== 'home' &&
      orientation === 'portrait'
    ) {
      return true;
    }

    return false;
  };

  const getIconColor = () => {
    return shouldUseWhiteColor()
      ? theme.palette.white
      : theme.palette.themePrimary;
  };

  const getTextColor = () => {
    return shouldUseWhiteColor()
      ? theme.palette.white
      : theme.palette.themePrimary;
  };

  const getBackgroundColor = () => {
    if (isHighContrast && isHovered) {
      return theme.palette.black;
    }
    return 'transparent';
  };

  const getPadding = () => {
    if (isHighContrast && isHovered) {
      return '0.25rem 0.5rem';
    }
    return '0';
  };

  return {
    iconColor: getIconColor(),
    textColor: getTextColor(),
    backgroundColor: getBackgroundColor(),
    padding: getPadding(),
  };
};
