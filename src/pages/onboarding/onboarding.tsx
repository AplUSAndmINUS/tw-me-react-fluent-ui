import React from 'react';

// Theme
import { Container } from '../../theme/layouts/Container';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import FluentStepper from '../../theme/components/stepper/stepper';

// Store
import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';

// Views
import OnboardingAnimation from './onboarding-animation/onboarding-animation';
import OnboardingWelcome from './views/onboarding-welcome';
import SkipView from './views/onboarding-skip';

// Styles & Hooks
import './onboarding.module.scss';
import { useFadeInOutView, ViewType } from './hooks/useFadeInOutView';

console.log('Onboarding render');

export const Onboarding: React.FC = () => {
  const { onboardingDoneOrSkipped } = useUserPreferencesStore(
    (state) => state.preferences
  );
  const { setOnboardingDoneOrSkipped } = useUserPreferencesStore();

  const { currentView, isFading, renderedView, setCurrentView } =
    useFadeInOutView(
      ['welcome', 'start', 'welcome-done'],
      (doneOrSkipped: boolean) => {
        setOnboardingDoneOrSkipped(doneOrSkipped);
      },
      (view: string) => {
        setCurrentView(view as ViewType);
      },
      'welcome'
    );

  const setViewWithTransition = React.useCallback(
    (nextView: string) => {
      setCurrentView(nextView as ViewType);
    },
    [setCurrentView]
  );

  const handleSkipOnboarding = React.useCallback(() => {
    setOnboardingDoneOrSkipped(true);
    setViewWithTransition('skip');
  }, [setOnboardingDoneOrSkipped, setViewWithTransition]);

  React.useEffect(() => {
    if (onboardingDoneOrSkipped) {
      setViewWithTransition('skip');
    }
  }, [onboardingDoneOrSkipped, setViewWithTransition]);

  const getCurrentStep = () => {
    switch (currentView) {
      case 'welcome':
      case 'start':
      case 'welcome-done':
        return 0;
      case 'name':
        return 1;
      case 'layout':
        return 2;
      case 'fontSize':
        return 3;
      case 'theme':
        return 4;
      case 'accessibility':
        return 5;
      case 'complete':
        return 6;
      default:
        return 0;
    }
  };

  return (
    <ViewportGrid
      fullscreen
      placeItemsLeft='normal'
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
          style={{
            opacity: isFading ? 0 : 1,
            transition: 'opacity 0.7s',
          }}
        >
          {currentView === ('animation' as ViewType) ? (
            <OnboardingAnimation />
          ) : currentView === 'skip' ? (
            <SkipView />
          ) : ['welcome', 'start', 'welcome-done'].includes(currentView) ? (
            <OnboardingWelcome
              setViewWithTransition={setViewWithTransition}
              skipOnboarding={handleSkipOnboarding}
            />
          ) : (
            <>
              <FluentStepper
                steps={[
                  {
                    label: 'Welcome',
                    description: 'Welcome',
                    completed: getCurrentStep() > 0,
                    currentStep: getCurrentStep() === 0,
                  },
                  {
                    label: 'First Name',
                    description: 'First Name',
                    completed: getCurrentStep() > 1,
                    currentStep: getCurrentStep() === 1,
                  },
                  {
                    label: 'Layout',
                    description: 'Layout',
                    completed: getCurrentStep() > 2,
                    currentStep: getCurrentStep() === 2,
                  },
                  {
                    label: 'Font Size',
                    description: 'Font Size',
                    completed: getCurrentStep() > 3,
                    currentStep: getCurrentStep() === 3,
                  },
                  {
                    label: 'Theme',
                    description: 'Theme',
                    completed: getCurrentStep() > 4,
                    currentStep: getCurrentStep() === 4,
                  },
                  {
                    label: 'Accessibility',
                    description: 'Accessibility',
                    completed: getCurrentStep() > 5,
                    currentStep: getCurrentStep() === 5,
                  },
                  {
                    label: 'Complete',
                    description: 'Complete',
                    completed: getCurrentStep() > 5,
                    currentStep: getCurrentStep() === 6,
                  },
                ]}
              />
              {renderedView}
            </>
          )}
        </Container>
      }
      rightChildren={null}
    />
  );
};

export default Onboarding;
