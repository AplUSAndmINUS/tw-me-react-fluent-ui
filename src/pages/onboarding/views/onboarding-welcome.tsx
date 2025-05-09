import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import { Typography } from '../../../theme/components/typography/typography';
import FluentButton from '../../../theme/components/button/button';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';

const OnboardingWelcome: React.FC<OnboardingContentScreenProps> = ({
  theme,
  setViewWithTransition,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <Typography
        variant='h1'
        textAlign='center'
        fontSize='clamp(4rem, 4cqi, 6rem)'
        color={
          theme.isInverted ? theme.palette.white : theme.palette.themePrimary
        }
        textShadow={theme.typography.textShadows.textLight}
        marginBottom='clamp(0.5rem, 1cqi, 1rem)'
      >
        welcome in!
      </Typography>
      <Typography
        variant='h3'
        textAlign='center'
        fontWeight='200'
        fontVariationSettings='"wght" 300, "wdth" 200, "slnt" 0'
        fontSize='clamp(1.5rem, 3cqi, 3.5rem)'
        color={theme.palette.neutralPrimary}
        marginBottom='clamp(1rem, 2cqi, 2rem)'
      >
        I'm glad you're here :)
      </Typography>
      <FluentButton
        size='large'
        variant='primary'
        onClick={() => setViewWithTransition('screenTwo')}
      >
        Start
      </FluentButton>
    </Container>
  );
};

export default OnboardingWelcome;
