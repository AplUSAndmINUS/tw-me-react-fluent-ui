import React from 'react';

// Hooks
import { useAppTheme } from '../../../theme/ThemeProvider';

// Components
import OnboardingName from '../views/onboarding-name';
import OnboardingLayout from '../views/onboarding-layout';
import OnboardingFontSize from '../views/onboarding-fontsize';
import OnboardingTheme from '../views/onboarding-theme';
import OnboardingAccessibility from '../views/onboarding-accessibility';
import OnboardingComplete from '../views/onboarding-complete';
import SkipView from '../views/onboarding-skip';

export type ViewType =
  | 'welcome'
  | 'start'
  | 'welcome-done'
  | 'name'
  | 'layout'
  | 'fontSize'
  | 'theme'
  | 'accessibility'
  | 'complete'
  | 'skip';

const VIEWS: ViewType[] = [
  'welcome',
  'start',
  'welcome-done',
  'name',
  'layout',
  'fontSize',
  'theme',
  'accessibility',
  'complete',
  'skip',
];

const getViewComponent = (
  view: string,
  setOnboardingDoneOrSkipped: (doneOrSkipped: boolean) => void
) => {
  switch (view) {
    case 'name':
      return (
        setViewWithTransition: (view: string) => void
      ) => (
        <OnboardingName
          setViewWithTransition={setViewWithTransition}
          skipOnboarding={() => setOnboardingDoneOrSkipped(true)}
        />
      );
    case 'layout':
      return (
        setViewWithTransition: (view: string) => void
      ) => (
        <OnboardingLayout
          setViewWithTransition={setViewWithTransition}
          skipOnboarding={() => setOnboardingDoneOrSkipped(true)}
        />
      );
    case 'fontSize':
      return (
        setViewWithTransition: (view: string) => void
      ) => (
        <OnboardingFontSize
          setViewWithTransition={setViewWithTransition}
          skipOnboarding={() => setOnboardingDoneOrSkipped(true)}
        />
      );
    case 'theme':
      return (
        setViewWithTransition: (view: string) => void
      ) => (
        <OnboardingTheme
          setViewWithTransition={setViewWithTransition}
          skipOnboarding={() => setOnboardingDoneOrSkipped(true)}
        />
      );
    case 'accessibility':
      return (
        setViewWithTransition: (view: string) => void
      ) => (
        <OnboardingAccessibility
          setViewWithTransition={setViewWithTransition}
          skipOnboarding={() => setOnboardingDoneOrSkipped(true)}
        />
      );
    case 'complete':
      return (
        setViewWithTransition: (view: string) => void
      ) => (
        <OnboardingComplete
          setViewWithTransition={setViewWithTransition}
          skipOnboarding={() => setOnboardingDoneOrSkipped(true)}
        />
      );
    case 'skip':
      return <SkipView />;
    default:
      return () => null;
  }
};

export const useFadeInOutView = (
  autoAdvanceViews: ViewType[] = ['welcome', 'start', 'welcome-done'],
  setOnboardingDoneOrSkipped: (doneOrSkipped: boolean) => void,
  setViewWithTransition: (view: string) => void,
  initialView?: ViewType,
  fadeDuration?: number,
  displayDuration?: number,
) => {
  const [currentView, setCurrentView] = React.useState<ViewType>(initialView || 'welcome');
  const [isFading, setIsFading] = React.useState(false);
  const [showSkip, setShowSkip] = React.useState(false);
  console.log('currentView', currentView);

  const viewComponent = getViewComponent(currentView, setOnboardingDoneOrSkipped);

  const renderedView =
    typeof viewComponent === 'function'
      ? viewComponent(setViewWithTransition)
      : viewComponent;

  // Initial fade-in
  React.useEffect(() => {
    setIsFading(true);
    const fadeInTimeout = setTimeout(() => setIsFading(false), 10);
    return () => clearTimeout(fadeInTimeout);
  }, []);

  // Auto-advance for certain views
  React.useEffect(() => {
    if (showSkip) return;
    if (currentView === 'welcome-done') return;
    if (!autoAdvanceViews.includes(currentView)) return;

    const fadeTimeout = setTimeout(() => {
      setIsFading(true);
      const viewTimeout = setTimeout(() => {
        const currentIdx = VIEWS.indexOf(currentView);
        setCurrentView(VIEWS[currentIdx + 1]);
        setIsFading(false);
      }, fadeDuration || 800);

      return () => clearTimeout(viewTimeout);
    }, displayDuration || 4500);

    return () => clearTimeout(fadeTimeout);
  }, [currentView, showSkip, autoAdvanceViews, fadeDuration, displayDuration]);

  // Helper to manually set view with fade
  const setViewWithFade = (nextView: ViewType) => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentView(nextView);
      setIsFading(false);
    }, fadeDuration || 800);
  };

  return {
    currentView,
    isFading,
    showSkip,
    renderedView,
    setShowSkip,
    setCurrentView: setViewWithFade,
    rawSetCurrentView: setCurrentView, // if you ever need to set instantly
  };
};
