import React from 'react';

// Theme & Components
import { Container } from '../../../theme/layouts/Container';
import { H1styles, H3styles, H5styles } from '../component/typography';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';
import ButtonArray from '../component/button-array';

const OnboardingComplete: React.FC<OnboardingContentScreenProps> = ({
  setViewWithTransition,
}) => {
  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <H1styles text='excellent!' />
      <H3styles
        text="Now, when you come back to the site, you'll see it tailored specifically for you and your needs!"
        marginBottom='1.5rem'
      />
      <H3styles text="let's dive in!" textBold marginBottom='1.5rem' />
      <H5styles
        text='(you can always make changes by clicking on the "sehttings" gear next to the top menu button)'
        marginBottom='1rem'
      />
      <ButtonArray
        showBackButton={false}
        showNextButton={false}
        showSkipButton={false}
        showGoToHomeButton={true}
        setViewWithTransition={setViewWithTransition}
        skipOnboarding={() => {}}
        currentView='complete'
      />
    </Container>
  );
};

export default OnboardingComplete;
