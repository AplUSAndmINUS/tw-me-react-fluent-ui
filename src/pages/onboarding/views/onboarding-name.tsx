import React from 'react';

// Theme & Components
import { Container } from '../../../theme/layouts/Container';
import { H1styles } from '../component/typography';
import ButtonArray from '../component/button-array';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';

// Store
import { useUserPreferencesStore } from '../../../store/store-specs/userPreferencesStore';

const OnboardingName: React.FC<OnboardingContentScreenProps> = ({
  setViewWithTransition,
  skipOnboarding,
}) => {
  const { setUserFirstName } = useUserPreferencesStore();

  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <H1styles text='Name' />
      <ButtonArray
        showBackButton={false}
        showNextButton={true}
        showSkipButton={true}
        nextButtonText='Layout'
        setViewWithTransition={setViewWithTransition}
        skipOnboarding={skipOnboarding}
        currentView='name'
      />
    </Container>
  );
};

export default OnboardingName;
