import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import { H1styles, H3styles, H5styles } from '../component/typography';
import FluentButton from '../../../theme/components/button/button';
import { useFadeInOutView, ViewType } from '../hooks/useFadeInOutView';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';
import '../onboarding.module.scss';
import SkipView from './onboarding-skip';

const OnboardingWelcome: React.FC<OnboardingContentScreenProps> = ({
  theme,
  setViewWithTransition,
  skipOnboarding,
}) => {
  const { currentView, isFading, showSkip, setShowSkip, setCurrentView } =
    useFadeInOutView(
      ['welcome', 'start', 'welcome-done'],
      skipOnboarding,
      setViewWithTransition,
      'welcome',
    );

  const handleSkipOnboarding = () => {
    setShowSkip(true);
    skipOnboarding(true);
  };

  const fadeStyle = {
    opacity: isFading ? 0 : 1,
    transition: 'opacity 0.7s',
  };

  const WelcomeView = () => (
    <>
      <H1styles text='welcome in!' />
      <H3styles text="I'm glad you're here :)" />
    </>
  );

  const StartView = () => (
    <>
      <H1styles text="let's get started!" />
      <H3styles text="I'll be asking you a few questions to personalize your experience while you're browsing my site." />
    </>
  );

  const DoneView = () => (
    <>
      <H1styles text="Don't worry!" />
      <H3styles text="We'll only do this once, and it'll only take a few minutes." />
      <H3styles
        text='go ahead and click on the Start button below!'
        marginBottom='clamp(1.5rem, 2cqi, 2rem)'
      />
      <FluentButton
        size='large'
        variant='primary'
        onClick={() => setViewWithTransition('name')}
        style={{ marginBottom: '2rem' }}
        nudged
      >
        let's start!
      </FluentButton>
      <H5styles
        text='(Or if you want, you can skip this at any time by clicking on this Skip button.)'
        marginTop='clamp(1rem, 1cqi, 2rem)'
        marginBottom='clamp(1rem, 1cqi, 2rem)'
      />
      <FluentButton
        size='large'
        variant='error'
        isOutlined
        onClick={(e) => {
          e.stopPropagation(); // Prevents the parent div's onClick from firing
          handleSkipOnboarding();
        }}
      >
        Skip and Go to Homepage
      </FluentButton>
    </>
  );

  const renderView = () => {
    if (showSkip) return <SkipView />;
    const view = currentView;
    if (view === 'welcome') return <WelcomeView />;
    if (view === 'start') return <StartView />;
    if (view === 'welcome-done') return <DoneView />;
    return null;
  };

  return (
    <Container
      display='flex'
      flexDirection='column'
      alignItems='center'
      justifyContent='center'
      style={fadeStyle}
    >
      {renderView()}
    </Container>
  );
};

export default OnboardingWelcome;
