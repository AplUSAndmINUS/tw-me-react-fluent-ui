import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import ProgressBar from '../theme/components/progress-bar/progress-bar';

// Onboarding
import Onboarding from '../pages/onboarding/onboarding';
import OnboardingAnimation from '../pages/onboarding/onboarding-animation/onboarding-animation';
import OnboardingWelcome from '../pages/onboarding/views/onboarding-welcome';
import OnboardingName from '../pages/onboarding/views/onboarding-name';
import OnboardingLayout from '../pages/onboarding/views/onboarding-layout';
import OnboardingFontSize from '../pages/onboarding/views/onboarding-fontsize';
import OnboardingTheme from '../pages/onboarding/views/onboarding-theme';
import OnboardingAccessibility from '../pages/onboarding/views/onboarding-accessibility';
import OnboardingComplete from '../pages/onboarding/views/onboarding-complete';
import SkipView from '../pages/onboarding/views/onboarding-skip';

// CSS Transition
import { Layout } from '../App';

// Pages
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

interface RouteDefinitions {
  label?: string;
  path: string;
  menuItem?: boolean;
  element: React.ReactNode;
  children?: RouteDefinitions[];
}

const Loading = ({ children }: { children: React.ReactNode }) => (
  <React.Suspense
    fallback={<ProgressBar label='Loading...' description='Loading...' />}
  >
    {children}
  </React.Suspense>
);

export const routeDefinitions: RouteDefinitions[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '',
        label: 'Home',
        menuItem: true,
        element: <Home />,
      },
      {
        path: 'about',
        label: 'About',
        menuItem: true,
        element: <Loading>{<About />}</Loading>,
      },
      {
        path: 'blog',
        label: 'Blog',
        menuItem: true,
        element: <Loading>{<Blog />}</Loading>,
        children: [
          {
            path: ':id',
            element: <ContentPost />,
          },
        ],
      },
      {
        path: 'contact-me',
        label: 'Contact',
        menuItem: true,
        element: <Loading>{<ContactMe />}</Loading>,
      },
      {
        path: 'my-books',
        label: 'Books',
        menuItem: true,
        element: <Loading>{<Books />}</Loading>,
        children: [
          {
            path: ':id',
            element: <ContentPost />,
          },
        ],
      },
      {
        path: 'events',
        label: 'Events',
        menuItem: true,
        element: <Loading>{<Events />}</Loading>,
      },
      {
        path: 'github',
        label: 'GitHub',
        menuItem: true,
        element: <Loading>{<GitHub />}</Loading>,
        children: [
          {
            path: ':id',
            element: <ContentPost />,
          },
        ],
      },
      {
        path: 'music',
        label: 'Music',
        menuItem: true,
        element: <Loading>{<Music />}</Loading>,
        children: [
          {
            path: ':id',
            element: <ContentPost />,
          },
        ],
      },
      {
        path: 'portfolio',
        label: 'Portfolio',
        menuItem: true,
        element: <Loading>{<Portfolio />}</Loading>,
        children: [
          {
            path: ':id',
            element: <ContentPost />,
          },
        ],
      },
      {
        path: 'onboarding',
        label: 'Onboarding',
        menuItem: false,
        element: <Onboarding />,
        children: [
          {
            path: 'animation',
            label: 'Onboarding Animation',
            menuItem: false,
            element: <OnboardingAnimation />,
          },
          {
            path: 'welcome',
            label: 'Onboarding Welcome',
            menuItem: false,
            element: <OnboardingWelcome />,
          },
          {
            path: 'name',
            label: 'Onboarding Name',
            menuItem: false,
            element: <OnboardingName />,
          },
          {
            path: 'layout',
            label: 'Onboarding Layout',
            menuItem: false,
            element: <OnboardingLayout />,
          },
          {
            path: 'font-size',
            label: 'Onboarding Font Size',
            menuItem: false,
            element: <OnboardingFontSize />,
          },
          {
            path: 'theme',
            label: 'Onboarding Theme',
            menuItem: false,
            element: <OnboardingTheme />,
          },
          {
            path: 'accessibility',
            label: 'Onboarding Accessibility',
            menuItem: false,
            element: <OnboardingAccessibility />,
          },
          {
            path: 'complete',
            label: 'Onboarding Complete',
            menuItem: false,
            element: <OnboardingComplete />,
          },
          {
            path: 'skip',
            label: 'Onboarding Skip',
            menuItem: false,
            element: <SkipView />,
          },
        ],
      },
      {
        path: '*',
        label: 'Not Found',
        menuItem: false,
        element: <Loading>{<NotFound />}</Loading>,
      },
    ],
  },
];

export const router = createBrowserRouter(routeDefinitions);
