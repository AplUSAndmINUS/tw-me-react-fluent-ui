import React from 'react';
import { useLocation, Outlet } from 'react-router-dom';

import { useAppTheme } from '../hooks/useAppTheme';
import Header from '../components/header/header';
// import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';

const InitialLayout: React.FC = () => {
  console.log('[InitialLayout] RENDER');
  const { theme, themeMode } = useAppTheme();

  // Background image management - moved here so it runs on all pages
  useBackgroundImage();
  const location = useLocation();
  // const { isAuthenticated } = useUserPreferencesStore(
  //   (state) => state.preferences
  // );
  // const navigate = useNavigate();

  // React.useEffect(() => {
  //   if (!isAuthenticated) {
  //     navigate('/auth');
  //   }
  //   console.log('[InitialLayout] MOUNT');
  //   return () => console.log('[InitialLayout] UNMOUNT');
  // }, [isAuthenticated, navigate]);

  React.useEffect(() => {
    // Apply background to body
    document.body.style.background =
      theme.gradients[themeMode === 'dark' ? 'dark' : 'light'].background;
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.minHeight = '100vh';
  }, [theme, themeMode]);

  React.useEffect(() => {
    console.log('[InitialLayout] location changed:', location.pathname);
  }, [location.pathname]);

  return (
    <div>
      <Header />
      <Outlet />
  React.useEffect(() => {
    console.log('[InitialLayout] location changed:', location.pathname);
  }, [location.pathname]);

  return (
    <div>
      <Header />
      <div>
        <Outlet />
      </div>
    </div>
  );
};

export default InitialLayout;
