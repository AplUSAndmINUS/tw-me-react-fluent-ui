import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import { useAppTheme } from '../../hooks/useAppTheme';
import { FluentIcon } from '../fluent-icon/fluent-icon';
import { Typography } from '../typography/typography';
import { FadeIn } from '../animations/fade-animations';
import { ROUTES } from '../../../routing/constants';
import styles from './page-navigation-stepper.module.scss';

interface PageNavigationStepperProps {
  className?: string;
}

export type { PageNavigationStepperProps };

export const PageNavigationStepper: React.FC<PageNavigationStepperProps> = ({
  className = '',
}) => {
  const { theme } = useAppTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [nextRoute, setNextRoute] = useState<typeof ROUTES[0] | null>(null);

  // Get menu items in order
  const menuItems = ROUTES.filter((route) => route.isMenuItem);

  // Pages to exclude from showing stepper
  const excludedPages = ['/contact-me', '/404', '/onboarding'];
  const isExcludedPage = excludedPages.some((page) =>
    location.pathname.includes(page.replace('/', ''))
  ) || location.pathname === '/404';

  // Check if we're on a content page (blog post, portfolio item, etc.)
  const isContentPage = location.pathname.includes('/blog/') || 
                        location.pathname.includes('/portfolio/') ||
                        location.pathname.includes('/books/') ||
                        location.pathname.includes('/videos/') ||
                        location.pathname.includes('/music/') ||
                        location.pathname.includes('/livestreams/') ||
                        location.pathname.includes('/github/');

  // Find next route in sequence
  useEffect(() => {
    if (isExcludedPage) {
      setNextRoute(null);
      return;
    }

    // If we're on a content page (blog post, portfolio item), we need different logic
    if (isContentPage) {
      // For content pages, we can show "next entry" or navigate to next main menu item
      // For now, let's navigate to the next main menu item
      const basePath = location.pathname.split('/')[1]; // e.g., 'blog', 'portfolio'
      const currentMenuIndex = menuItems.findIndex(route => route.path === basePath);
      
      if (currentMenuIndex >= 0 && currentMenuIndex < menuItems.length - 1) {
        setNextRoute(menuItems[currentMenuIndex + 1]);
      } else {
        setNextRoute(null);
      }
    } else {
      // Regular page navigation
      const currentPath = location.pathname === '/' ? '' : location.pathname.replace('/', '');
      
      // Find current route by matching path
      let currentIndex = -1;
      for (let i = 0; i < menuItems.length; i++) {
        const route = menuItems[i];
        if (route.path === currentPath || 
            (route.path === '' && location.pathname === '/') ||
            (route.path === 'my-content' && location.pathname === '/my-content')) {
          currentIndex = i;
          break;
        }
      }

      if (currentIndex >= 0 && currentIndex < menuItems.length - 1) {
        setNextRoute(menuItems[currentIndex + 1]);
      } else {
        setNextRoute(null);
      }
    }
  }, [location.pathname, isExcludedPage, isContentPage, menuItems]);

  // Scroll detection to show stepper only at bottom
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleScroll = () => {
      // Debounce scroll events
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const scrollHeight = document.documentElement.scrollHeight;
        const scrollTop = document.documentElement.scrollTop;
        const clientHeight = document.documentElement.clientHeight;
        
        // Show stepper when user scrolls to within 150px of the bottom
        const isAtBottom = scrollTop + clientHeight >= scrollHeight - 150;
        
        // Only show if we have a next route and not on excluded pages
        const shouldShow = isAtBottom && nextRoute !== null && !isExcludedPage;
        setIsVisible(shouldShow);
      }, 50); // 50ms debounce
    };

    // Initial check after a small delay to ensure page is fully rendered
    const initialCheck = setTimeout(handleScroll, 100);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      clearTimeout(initialCheck);
      clearTimeout(timeoutId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [nextRoute, isExcludedPage]);

  // Handle navigation
  const handleNavigation = () => {
    if (nextRoute) {
      const navPath = nextRoute.path === '' ? '/' : `/${nextRoute.path}`;
      navigate(navPath);
    }
  };

  // Handle scroll navigation
  const handleWheelScroll = (event: React.WheelEvent) => {
    // Only navigate on downward scroll
    if (event.deltaY > 0) {
      handleNavigation();
    }
  };

  // Handle touch gestures for mobile
  const handleTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    setTouchStart({ x: touch.clientX, y: touch.clientY });
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (!touchStart) return;

    const touch = event.changedTouches[0];
    const deltaY = touch.clientY - touchStart.y;
    const deltaX = Math.abs(touch.clientX - touchStart.x);

    // If it's a downward swipe and not too much horizontal movement
    if (deltaY > 30 && deltaX < 50) {
      handleNavigation();
    }

    setTouchStart(null);
  };

  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);

  // Don't render if no next route or on excluded pages
  if (!nextRoute || isExcludedPage) {
    return null;
  }

  return (
    <FadeIn className={`${styles.stepperContainer} ${className}`}>
      <div
        className={styles.stepper}
        onClick={handleNavigation}
        onWheel={handleWheelScroll}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleNavigation();
          }
        }}
        aria-label={`Navigate to ${nextRoute.name} page`}
        style={{
          visibility: isVisible ? 'visible' : 'hidden',
          opacity: isVisible ? 1 : 0,
        }}
      >
        <Typography
          variant="h6"
          fontSize="1rem"
          fontWeight="500"
          color={theme.palette.neutralPrimary}
          style={{ 
            textTransform: 'lowercase',
            letterSpacing: '0.5px',
            marginBottom: '0.5rem'
          }}
        >
          {nextRoute.name}
        </Typography>
        <FluentIcon
          iconName="ChevronDown"
          size="medium"
          color={theme.palette.themePrimary}
          style={{
            transition: 'transform 0.2s ease-in-out',
          }}
        />
      </div>
    </FadeIn>
  );
};

export default PageNavigationStepper;