import React from 'react';

import { H1styles, H3styles } from '../component/typography';
import { Container } from '../../../theme/layouts/Container';
import ButtonArray from '../component/button-array';

const OnboardingSkip: React.FC = () => {
  return (
    <Container
      display='flex'
      flexDirection='column'
      alignItems='center'
      justifyContent='center'
    >
      <H1styles text='No problem!' />
      <H3styles text='You can always come back to this later by clicking the "Start onboarding" button in the main menu.' />
      <H3styles text='These settings are also available in the Settings gear.' />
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
