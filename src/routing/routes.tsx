import React from 'react';
import { createBrowserRouter as Router } from 'react-router-dom';
import ProgressBar from '../theme/components/progress-bar/progress-bar';

import { Onboarding } from '../pages/onboarding/onboarding';
import Home from '../pages/home/home';
import NotFound from '../pages/404/404';
import ContactMe from '../pages/contact-me/contact-me';
import Books from '../pages/books/books';
import Events from '../pages/events/events';
import GitHub from '../pages/github/github';
import Music from '../pages/music/music';
import Portfolio from '../pages/portfolio/portfolio';
import ContentPost from '../pages/content-post/content-post';

// Lazy-load About and Blog
const About = React.lazy(() => import('../pages/about/about'));
const Blog = React.lazy(() => import('../pages/blog/blog'));

const Loading = ({ children }: { children: React.ReactNode }) => (
  <React.Suspense fallback={<ProgressBar label='Loading...' description='Loading...' />}>
    {children}
  </React.Suspense>
);

export const router = Router([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/about',
    element: <Loading>{<About />}</Loading>,
  },
  {
    path: '/blog',
    element: <Loading>{<Blog />}</Loading>,
    children: [
      {
        path: '/blog/:id',
        element: <ContentPost postId={'myPostId'} />,
      },
    ],
  },
  {
    path: '/contact-me',
    element: <Loading>{<ContactMe />}</Loading>,
  },
  {
    path: '/my-books',
    element: <Loading>{<Books />}</Loading>,
    children: [
      {
        path: '/my-books/:id',
        element: <ContentPost postId={'myPostId'} />,
      },
    ],
  },
  {
    path: '/events',
    element: <Loading>{<Events />}</Loading>,
  },
  {
    path: '/github',
    element: <Loading>{<GitHub />}</Loading>,
    children: [
      {
        path: '/github/:id',
        element: <ContentPost postId={'myPostId'} />,
      },
    ],
  },
  {
    path: '/music',
    element: <Loading>{<Music />}</Loading>,
    children: [
      {
        path: '/music/:id',
        element: <ContentPost postId={'myPostId'} />,
      },
    ],
  },
  {
    path: '/portfolio',
    element: <Loading>{<Portfolio />}</Loading>,
    children: [
      {
        path: '/portfolio/:id',
        element: <ContentPost postId={'myPostId'} />,
      },
    ],
  },
  {
    path: '/onboarding',
    element: <Loading>{<Onboarding />}</Loading>,
  },
  {
    path: '*',
    element: <Loading>{<NotFound />}</Loading>,
  },
]);
