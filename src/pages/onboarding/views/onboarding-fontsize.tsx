import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import { Typography } from '../../../theme/components/typography/typography';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';

const OnboardingFontSize: React.FC<OnboardingContentScreenProps> = ({
  theme,
  setViewWithTransition,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <Typography
        variant='h1'
        textAlign='center'
        fontSize='clamp(4rem, 4cqi, 6rem)'
        color={theme.palette.white}
      >
        Font Size
      </Typography>
    </Container>
  );
};

export default OnboardingFontSize;

