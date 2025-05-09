import React from 'react';

// Theme & Components
import { Container } from '../../../theme/layouts/Container';
import FluentButton from '../../../theme/components/button/button';
import { H1styles } from '../component/typography';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';

const OnboardingComplete: React.FC<OnboardingContentScreenProps> = ({
  setViewWithTransition,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <H1styles text='Onboarding Complete' />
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
