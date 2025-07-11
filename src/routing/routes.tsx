import React from 'react';
import { RouteObject, createBrowserRouter } from 'react-router-dom';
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
import OnboardingSkip from '../pages/onboarding/views/onboarding-skip';

// CSS Transition
import InitialLayout from '../theme/layouts/InitialLayout';

// Pages
import Home from '../pages/home/home';
import NotFound from '../pages/404/404';
import ContactMe from '../pages/contact-me/contact-me';
import Books from '../pages/books/books';
import Events from '../pages/events/events';
import GitHub from '../pages/github/github';
import Music from '../pages/music/music';
import Portfolio from '../pages/portfolio/portfolio';
import Videos from '../pages/videos/videos';
import Livestreams from '../pages/livestreams/livestreams';
import { UnifiedContentRoute } from '../theme/components/unified-content-route/unified-content-route';
import AuthScreen from '../pages/auth-screen/auth-screen';
import Services from '../pages/services/services';

// Lazy-load Blog
const Blog = React.lazy(() => import('../pages/blog/blog'));

const Loading = ({ children }: { children: React.ReactNode }) => (
  <React.Suspense
    fallback={<ProgressBar label='Loading...' description='Loading...' />}
  >
    {children}
  </React.Suspense>
);

const routes: RouteObject[] = [
  {
    path: '/',
    element: <InitialLayout />,
    children: [
      {
        path: '',
        element: <Home />,
      },
      {
        path: 'about',
        element: <Loading>{<Services currentView='about' />}</Loading>,
      },
      {
        path: 'services',
        element: <Loading>{<Services currentView='services' />}</Loading>,
        children: [
          {
            path: 'training',
            element: <Loading><Services currentView='training' /></Loading>,
          },
          {
            path: 'consulting',
            element: <Loading><Services currentView='consulting' /></Loading>,
          },
          {
            path: 'development',
            element: <Loading><Services currentView='development' /></Loading>,
          },
          {
            path: 'design',
            element: <Loading><Services currentView='design' /></Loading>,
          },
        ],
      },
      {
        path: 'blog',
        element: <Loading>{<Blog />}</Loading>,
        children: [
          {
            path: ':id',
            element: <UnifiedContentRoute />,
          },
        ],
      },
      {
        path: 'contact-me',
        element: <Loading>{<ContactMe />}</Loading>,
      },
      {
        path: 'books',
        element: <Loading>{<Books />}</Loading>,
        children: [
          {
            path: ':id',
            element: <UnifiedContentRoute />,
          },
        ],
      },
      {
        path: 'events',
        element: <Loading>{<Events />}</Loading>,
      },
      {
        path: 'github',
        element: <Loading>{<GitHub />}</Loading>,
        children: [
          {
            path: ':id',
            element: <UnifiedContentRoute />,
          },
        ],
      },
      {
        path: 'music',
        element: <Loading>{<Music />}</Loading>,
        children: [
          {
            path: ':id',
            element: <UnifiedContentRoute />,
          },
        ],
      },
      {
        path: 'my-content',
        element: <Loading>{<Portfolio isContentScreen={true} />}</Loading>,
      },
      {
        path: 'portfolio',
        element: <Loading>{<Portfolio isContentScreen={false} />}</Loading>,
        children: [
          {
            path: ':id',
            element: <UnifiedContentRoute />,
          },
        ],
      },
      {
        path: 'videos',
        element: <Loading>{<Videos />}</Loading>,
        children: [
          {
            path: ':id',
            element: <UnifiedContentRoute />,
          },
        ],
      },
      {
        path: 'livestreams',
        element: <Loading>{<Livestreams />}</Loading>,
        children: [
          {
            path: ':id',
            element: <UnifiedContentRoute />,
          },
        ],
      },
      {
        path: 'onboarding',
        element: <Onboarding />,
        children: [
          {
            path: 'animation',
            element: <OnboardingAnimation />,
          },
          {
            path: 'welcome',
            element: <OnboardingWelcome />,
          },
          {
            path: 'name',
            element: <OnboardingName />,
          },
          {
            path: 'layout',
            element: <OnboardingLayout />,
          },
          {
            path: 'font-size',
            element: <OnboardingFontSize />,
          },
          {
            path: 'theme',
            element: <OnboardingTheme />,
          },
          {
            path: 'accessibility',
            element: <OnboardingAccessibility />,
          },
          {
            path: 'complete',
            element: <OnboardingComplete />,
          },
          {
            path: 'skip',
            element: <OnboardingSkip />,
          },
        ],
      },
      {
        path: '*',
        element: <Loading>{<NotFound />}</Loading>,
      },
    ],
  },
  {
    path: '/auth',
    element: <AuthScreen />,
  },
];

export const router = createBrowserRouter(routes);
