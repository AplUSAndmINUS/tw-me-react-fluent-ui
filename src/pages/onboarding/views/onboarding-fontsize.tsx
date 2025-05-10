import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import { H1styles } from '../component/typography';

// Types
import ButtonArray from '../component/button-array';

const OnboardingFontSize: React.FC = () => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <H1styles text='Font Size' />
      <ButtonArray
        backButtonText='Layout'
        nextButtonText='Theme'
        currentView='fontSize'
      />
    </Container>
  );
};

export default OnboardingFontSize;

