import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import { H1styles, H3styles } from '../component/typography';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';
import ButtonArray from '../component/button-array';
const OnboardingFontSize: React.FC<OnboardingContentScreenProps> = ({
  setViewWithTransition,
  skipOnboarding,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <H1styles text='Font Size' />
      <ButtonArray
        backButtonText='Layout'
        nextButtonText='Theme'
        setViewWithTransition={setViewWithTransition}
        skipOnboarding={skipOnboarding}
        currentView='fontSize'
      />
    </Container>
  );
};

export default OnboardingFontSize;

