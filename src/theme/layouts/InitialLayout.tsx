import React from 'react';
import { useLocation, Outlet } from 'react-router-dom';

import { useAppTheme } from '../ThemeProvider';
import Header from '../components/header/header';

const InitialLayout: React.FC = () => {
  console.log('[Layout (App.tsx)] MOUNT');
  const { theme, themeMode } = useAppTheme();
  const [transitionStage, setTransitionStage] = React.useState('fade-out');
  const location = useLocation();
  const nodeRef = React.useRef(null);

  React.useEffect(() => {
    // Apply background to body
    document.body.style.background =
      theme.gradients[themeMode === 'dark' ? 'dark' : 'light'].background;
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.minHeight = '100vh';
  }, [theme, themeMode]);

  React.useEffect(() => {
    setTransitionStage('fade-out');
    const timeout = setTimeout(() => {
      setTransitionStage('fade-in');
    }, 800);
    return () => clearTimeout(timeout);
  }, [location.pathname]);

  return (
    <div>
      <Header />
      <div
        ref={nodeRef}
        className={`route-transition ${transitionStage}`}
      >
        <Outlet />
      </div>
    </div>
  );
};

export default InitialLayout;
