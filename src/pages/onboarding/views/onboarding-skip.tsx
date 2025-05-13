import React from 'react';

import { H1styles, H3styles } from '../component/typography';
import { Container } from '../../../theme/layouts/Container';
import ButtonArray from '../component/button-array';

const SkipContent: React.FC = () => {
  return (
    <Container>
      <H1styles text='No problem!' />
      <H3styles text='These settings are available in the Settings gear if you wish to enable them later.' />
    </Container>
  );
};

const OnboardingSkip: React.FC = () => {
  return (
    <Container
      display='flex'
      flexDirection='column'
      alignItems='center'
      justifyContent='center'
    >
      <SkipContent />
      <ButtonArray
        showBackButton={false}
        showNextButton={false}
        showSkipButton={false}
        showGoToHomeButton={true}
        currentView='skip'
      />
    </Container>
  );
};
  
export default OnboardingSkip;
