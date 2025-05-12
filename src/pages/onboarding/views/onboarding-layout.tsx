import React from 'react';

import { Container } from '../../../theme/layouts/Container';

// Types
import ButtonArray from '../component/button-array';
import { H1styles, H3styles } from '../component/typography';
import { FluentToggle } from '../../../theme/components/form-elements/toggle/toggle';

// Store
import { useUserPreferencesStore } from '../../../store/store-specs/userPreferencesStore';

const OnboardingLayout: React.FC = () => {
  const {
    preferences: { layoutPreference, readingDirection },
    setPreference,
  } = useUserPreferencesStore();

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
      <H1styles text='Layout' />
      <H3styles
        text='Choose left-handed mode and/or right-to-left reading, and the view will update automatically.'
        marginBottom='clamp(1.5rem, 2cqi, 2rem)'
      />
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
