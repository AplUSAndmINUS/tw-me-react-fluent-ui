import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import { Typography } from '../../../theme/components/typography/typography';

// Types & Components
import { OnboardingContentScreenProps } from '../onboarding.types';
import ButtonArray from '../component/button-array';

const OnboardingAccessibility: React.FC<OnboardingContentScreenProps> = ({
  setViewWithTransition,
  skipOnboarding,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <Typography variant='h1'>Accessibility</Typography>
      <ButtonArray
        backButtonText='Theme'
        nextButtonText='Finished!'
        setViewWithTransition={setViewWithTransition}
        skipOnboarding={skipOnboarding}
      />
    </Container>
  );
};

export default OnboardingAccessibility;