import React from 'react';

// Types & Components
import { Container } from '../../../theme/layouts/Container';
import { OnboardingContentScreenProps } from '../onboarding.types';
import ButtonArray from '../component/button-array';
import { H1styles } from '../component/typography';

const OnboardingAccessibility: React.FC<OnboardingContentScreenProps> = ({
  setViewWithTransition,
  skipOnboarding,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <H1styles text='Accessibility' />
      <ButtonArray
        backButtonText='Theme'
        nextButtonText='Complete!'
        setViewWithTransition={setViewWithTransition}
        skipOnboarding={skipOnboarding}
        currentView='accessibility'
      />
    </Container>
  );
};

export default OnboardingAccessibility;