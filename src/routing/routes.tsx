import { createBrowserRouter as Router } from 'react-router-dom';

import { Onboarding } from '../pages/onboarding/onboarding';
import Home from '../pages/home/home';
import About from '../pages/about/about';
import NotFound from '../pages/404/404';
import Blog from '../pages/blog/blog';
import ContactMe from '../pages/contact-me/contact-me';
import Books from '../pages/books/books';
import Events from '../pages/events/events';
import GitHub from '../pages/github/github';
import Music from '../pages/music/music';
import Portfolio from '../pages/portfolio/portfolio';
import ContentPost from '@/pages/content-post/content-post';

export const router = Router([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/about',
    element: <About />,
  },
  {
    path: '/blog',
    element: <Blog />,
    children: [
      {
        path: '/blog/:id',
        element: <ContentPost postId={'myPostId'} />,
      },
    ],
  },
  {
    path: '/contact-me',
    element: <ContactMe />,
  },
  {
    path: '/my-books',
    element: <Books />,
    children: [
      {
        path: '/my-books/:id',
        element: <ContentPost postId={'myPostId'} />,
      },
    ],
  },
  {
    path: '/events',
    element: <Events />,
  },
  {
    path: '/github',
    element: <GitHub />,
    children: [
      {
        path: '/github/:id',
        element: <ContentPost postId={'myPostId'} />,
      },
    ],
  },
  {
    path: '/music',
    element: <Music />,
    children: [
      {
        path: '/music/:id',
        element: <ContentPost postId={'myPostId'} />,
      },
    ],
  },
  {
    path: '/portfolio',
    element: <Portfolio />,
    children: [
      {
        path: '/portfolio/:id',
        element: <ContentPost postId={'myPostId'} />,
      },
    ],
  },
  {
    path: '/onboarding',
    element: <Onboarding />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
