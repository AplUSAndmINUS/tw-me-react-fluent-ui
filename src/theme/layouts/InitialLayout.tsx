import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import { useAppTheme } from '../hooks/useAppTheme';
import useBackgroundImage from '../hooks/useBackgroundImage';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';
import Header from '../components/header/header';

const InitialLayout: React.FC = () => {
  console.log('[InitialLayout] RENDER');
  const { theme, themeMode } = useAppTheme();
  const location = useLocation();
  const navigate = useNavigate();

  // Dynamic document title management
  useDocumentTitle();

  // Background image management - moved here so it runs on all pages
  useBackgroundImage();

  // User preferences for onboarding
  const { onboardingDoneOrSkipped, setOnboardingDoneOrSkipped } = useUserPreferencesStore(
    (state) => ({
      onboardingDoneOrSkipped: state.preferences.onboardingDoneOrSkipped,
      setOnboardingDoneOrSkipped: state.setOnboardingDoneOrSkipped,
    })
  );

  React.useEffect(() => {
    const currentPath = location.pathname;
    console.log('[InitialLayout] Current path:', currentPath);
    console.log('[InitialLayout] Onboarding done or skipped:', onboardingDoneOrSkipped);

    // If onboarding is already done, do nothing
    if (onboardingDoneOrSkipped) {
      return;
    }

    // Allow onboarding workflow only for root path ("/") and onboarding paths
    const isRootPath = currentPath === '/';
    const isOnboardingPath = currentPath.startsWith('/onboarding');

    if (isRootPath && !isOnboardingPath) {
      // User is at root and hasn't done onboarding - redirect to onboarding
      console.log('[InitialLayout] Redirecting to onboarding from root');
      navigate('/onboarding');
    } else if (!isRootPath && !isOnboardingPath) {
      // User is on any other page - automatically skip onboarding and stay on the page
      console.log('[InitialLayout] Auto-skipping onboarding for non-root page');
      setOnboardingDoneOrSkipped(true);
    }
    // If already on onboarding path, let it proceed normally
  }, [location.pathname, onboardingDoneOrSkipped, navigate, setOnboardingDoneOrSkipped]);

  React.useEffect(() => {
    // Apply background to body
    document.body.style.background =
      theme.gradients[themeMode === 'dark' ? 'dark' : 'light'].background;
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.minHeight = '100vh';
  }, [theme, themeMode]);

  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
};

export default InitialLayout;
