import React from 'react';

// Theme
import { useAppTheme } from '../../theme/ThemeProvider';
import { Container } from '../../theme/layouts/Container';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import FluentStepper from '../../theme/components/stepper/stepper';
import { IExtendedTheme } from '../../theme/theme';

// Store
import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';

// Views
import OnboardingAnimation from './onboarding-animation/onboarding-animation';
import OnboardingWelcome from './views/onboarding-welcome';
import OnboardingName from './views/onboarding-name';
import OnboardingLayout from './views/onboarding-layout';
import OnboardingFontSize from './views/onboarding-fontsize';
import OnboardingTheme from './views/onboarding-theme';
import OnboardingAccessibility from './views/onboarding-accessibility';
import OnboardingComplete from './views/onboarding-complete';

// Styles
import './onboarding.module.scss';

const getViewComponent = (view: string, setOnboardingDoneOrSkipped: (doneOrSkipped: boolean) => void) => {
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
    default:
      return () => null;
  }
};

export const Onboarding: React.FC = () => {
  console.log('[Onboarding] MOUNT');
  const [view, setView] = React.useState('welcome');
  const [transition, setTransition] = React.useState<
    'idle' | 'fadingOut' | 'fadingIn'
  >('idle');
  const [pendingView, setPendingView] = React.useState<string | null>(null);
  const { onboardingDoneOrSkipped, userFirstName } = useUserPreferencesStore(
    (state) => state.preferences
  );
  const { setOnboardingDoneOrSkipped, setUserFirstName } =
    useUserPreferencesStore();

  // Track mount vs remount
  const didMount = React.useRef(false);

  const setViewWithTransition = (nextView: string) => {
    setPendingView(nextView);
    setTransition('fadingOut');
  };

  React.useEffect(() => {
    if (didMount.current) {
      console.warn('[Onboarding] REMOUNT!');
    } else {
      console.log('[Onboarding] didMount OK');
      didMount.current = true;
    }
  }, []);

  React.useEffect(() => {
    if (transition === 'fadingOut' && pendingView) {
      const timeout = setTimeout(() => {
        setView(pendingView);
        setTransition('fadingIn');
      }, 300);
      return () => clearTimeout(timeout);
    }

    if (transition === 'fadingIn') {
      const timeout = setTimeout(() => {
        setTransition('idle');
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [transition, pendingView]);

  // console.log('[Onboarding] render, view:', view);

  // React.useEffect(() => {
  //   console.log('[Onboarding] view changed:', view);
  // }, [view]);

  const { theme } = useAppTheme();

  const viewComponent = getViewComponent(view, setOnboardingDoneOrSkipped);
  const renderedView =
    typeof viewComponent === 'function'
      ? viewComponent(theme, setViewWithTransition)
      : viewComponent;

  return (
    <ViewportGrid
      fullscreen
      placeItemsLeft='normal' // brings content to the center of the screen
      leftChildren={
        <Container
          display='grid'
          gridTemplateColumns='1fr'
          gap='clamp(1rem, 2cqi, 2rem)'
          flexDirection='column'
          alignItems='center'
          justifyContent='center'
          height='100%'
          maxWidth='clamp(60rem, 90vw, 70rem)'
        >
          {view === 'animation' ? (
            <OnboardingAnimation
              animationClassName={`fade-transition${transition !== 'idle' ? ' ' + transition : ''}`}
            />
          ) : view === 'welcome' ? (
            <OnboardingWelcome
              theme={theme}
              setViewWithTransition={setViewWithTransition}
              skipOnboarding={() => setOnboardingDoneOrSkipped(true)}
            />
          ) : (
            <FluentStepper
              steps={[
                {
                  label: 'Welcome',
                  description: 'Welcome',
                  completed: true,
                },
                {
                  label: 'Name',
                  description: 'Name',
                  completed: false,
                  currentStep: view === 'name',
                },
                {
                  label: 'Layout',
                  description: 'Layout',
                  completed: false,
                  currentStep: view === 'layout',
                },
                {
                  label: 'Font Size',
                  description: 'Font Size',
                  completed: false,
                  currentStep: view === 'fontSize',
                },
                {
                  label: 'Theme',
                  description: 'Theme',
                  completed: false,
                  currentStep: view === 'theme',
                },
                {
                  label: 'Accessibility',
                  description: 'Accessibility',
                  completed: false,
                  currentStep: view === 'accessibility',
                },
                {
                  label: 'Complete',
                  description: 'Complete',
                  completed: false,
                  currentStep: view === 'complete',
                },
              ]}
            />
          )}
          {renderedView}
        </Container>
      }
      rightChildren={null}
    />
  );
};

export default Onboarding;
