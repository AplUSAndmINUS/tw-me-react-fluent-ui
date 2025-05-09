import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import { Typography } from '../../../theme/components/typography/typography';
import FluentButton from '../../../theme/components/button/button';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';

const OnboardingLayout: React.FC<OnboardingContentScreenProps> = ({
  theme,
  setViewWithTransition,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <Typography variant='h1'>Layout</Typography>
    </Container>
  );
};

export default OnboardingLayout;

