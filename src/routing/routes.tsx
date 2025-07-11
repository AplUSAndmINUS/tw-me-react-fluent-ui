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
import Events from '../pages/events/events';
import Portfolio from '../pages/portfolio/portfolio';
import { UnifiedContentRoute } from '../theme/components/unified-content-route/unified-content-route';
import AuthScreen from '../pages/auth-screen/auth-screen';
import Services from '../pages/services/services';
import PageWrapper from '../pages/page-wrapper/page-wrapper';
import { GenericContentPage } from '../pages/generic-content-page/generic-content-page';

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
        element: (
          <Loading>
            <PageWrapper>
              <Services currentView='about' />
            </PageWrapper>
          </Loading>
        ),
      },
      {
        path: 'services',
        element: (
          <Loading>
            <PageWrapper>
              <Services currentView='services' />
            </PageWrapper>
          </Loading>
        ),
        children: [
          {
            path: 'training',
            element: (
              <PageWrapper>
                <Services currentView='training' />
              </PageWrapper>
            ),
          },
          {
            path: 'consulting',
            element: (
              <PageWrapper>
                <Services currentView='consulting' />
              </PageWrapper>
            ),
          },
          {
            path: 'development',
            element: (
              <PageWrapper>
                <Services currentView='development' />
              </PageWrapper>
            ),
          },
          {
            path: 'design',
            element: (
              <PageWrapper>
                <Services currentView='design' />
              </PageWrapper>
            ),
          },
        ],
      },
      {
        path: 'blog',
        element: (
          <Loading>
            <PageWrapper>
              <GenericContentPage contentType='blog' />
            </PageWrapper>
          </Loading>
        ),
        children: [
          {
            path: ':id',
            element: <UnifiedContentRoute />,
          },
        ],
      },
      {
        path: 'contact-me',
        element: (
          <Loading>
            <PageWrapper>
              <ContactMe />
            </PageWrapper>
          </Loading>
        ),
      },
      {
        path: 'books',
        element: (
          <Loading>
            <PageWrapper>
              <GenericContentPage contentType='books' />
            </PageWrapper>
          </Loading>
        ),
        children: [
          {
            path: ':id',
            element: <UnifiedContentRoute />,
          },
        ],
      },
      {
        path: 'events',
        element: (
          <Loading>
            <PageWrapper>
              <Events />
            </PageWrapper>
          </Loading>
        ),
      },
      {
        path: 'github',
        element: (
          <Loading>
            <PageWrapper>
              <GenericContentPage contentType='github' />
            </PageWrapper>
          </Loading>
        ),
        children: [
          {
            path: ':id',
            element: <UnifiedContentRoute />,
          },
        ],
      },
      {
        path: 'music',
        element: (
          <Loading>
            <PageWrapper>
              <GenericContentPage contentType='music' />
            </PageWrapper>
          </Loading>
        ),
        children: [
          {
            path: ':id',
            element: <UnifiedContentRoute />,
          },
        ],
      },
      {
        path: 'my-content',
        element: (
          <Loading>
            <PageWrapper>
              <Portfolio isContentScreen={true} />
            </PageWrapper>
          </Loading>
        ),
      },
      {
        path: 'portfolio',
        element: (
          <Loading>
            <PageWrapper>
              <Portfolio isContentScreen={false} />
            </PageWrapper>
          </Loading>
        ),
        children: [
          {
            path: ':id',
            element: <UnifiedContentRoute />,
          },
        ],
      },
      {
        path: 'videos',
        element: (
          <Loading>
            <PageWrapper>
              <GenericContentPage contentType='videos' />
            </PageWrapper>
          </Loading>
        ),
        children: [
          {
            path: ':id',
            element: <UnifiedContentRoute />,
          },
        ],
      },
      {
        path: 'livestreams',
        element: (
          <Loading>
            <PageWrapper>
              <GenericContentPage contentType='livestreams' />
            </PageWrapper>
          </Loading>
        ),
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
