import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import { Typography } from '../../../theme/components/typography/typography';
import FluentButton from '../../../theme/components/button/button';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';

// Store
import { useUserPreferencesStore } from '../../../store/store-specs/userPreferencesStore';

const OnboardingName: React.FC<OnboardingContentScreenProps> = ({
  theme,
  setViewWithTransition,
  skipOnboarding,
}) => {
  const { setUserFirstName } = useUserPreferencesStore();

  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <Typography variant='h1'>Name</Typography>
      <FluentButton
        variant='primary'
        onClick={() => setViewWithTransition('layout')}
      >
        Next
      </FluentButton>
    </Container>
  );
};

export default OnboardingName;
