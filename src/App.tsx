import React, { Suspense, useState } from 'react';
import { useStore } from './store/store';
import { MenuOverlay } from './theme/components/menu-overlay/menu-overlay';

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
const Portfolio = React.lazy(() => import('./pages/portfolio/portfolio'));

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentView, currentPostId } = useStore();

  const handleMenuClose = () => setIsMenuOpen(false);
  const handleMenuOpen = () => setIsMenuOpen(true);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home />;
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
      <MenuOverlay isOpen={isMenuOpen} onClose={handleMenuClose} />
      <Suspense fallback={<div>Loading...</div>}>{renderView()}</Suspense>
    </>
  );
};

export default App;
