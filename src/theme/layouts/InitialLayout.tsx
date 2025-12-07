import React from 'react';
import { Outlet } from 'react-router-dom';

import { useAppTheme } from '../hooks/useAppTheme';
import useBackgroundImage from '../hooks/useBackgroundImage';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useSubscribeModal } from '../hooks/useSubscribeModal';
import Header from '../components/header/header';
import { SubscribeModal } from '../components/subscribe/SubscribeModal';
// import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';

const InitialLayout: React.FC = () => {
  // console.log('[InitialLayout] RENDER');
  const { theme, themeMode } = useAppTheme();

  // Dynamic document title management
  useDocumentTitle();

  // Background image management - moved here so it runs on all pages
  useBackgroundImage();

  // Subscribe modal logic
  const { showModal, handleClose, handleDismiss } = useSubscribeModal();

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

  return (
    <div>
      <Header />
      <Outlet />
      <SubscribeModal 
        isOpen={showModal}
        onClose={handleClose}
        onDismiss={handleDismiss}
      />
    </div>
  );
};

export default InitialLayout;
