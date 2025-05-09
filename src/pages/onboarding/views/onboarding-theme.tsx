import React from 'react';

// Theme
import { Container } from '../../../theme/layouts/Container';
import { Typography } from '../../../theme/components/typography/typography';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';

// Component
import ButtonArray from '../component/button-array';

const OnboardingTheme: React.FC<OnboardingContentScreenProps> = ({
  theme,
  setViewWithTransition,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <Typography variant='h1'>Theme</Typography>
      <ButtonArray
        backButtonText='Name'
        nextButtonText='Font Size'
        theme={theme}
        setViewWithTransition={setViewWithTransition}
      />
    </Container>
  );
};

export default OnboardingTheme;
