import React from 'react';

// Theme & Components
import { Container } from '../../../theme/layouts/Container';
import { H3styles, H5styles } from '../component/typography';
import ButtonArray from '../component/button-array';
import FluentInput from '../../../theme/components/form-elements/input/input';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';

// Store
import { useUserPreferencesStore } from '../../../store/store-specs/userPreferencesStore';

const OnboardingName: React.FC<OnboardingContentScreenProps> = ({
  setViewWithTransition,
  skipOnboarding,
}) => {
  const userFirstName = useUserPreferencesStore(
    (state) => state.preferences.userFirstName
  );
  const setUserFirstName = useUserPreferencesStore(
    (state) => state.setUserFirstName
  );

  const handleFirstNameChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setUserFirstName(event.target.value);
  };

  return (
    <Container display='flex' flexDirection='column' alignItems='center'>
      <H3styles text="what's your name?" />
      <H5styles text='(just so I know what to call you)' />
      <FluentInput
        label='First Name'
        id='first-name'
        name='first-name'
        placeholder='enter your first name'
        minLength={1}
        maxLength={20}
        required
        value={userFirstName}
        onChange={handleFirstNameChange}
      />
      <ButtonArray
        showBackButton={false}
        showNextButton={true}
        showSkipButton={true}
        nextButtonText='Layout'
        setViewWithTransition={setViewWithTransition}
        skipOnboarding={skipOnboarding}
        currentView='name'
      />
    </Container>
  );
};

export default OnboardingName;
