import React from 'react';

import { Container } from '../../../theme/layouts/Container';

// Types
import ButtonArray from '../component/button-array';
import { H1styles, H3styles, H5styles } from '../component/typography';
import { LayoutSettings } from '../../../theme/components/header/settings/layout-settings';

// Store
import { useUserPreferencesStore } from '../../../store/store-specs/userPreferencesStore';

const OnboardingLayout: React.FC = () => {
  const {
    preferences: { userFirstName },
  } = useUserPreferencesStore();
  const HAPPY_EMOJI = '🙂';

  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <H1styles text={`Hi ${userFirstName}!`} />
      <H3styles text={`Now, could you choose both your preferred layout and reading direction for me? ${HAPPY_EMOJI}`} marginBottom='clamp(1.5rem, 2vh, 2rem)' />
      <H5styles text='(this sets how content looks on the page for you)' marginBottom='clamp(1.5rem, 2vh, 2rem)' />
      <LayoutSettings />
      <ButtonArray
        backButtonText='Name'
        nextButtonText='Font Size'
        currentView='layout'
      />
    </Container>
  );
};

export default OnboardingLayout;
