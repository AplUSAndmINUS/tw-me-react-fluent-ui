import React from 'react';

import { Container } from '../../../theme/layouts/Container';

// Types
import ButtonArray from '../component/button-array';
import { H1styles } from '../component/typography';

const OnboardingLayout: React.FC = () => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <H1styles text='Layout' />
      <ButtonArray
        backButtonText='Name'
        nextButtonText='Font Size'
        currentView='layout'
      />
    </Container>
  );
};

export default OnboardingLayout;
