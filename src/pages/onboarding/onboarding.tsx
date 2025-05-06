import React from 'react';

import { FluentButton } from '../../theme/components/button/button';
import { Container } from '../../theme/layouts/Container';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import FluentStepper from '../../theme/components/stepper/stepper';
import { Typography } from '../../theme/components/typography/typography';
import { useAppTheme } from '../../theme/ThemeProvider';
import { IExtendedTheme } from '../../theme/theme';
import OnboardingAnimation from './onboarding-animation/onboarding-animation';

const handleShowView = (view: string) => {
  switch (view) {
    case 'animation':
      return <OnboardingAnimation />;
    case 'screenOne':
      return (theme: IExtendedTheme) => (
        <OnboardingContentScreenOne theme={theme} />
      );
    case 'screenTwo':
      return (theme: IExtendedTheme) => (
        <OnboardingContentScreenTwo theme={theme} />
      );
    case 'screenThree':
      return (theme: IExtendedTheme) => (
        <OnboardingContentScreenThree theme={theme} />
      );
    case 'screenFour':
      return (theme: IExtendedTheme) => (
        <OnboardingContentScreenFour theme={theme} />
      );
    case 'screenFive':
      return (theme: IExtendedTheme) => (
        <OnboardingContentScreenFive theme={theme} />
      );
    default:
      return () => null;
  }
};

export const OnboardingContentScreenOne = ({
  theme,
}: {
  theme: IExtendedTheme;
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <Typography
        variant='h1'
        textAlign='center'
        fontSize='clamp(4rem, 4cqi, 6rem)'
        color={
          theme.isInverted ? theme.palette.white : theme.palette.themePrimary
        }
        textShadow={theme.typography.fonts.h1.textShadow}
        marginBottom='clamp(0.5rem, 1cqi, 1rem)'
      >
        welcome in!
      </Typography>
      <Typography
        variant='h3'
        textAlign='center'
        fontWeight='200'
        fontVariationSettings='"wght" 300, "wdth" 200, "slnt" 0'
        fontSize='clamp(1.5rem, 3cqi, 3.5rem)'
        color={theme.palette.neutralPrimary}
        marginBottom='clamp(1rem, 2cqi, 2rem)'
      >
        I'm glad you're here :)
      </Typography>
      <FluentButton size='large' variant='primary'>
        Start
      </FluentButton>
    </Container>
  );
};

const OnboardingContentScreenTwo = ({ theme }: { theme: IExtendedTheme }) => {
  return <div>Screen Two</div>;
};

const OnboardingContentScreenThree = ({ theme }: { theme: IExtendedTheme }) => {
  return <div>Screen Three</div>;
};

const OnboardingContentScreenFour = ({ theme }: { theme: IExtendedTheme }) => {
  return <div>Screen Four</div>;
};

const OnboardingContentScreenFive = ({ theme }: { theme: IExtendedTheme }) => {
  return <div>Screen Five</div>;
};

export const Onboarding: React.FC = () => {
  console.log('[Onboarding] MOUNT');
  const [view, setView] = React.useState('animation');
  const { theme } = useAppTheme();

  // Track mount vs remount
  const didMount = React.useRef(false);
  React.useEffect(() => {
    if (didMount.current) {
      console.warn('[Onboarding] REMOUNT!');
    } else {
      console.log('[Onboarding] didMount OK');
      didMount.current = true;
    }
  }, []);

  console.log('[Onboarding] render, view:', view);

  React.useEffect(() => {
    console.log('[Onboarding] view changed:', view);
  }, [view]);

  return <OnboardingAnimation />;

  // return view === 'animation' ? (
  //   <OnboardingAnimation />
  // ) : (
  //   <ViewportGrid
  //     fullscreen
  //     placeItemsLeft='normal' // brings content to the center of the screen
  //     leftChildren={
  //       <React.Fragment>
  //         {view !== 'animation' && (
  //           <FluentStepper
  //             steps={[
  //               {
  //                 label: 'Screen One',
  //                 description: 'Screen One',
  //                 completed: false,
  //               },
  //               {
  //                 label: 'Screen Two',
  //                 description: 'Screen Two',
  //                 completed: false,
  //               },
  //               {
  //                 label: 'Screen Three',
  //                 description: 'Screen Three',
  //                 completed: false,
  //               },
  //               {
  //                 label: 'Screen Four',
  //                 description: 'Screen Four',
  //                 completed: false,
  //               },
  //               {
  //                 label: 'Screen Five',
  //                 description: 'Screen Five',
  //                 completed: false,
  //               },
  //             ]}
  //           />
  //         )}
  //         {/* {typeof renderView === 'function' ? renderView(theme) : renderView} */}
  //       </React.Fragment>
  //     }
  //     rightChildren={null}
  //   />
  // );
};

export default Onboarding;
