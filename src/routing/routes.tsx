import React from 'react';
import { RouteObject, createBrowserRouter } from 'react-router-dom';
import { mergeStyles } from '@fluentui/react';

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
import AuthScreen from '../pages/auth-screen/auth-screen';
import Services from '../pages/services/services';
import PageWrapper from '../pages/page-wrapper/page-wrapper';
import { UnifiedContentPage } from '../pages/unified-content-page/unified-content-page';
import ProgressBar from '../theme/components/progress-bar/progress-bar';
import { useAppTheme } from '../theme/hooks/useAppTheme';

const Loading = ({ children }: { children: React.ReactNode }) => {
  const { theme } = useAppTheme();

  const styles = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    backgroundColor: 'transparent',
    color: theme.palette.neutralPrimary,
  });

  return (
    <div className={styles}>
      <React.Suspense
        fallback={
          <ProgressBar
            label='Loading...'
            description='Loading...'
          />
        }
      >
        {children}
      </React.Suspense>
    </div>
  );
}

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
            path: 'personal-training',
            element: (
              <PageWrapper>
                <Services currentView='personal-training' />
              </PageWrapper>
            ),
          },
          {
            path: 'education-training',
            element: (
              <PageWrapper>
                <Services currentView='education-training' />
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
        element: <UnifiedContentPage contentType='blog' />,
        children: [
          {
            path: ':id',
            element: <></>, // Content is handled by UnifiedContentPage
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
        element: <UnifiedContentPage contentType='books' />,
        children: [
          {
            path: ':id',
            element: <></>, // Content is handled by UnifiedContentPage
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
        element: <UnifiedContentPage contentType='github' />,
        children: [
          {
            path: ':id',
            element: <></>, // Content is handled by UnifiedContentPage
          },
        ],
      },
      {
        path: 'music',
        element: <UnifiedContentPage contentType='music' />,
        children: [
          {
            path: ':id',
            element: <></>, // Content is handled by UnifiedContentPage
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
            <Portfolio isContentScreen={false} />
          </Loading>
        ),
        children: [
          {
            path: ':id',
            element: <></>, // Portfolio handles its own routing
          },
        ],
      },
      {
        path: 'videos',
        element: <UnifiedContentPage contentType='videos' />,
        children: [
          {
            path: ':id',
            element: <></>, // Content is handled by UnifiedContentPage
          },
        ],
      },
      {
        path: 'livestreams',
        element: <UnifiedContentPage contentType='livestreams' />,
        children: [
          {
            path: ':id',
            element: <></>, // Content is handled by UnifiedContentPage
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
