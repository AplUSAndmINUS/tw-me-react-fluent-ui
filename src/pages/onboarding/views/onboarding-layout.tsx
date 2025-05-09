import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import { Typography } from '../../../theme/components/typography/typography';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';

const OnboardingLayout: React.FC<OnboardingContentScreenProps> = ({
  theme,
  setViewWithTransition,
  skipOnboarding,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <Typography variant='h1'>Layout</Typography>
    </Container>
  );
};

export default OnboardingLayout;

