import React from 'react';

// Theme
import { Container } from '../../../theme/layouts/Container';
import { H1styles, H3styles } from '../component/typography';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';

// Component
import ButtonArray from '../component/button-array';

const OnboardingTheme: React.FC<OnboardingContentScreenProps> = ({
  setViewWithTransition,
  skipOnboarding,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <H1styles text='Theme' />
      <ButtonArray
        backButtonText='Font Size'
        nextButtonText='Accessibility'
        setViewWithTransition={setViewWithTransition}
        skipOnboarding={skipOnboarding}
        currentView='theme'
      />
    </Container>
  );
};

export default OnboardingTheme;
