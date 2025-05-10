import React from 'react';
import { useLocation, Outlet } from 'react-router-dom';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

import { useAppTheme } from '../ThemeProvider';

const InitialLayout: React.FC = () => {
  console.log('[Layout (App.tsx)] MOUNT');

  const { theme, themeMode } = useAppTheme();

  React.useEffect(() => {
    // Apply background to body
    document.body.style.background =
      theme.gradients[themeMode === 'dark' ? 'dark' : 'light'].background;
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.minHeight = '100vh';
  }, [theme, themeMode]);

  const location = useLocation();

  return (
    <TransitionGroup>
      <CSSTransition
        key={location.pathname}
        classNames='route-fade'
        timeout={300}
      >
        <Outlet />
      </CSSTransition>
    </TransitionGroup>
  );
};

export default InitialLayout;
