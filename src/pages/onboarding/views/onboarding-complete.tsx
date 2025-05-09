import React from 'react';

// Theme
import { Container } from '../../../theme/layouts/Container';
import { Typography } from '../../../theme/components/typography/typography';
import FluentButton from '../../../theme/components/button/button';

// Types & Components
import { OnboardingContentScreenProps } from '../onboarding.types';

const OnboardingComplete: React.FC<OnboardingContentScreenProps> = ({
  theme,
  setViewWithTransition,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <Typography variant='h1'>Onboarding Complete</Typography>
      <FluentButton
        variant='primary'
        onClick={() => setViewWithTransition('layout')}
      >
        Go to Home Page
      </FluentButton>
    </Container>
  );
};

export default OnboardingComplete;
