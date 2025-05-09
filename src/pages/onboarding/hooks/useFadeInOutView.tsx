import React from 'react';

// Types
import { IExtendedTheme } from '../../../theme/theme';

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
        theme: IExtendedTheme,
        setViewWithTransition: (view: string) => void
      ) => (
        <OnboardingName
          theme={theme}
          setViewWithTransition={setViewWithTransition}
          skipOnboarding={() => setOnboardingDoneOrSkipped(true)}
        />
      );
    case 'layout':
      return (
        theme: IExtendedTheme,
        setViewWithTransition: (view: string) => void
      ) => (
        <OnboardingLayout
          theme={theme}
          setViewWithTransition={setViewWithTransition}
          skipOnboarding={() => setOnboardingDoneOrSkipped(true)}
        />
      );
    case 'fontSize':
      return (
        theme: IExtendedTheme,
        setViewWithTransition: (view: string) => void
      ) => (
        <OnboardingFontSize
          theme={theme}
          setViewWithTransition={setViewWithTransition}
          skipOnboarding={() => setOnboardingDoneOrSkipped(true)}
        />
      );
    case 'theme':
      return (
        theme: IExtendedTheme,
        setViewWithTransition: (view: string) => void
      ) => (
        <OnboardingTheme
          theme={theme}
          setViewWithTransition={setViewWithTransition}
          skipOnboarding={() => setOnboardingDoneOrSkipped(true)}
        />
      );
    case 'accessibility':
      return (
        theme: IExtendedTheme,
        setViewWithTransition: (view: string) => void
      ) => (
        <OnboardingAccessibility
          theme={theme}
          setViewWithTransition={setViewWithTransition}
          skipOnboarding={() => setOnboardingDoneOrSkipped(true)}
        />
      );
    case 'complete':
      return (
        theme: IExtendedTheme,
        setViewWithTransition: (view: string) => void
      ) => (
        <OnboardingComplete
          theme={theme}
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

  const { theme } = useAppTheme();

  const viewComponent = getViewComponent(currentView, setOnboardingDoneOrSkipped);

  const renderedView =
    typeof viewComponent === 'function'
      ? viewComponent(theme, setViewWithTransition)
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
