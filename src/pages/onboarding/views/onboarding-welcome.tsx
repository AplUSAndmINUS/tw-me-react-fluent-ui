import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  useUserPreferencesStore,
  UserPreferencesState,
} from '../../../store/store-specs/userPreferencesStore';
import { ROUTES } from '../../../routing/constants';

// Components
import { Container } from '../../../theme/layouts/Container';
import { H1styles, H3styles, H5styles } from '../component/typography';
import ButtonArray from '../component/button-array';

// Styles
import '../onboarding.module.scss';

const OnboardingWelcome: React.FC = () => {
  const [view, setView] = React.useState<'welcome' | 'start' | 'welcome-done'>(
    'welcome'
  );
  const [isFading, setIsFading] = React.useState(false);
  const navigate = useNavigate();
  const { onboardingDoneOrSkipped } = useUserPreferencesStore(
    (state: UserPreferencesState) => state.preferences
  );
  const homePath = ROUTES.find((child) => child.name === 'home')?.path ?? '';
  const normalizedHomePath = homePath === '' ? '/' : `/${homePath}`;

  if (onboardingDoneOrSkipped) {
    navigate(normalizedHomePath, { replace: true });
  }

  React.useEffect(() => {
    const handleFadeInOut = () => {
      if (view === 'welcome') {
        setIsFading(true);
        const timeout = setTimeout(() => {
          setIsFading(false);
          setView('start');
        }, 2500);
        return () => clearTimeout(timeout);
      }
      if (view === 'start') {
        setIsFading(true);
        const timeout = setTimeout(() => {
          setIsFading(false);
          setView('welcome-done');
        }, 2500);
        return () => clearTimeout(timeout);
      }
      if (view === 'welcome-done') {
        setTimeout(() => {
          navigate(normalizedHomePath, {
            replace: true,
          });
        }, 2500);
      }
    };

    handleFadeInOut();
  }, [view, navigate, normalizedHomePath]);

  const fadeStyle = {
    opacity: isFading ? 0 : 1,
    transition: 'opacity 0.7s',
  };

  let content;
  if (view === 'welcome') {
    content = (
      <div>
        <H1styles text='welcome in!' />
        <H3styles text="I'm glad you're here :)" />
      </div>
    );
  } else if (view === 'start') {
    content = (
      <div>
        <H1styles text="let's get started!" />
        <H3styles text="I'll be asking you a few questions to personalize your experience while you're browsing my site." />
      </div>
    );
  } else {
    content = (
      <div>
        <H1styles text="Don't worry!" />
        <H3styles text="We'll only do this once, and it'll only take a few minutes." />
        <H3styles
          text='go ahead and click on the Start button below!'
          marginBottom='clamp(1.5rem, 2cqi, 2rem)'
        />
        <H5styles
          text='(Or if you want, you can skip this at any time by clicking on this Skip button.)'
          marginTop='clamp(1rem, 1cqi, 2rem)'
          marginBottom='clamp(1rem, 1cqi, 2rem)'
        />
        <ButtonArray
          showSkipButton={true}
          showBackButton={false}
          showNextButton={true}
          nextButtonText="let's start!"
          currentView='start'
        />
      </div>
    );
  }

  return (
    <Container
      display='flex'
      flexDirection='column'
      alignItems='center'
      justifyContent='center'
      style={fadeStyle}
    >
      {content}
    </Container>
  );
};

export default OnboardingWelcome;
