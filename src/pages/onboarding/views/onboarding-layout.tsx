import React from 'react';

import { Container } from '../../../theme/layouts/Container';

// Types
import ButtonArray from '../component/button-array';
import { H1styles, H3styles, H5styles } from '../component/typography';
import { FluentToggle } from '../../../theme/components/form-elements/toggle/toggle';

// Store
import { useUserPreferencesStore } from '../../../store/store-specs/userPreferencesStore';

const OnboardingLayout: React.FC = () => {
  const {
    preferences: { layoutPreference, readingDirection, userFirstName },
    setPreference,
  } = useUserPreferencesStore();
  const HAPPY_EMOJI = '🙂';

  const handleLayoutToggle = () => {
    setPreference(
      'layoutPreference',
      layoutPreference === 'left-handed' ? 'right-handed' : 'left-handed'
    );
  };

  const handleDirectionToggle = () => {
    setPreference(
      'readingDirection',
      readingDirection === 'rtl' ? 'ltr' : 'rtl'
    );
  };

  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <H1styles text={`Hi ${userFirstName}!`} />
      <H3styles text={`Now, could you choose both your preferred layout and reading direction for me? ${HAPPY_EMOJI}`} marginBottom='clamp(1.5rem, 2vh, 2rem)' />
      <H5styles text='(this sets how content looks on the page for you)' marginBottom='clamp(1.5rem, 2vh, 2rem)' />
      <Container
        display='flex'
        flexDirection='column'
        alignItems='start'
        width='50%'
        margin='0 auto'
        marginBottom='2rem'
      >
        <FluentToggle
          label='Display content for left-handed people'
          checked={layoutPreference === 'left-handed'}
          onChange={handleLayoutToggle}
        />
        <FluentToggle
          label='Show content read right-to-left'
          checked={readingDirection === 'rtl'}
          onChange={handleDirectionToggle}
        />
      </Container>
      <ButtonArray
        backButtonText='Name'
        nextButtonText='Font Size'
        currentView='layout'
      />
    </Container>
  );
};

export default OnboardingLayout;
