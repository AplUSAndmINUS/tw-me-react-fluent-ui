// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// // Theme
// import { Container } from '../../theme/layouts/Container';
// import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
// import FluentStepper from '../../theme/components/stepper/stepper';

// // Store
// import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';

// // Views
// import OnboardingAnimation from './onboarding-animation/onboarding-animation';
// import OnboardingWelcome from './views/onboarding-welcome';
// import SkipView from './views/onboarding-skip';

// // Styles & Hooks
// import './onboarding.module.scss';
// import { useFadeInOutView, ViewType } from './hooks/useFadeInOutView';
// import { ROUTE_PATHS } from '@/routing/route-helpers';

// console.log('Onboarding render');
import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import { Container } from '../../theme/layouts/Container';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import StepperWithArrows from '../../theme/components/stepper/stepper';
import { ROUTES } from '../../routing/constants';
import { useFadeInOut } from '../../theme/hooks/useFadeInOut';

const onboardingPath =
  '/' + ROUTES.find((route) => route.name === 'onboarding')?.path;

const steps = [
  {
    label: 'Welcome',
    path: ROUTES.find((route) => route.name === 'onboarding-welcome')?.path,
  },
  {
    label: 'First Name',
    path: ROUTES.find((route) => route.name === 'onboarding-name')?.path,
  },
  {
    label: 'Layout',
    path: ROUTES.find((route) => route.name === 'onboarding-layout')?.path,
  },
  {
    label: 'Font Size',
    path: ROUTES.find((route) => route.name === 'onboarding-font-size')?.path,
  },
  {
    label: 'Theme',
    path: ROUTES.find((route) => route.name === 'onboarding-theme')?.path,
  },
  {
    label: 'Accessibility',
    path: ROUTES.find((route) => route.name === 'onboarding-accessibility')
      ?.path,
  },
  {
    label: 'Complete',
    path: ROUTES.find((route) => route.name === 'onboarding-complete')?.path,
  },
];

export default function OnboardingLayout() {
  console.log('[OnboardingLayout] RENDER');
  const location = useLocation();
  const [routeKey, setRouteKey] = React.useState(location.pathname);
  const [showChild, setShowChild] = React.useState(false);
  const navigate = useNavigate();
  const { style } = useFadeInOut(showChild, 300, () => {
    // After fade out, update the key to the new route and fade in
    setRouteKey(location.pathname);
    setShowChild(true);
  });

  React.useEffect(() => {
    console.log('[OnboardingLayout] MOUNT');
    console.log('onboardingPath', onboardingPath);
    if (onboardingPath === '/onboarding') {
      navigate('/onboarding/welcome');
    }
    return () => console.log('[OnboardingLayout] UNMOUNT');
  }, [navigate]);

  React.useEffect(() => {
    if (location.pathname !== routeKey) {
      setShowChild(false);
    }
  }, [location.pathname, routeKey]);

  const normalize = (path: string) => path.replace(/\/+$/, '').split('?')[0];
  const currentStep = steps.findIndex(
    (step) => normalize(location.pathname) === normalize(step?.path ?? '')
  );

  console.log('location.pathname:', location.pathname);
  steps.forEach((step, idx) => {
    console.log(`step[${idx}].path:`, step.path);
  });

  return (
    <ViewportGrid
      fullscreen
      placeItemsLeft='normal'
      leftChildren={
        <Container
          display='grid'
          gridTemplateColumns='1fr'
          gap='1rem'
          flexDirection='column'
          alignItems='center'
          justifyContent='center'
          height='100%'
          width='100%'
          maxWidth='100vw'
          boxSizing='border-box'
        >
          {location.pathname !== '/onboarding/welcome' &&
            location.pathname !== '/onboarding/skip' && (
              <div
                style={{
                  width: '100%',
                  overflowX: 'auto',
                  WebkitOverflowScrolling: 'touch',
                  marginBottom: '1rem',
                }}
              >
                <StepperWithArrows
                  steps={steps.map((step, idx) => ({
                    label: step.label,
                    description: step.label,
                    completed: currentStep > idx,
                    currentStep: currentStep === idx,
                  }))}
                />
              </div>
            )}
          {location.pathname !== '/onboarding' && (
            <div
              style={{
                ...style,
                opacity: showChild ? 1 : 0,
                display: 'flex',
                justifyContent: 'center',
                alignItems:
                  location.pathname !== '/onboarding/welcome' &&
                  location.pathname !== '/onboarding/skip'
                    ? 'start'
                    : 'center',
              }}
              key={routeKey}
            >
              <Outlet />
            </div>
          )}
        </Container>
      }
      rightChildren={null}
    />
  );
}

// export const Onboarding: React.FC = () => {
//   const { onboardingDoneOrSkipped } = useUserPreferencesStore(
//     (state) => state.preferences
//   );
//   const navigate = useNavigate();
//   const { setOnboardingDoneOrSkipped } = useUserPreferencesStore();

//   const { currentView, isFading, renderedView, setCurrentView } =
//     useFadeInOutView(
//       ['welcome', 'start', 'welcome-done'],
//       (doneOrSkipped: boolean) => {
//         setOnboardingDoneOrSkipped(doneOrSkipped);
//       },
//       (view: string) => {
//         setCurrentView(view as ViewType);
//       },
//       'welcome'
//     );

//   const handleSkipOnboarding = React.useCallback(() => {
//     setOnboardingDoneOrSkipped(true);
//     navigate(ROUTE_PATHS.onboardingSkip);
//   }, [setOnboardingDoneOrSkipped, navigate]);

//   React.useEffect(() => {
//     if (onboardingDoneOrSkipped) {
//       handleSkipOnboarding();
//     }
//   }, [onboardingDoneOrSkipped, handleSkipOnboarding]);

//   const getCurrentStep = () => {
//     switch (currentView) {
//       case 'welcome':
//       case 'start':
//       case 'welcome-done':
//         return 0;
//       case 'name':
//         return 1;
//       case 'layout':
//         return 2;
//       case 'fontSize':
//         return 3;
//       case 'theme':
//         return 4;
//       case 'accessibility':
//         return 5;
//       case 'complete':
//         return 6;
//       default:
//         return 0;
//     }
//   };

//   return (
//     <ViewportGrid
//       fullscreen
//       placeItemsLeft='normal'
//       leftChildren={
//         <Container
//           display='grid'
//           gridTemplateColumns='1fr'
//           gap='clamp(1rem, 2cqi, 2rem)'
//           flexDirection='column'
//           alignItems='center'
//           justifyContent='center'
//           height='100%'
//           maxWidth='clamp(60rem, 90vw, 70rem)'
//           style={{
//             opacity: isFading ? 0 : 1,
//             transition: 'opacity 0.7s',
//           }}
//         >
//           {currentView === ('animation' as ViewType) ? (
//             <OnboardingAnimation />
//           ) : currentView === 'skip' ? (
//             <SkipView />
//           ) : ['welcome', 'start', 'welcome-done'].includes(currentView) ? (
//             <OnboardingWelcome />
//           ) : (
//             <>
//               <FluentStepper
//                 steps={[
//                   {
//                     label: 'Welcome',
//                     description: 'Welcome',
//                     completed: getCurrentStep() > 0,
//                     currentStep: getCurrentStep() === 0,
//                   },
//                   {
//                     label: 'First Name',
//                     description: 'First Name',
//                     completed: getCurrentStep() > 1,
//                     currentStep: getCurrentStep() === 1,
//                   },
//                   {
//                     label: 'Layout',
//                     description: 'Layout',
//                     completed: getCurrentStep() > 2,
//                     currentStep: getCurrentStep() === 2,
//                   },
//                   {
//                     label: 'Font Size',
//                     description: 'Font Size',
//                     completed: getCurrentStep() > 3,
//                     currentStep: getCurrentStep() === 3,
//                   },
//                   {
//                     label: 'Theme',
//                     description: 'Theme',
//                     completed: getCurrentStep() > 4,
//                     currentStep: getCurrentStep() === 4,
//                   },
//                   {
//                     label: 'Accessibility',
//                     description: 'Accessibility',
//                     completed: getCurrentStep() > 5,
//                     currentStep: getCurrentStep() === 5,
//                   },
//                   {
//                     label: 'Complete',
//                     description: 'Complete',
//                     completed: getCurrentStep() > 5,
//                     currentStep: getCurrentStep() === 6,
//                   },
//                 ]}
//               />
//               {renderedView}
//             </>
//           )}
//         </Container>
//       }
//       rightChildren={null}
//     />
//   );
// };

// export default Onboarding;
