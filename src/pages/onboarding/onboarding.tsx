import React from 'react';

import { FluentButton } from '../../theme/components/button/button';
import { ViewportGrid } from '../../theme/layouts/ViewportGrid';
import { Typography } from '../../theme/components/typography/typography';
import { useAppTheme } from '../../theme/ThemeProvider';

const OnboardingContentScreenOne = () => {
  const { theme } = useAppTheme();

  return (
    <div>
      <Typography
        variant='h1'
        textAlign='center'
        fontSize='clamp(4rem, 4cqi, 6rem)'
        color={theme.isInverted ? theme.palette.white : theme.palette.themePrimary}
        textShadow={theme.typography.fonts.h1.textShadow}
        marginBottom='clamp(0.5rem, 1cqi, 1rem)'
      >
        well hi there!
      </Typography>
      <Typography
        variant='h3'
        textAlign='center'
        fontWeight='200'
        fontVariationSettings='"wght" 300, "wdth" 200, "slnt" 0'
        fontSize='clamp(1.5rem, 3cqi, 3.5rem)'
        color={theme.palette.neutralPrimary}
      >
        I'm glad you're here
      </Typography>
      <FluentButton>Start</FluentButton>
    </div>
  );
};

const OnboardingContentScreenTwo = () => {
  return <div>Screen Two</div>;
};

const OnboardingContentScreenThree = () => {
  return <div>Screen Three</div>;
};

const OnboardingContentScreenFour = () => {
  return <div>Screen Four</div>;
};

const OnboardingContentScreenFive = () => {
  return <div>Screen Five</div>;
};

export const Onboarding: React.FC = () => {
  return (
    <ViewportGrid
      fullscreen
      leftChildren={<OnboardingContentScreenOne />}
      rightChildren={null}
    />
  );
};

export default Onboarding;
