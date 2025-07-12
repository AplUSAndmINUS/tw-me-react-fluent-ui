import React from 'react';
import { useLocation, Outlet } from 'react-router-dom';

import { useAppTheme } from '../hooks/useAppTheme';
import { useReducedMotion } from '../hooks/useReducedMotion';
import useBackgroundImage from '../hooks/useBackgroundImage';
import Header from '../components/header/header';
// import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';

const InitialLayout: React.FC = () => {
  console.log('[InitialLayout] RENDER');
  const { theme, themeMode } = useAppTheme();
  const { shouldReduceMotion } = useReducedMotion();
  const [transitionStage, setTransitionStage] = React.useState('fade-out');
  const location = useLocation();
  const nodeRef = React.useRef(null);

  // Background image management - moved here so it runs on all pages
  useBackgroundImage();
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
    if (shouldReduceMotion) {
      setTransitionStage('fade-in');
      return;
    }

    setTransitionStage('fade-out');
    const timeout = setTimeout(() => {
      setTransitionStage('fade-in');
    }, 800);
    return () => clearTimeout(timeout);
  }, [location.pathname, shouldReduceMotion]);

  return (
    <div>
      <Header />
      <div ref={nodeRef} className={`route-transition ${transitionStage}`}>
        <Outlet />
      </div>
    </div>
  );
};

export default InitialLayout;
