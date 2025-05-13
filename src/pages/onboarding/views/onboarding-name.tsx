import React from 'react';
import { useNavigate } from 'react-router-dom';

// Theme & Components
import { Container } from '../../../theme/layouts/Container';
import { H1styles, H3styles, H5styles } from '../component/typography';
import ButtonArray from '../component/button-array';
import FluentInput from '../../../theme/components/form-elements/input/input';

// Store
import { useUserPreferencesStore } from '../../../store/store-specs/userPreferencesStore';

const OnboardingName: React.FC = () => {
  const userFirstName = useUserPreferencesStore(
    (state) => state.preferences.userFirstName
  );
  const setUserFirstName = useUserPreferencesStore(
    (state) => state.setUserFirstName
  );
  const [localFirstName, setLocalFirstName] = React.useState(
    userFirstName || ''
  );

  const handleFirstNameChange = (value: string) => {
    setLocalFirstName(value);
  };
  const navigate = useNavigate();

  // Update store only when component unmounts or when moving to next step
  React.useEffect(() => {
    return () => {
      if (localFirstName) {
        setUserFirstName(localFirstName);
      }
    };
  }, [localFirstName, setUserFirstName]);

  React.useEffect(() => {
    console.log('OnboardingName MOUNT');
    return () => console.log('OnboardingName UNMOUNT');
  }, []);

  return (
    <Container
      display='flex'
      flexDirection='column'
      alignItems='center'
      width='100%'
    >
      <H1styles text="let's get started!" />
      <H3styles text="what's your name?" />
      <H5styles text='(just so I know what to call you)' />
      <div
        className='w-50'
        style={{
          paddingBottom: '1.25rem',
        }}
      >
        <FluentInput
          label='First Name'
          id='first-name'
          name='first-name'
          placeholder='enter your first name'
          minLength={1}
          maxLength={20}
          required
          value={localFirstName}
          tabIndex={0}
          onChange={handleFirstNameChange}
          pattern='^[a-zA-Z -]+$'
        />
      </div>
      <ButtonArray
        showBackButton={false}
        showNextButton={true}
        showSkipButton={true}
        nextButtonText='Layout'
        currentView='name'
        onNext={() => {
          setUserFirstName(localFirstName);
          navigate('/onboarding/layout');
        }}
      />
    </Container>
  );
};

export default OnboardingName;
