import React, { Suspense } from 'react';

import { ThemeProvider, useAppTheme } from './theme/ThemeProvider';
import { useNavigationStore } from './store/store-specs/navigationStore';
import { Navigation } from './theme/components/navigation/navigation';
import { FontScaleProvider } from './theme/components/font-scale/FontScaleProvider';
import './styles/_app.scss';

// Lazy load components
const Home = React.lazy(() => import('./pages/home/home'));
const About = React.lazy(() => import('./pages/about/about'));
const Blog = React.lazy(() => import('./pages/blog/blog'));
const Books = React.lazy(() => import('./pages/books/books'));
const ContactMe = React.lazy(() => import('./pages/contact-me/contact-me'));
const ContentPost = React.lazy(
  () => import('./pages/content-post/content-post')
);
const Events = React.lazy(() => import('./pages/events/events'));
const GitHub = React.lazy(() => import('./pages/github/github'));
const Music = React.lazy(() => import('./pages/music/music'));
const Onboarding = React.lazy(() => import('./pages/onboarding/onboarding'));
const Portfolio = React.lazy(() => import('./pages/portfolio/portfolio'));

const AppContent: React.FC = () => {
  console.log('[AppContent] MOUNT');
  const { currentView, currentPostId } = useNavigationStore();
  const { theme, themeMode } = useAppTheme();

  React.useEffect(() => {
    // Apply background to body
    document.body.style.background =
      theme.gradients[themeMode === 'dark' ? 'dark' : 'light'].background;
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.minHeight = '100vh';
  }, [theme, themeMode]);

  // Add this useEffect for debugging
  React.useEffect(() => {
    console.log('Current view changed to:', currentView);
  }, [currentView]);

  const renderView = () => {
    console.log('Rendering view:', currentView); // Add this debug log
    switch (currentView) {
      case 'home':
        return <Home isUnderConstruction={true} />;
      case 'about':
        return <About />;
      case 'blog':
        return currentPostId ? (
          <ContentPost postId={currentPostId} />
        ) : (
          <Blog />
        );
      case 'books':
        return <Books />;
      case 'contact':
        return <ContactMe />;
      case 'events':
        return <Events />;
      case 'github':
        return currentPostId ? (
          <ContentPost postId={currentPostId} />
        ) : (
          <GitHub />
        );
      case 'music':
        return currentPostId ? (
          <ContentPost postId={currentPostId} />
        ) : (
          <Music />
        );
      case 'onboarding':
        return <Onboarding />;
      case 'portfolio':
        return currentPostId ? (
          <ContentPost postId={currentPostId} />
        ) : (
          <Portfolio />
        );
      default:
        return <Home />;
    }
  };

  return (
    <>
      <Navigation />
      <Suspense fallback={<div>Loading...</div>}>{renderView()}</Suspense>
    </>
  );
};

const App: React.FC = () => {
  // console.log('[App] MOUNT');
  // console.log('[App] render');
  return (
    <ThemeProvider>
      <FontScaleProvider>
        <AppContent />
      </FontScaleProvider>
    </ThemeProvider>
  );
};

export default App;
