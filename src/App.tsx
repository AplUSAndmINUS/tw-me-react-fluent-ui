import React, { Suspense } from 'react';

import { useStore } from './store/store';
import { ThemeProvider } from './theme/ThemeProvider';
import { Navigation } from './theme/components/navigation/navigation';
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
const Portfolio = React.lazy(() => import('./pages/portfolio/portfolio'));

const App: React.FC = () => {
  const { currentView, currentPostId } = useStore();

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
      <ThemeProvider>
        <Navigation />
        <Suspense fallback={<div>Loading...</div>}>{renderView()}</Suspense>
      </ThemeProvider>
    </>
  );
};

export default App;
