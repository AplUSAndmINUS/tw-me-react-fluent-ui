import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import { H1styles, H3styles } from '../component/typography';
import { FontSizeSettings } from '../../../theme/components/header/settings/fontsize-settings';

// Types
import ButtonArray from '../component/button-array';
import { useUserPreferencesStore } from '../../../store/store-specs/userPreferencesStore';

const OnboardingFontSize: React.FC = () => {
  const {
    preferences: { userFirstName },
  } = useUserPreferencesStore();

  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <H1styles text={`Great, ${userFirstName}!`} />
      <H3styles
        text='next, adjust the slider to resize the fonts how you like.'
        marginBottom='2rem'
      />
      <FontSizeSettings isOnboarding />
      <ButtonArray
        backButtonText='Layout'
        nextButtonText='Theme'
        currentView='font-size'
      />
    </Container>
  );
};

export default OnboardingFontSize;
