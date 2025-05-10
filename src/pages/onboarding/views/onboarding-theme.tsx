import React from 'react';

// Theme
import { Container } from '../../../theme/layouts/Container';
import { H1styles } from '../component/typography';

// Component
import ButtonArray from '../component/button-array';

const OnboardingTheme: React.FC = () => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <H1styles text='Theme' />
      <ButtonArray
        backButtonText='Font Size'
        nextButtonText='Accessibility'
        currentView='theme'
      />
    </Container>
  );
};

export default OnboardingTheme;
