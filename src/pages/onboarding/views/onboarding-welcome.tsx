import React from 'react';

import { Container } from '../../../theme/layouts/Container';
import { Typography } from '../../../theme/components/typography/typography';
import FluentButton from '../../../theme/components/button/button';

// Types
import { OnboardingContentScreenProps } from '../onboarding.types';
import '../onboarding.module.scss';

const VIEWS = ['welcome', 'start', 'done'] as const;
type ViewType = (typeof VIEWS)[number];

const OnboardingWelcome: React.FC<OnboardingContentScreenProps> = ({
  theme,
  setViewWithTransition,
  skipOnboarding,
}) => {
  const [currentView, setCurrentView] = React.useState<ViewType>('welcome');
  const [isFading, setIsFading] = React.useState(false);
  const [showSkip, setShowSkip] = React.useState(false);

  React.useEffect(() => {
    // Fading experience on initial mount
    setIsFading(true);
    const fadeInTimeout = setTimeout(() => {
      setIsFading(false);
    }, 10); // 10ms is enough to trigger the transition

    return () => clearTimeout(fadeInTimeout);
  }, []);

  React.useEffect(() => {
    // Fading experience on view change
    if (currentView === 'done') return; // Stop cycling at last view

    const fadeTimeout = setTimeout(() => {
      setIsFading(true);
      const viewTimeout = setTimeout(() => {
        // Move to next view after fade out
        const currentIdx = VIEWS.indexOf(currentView);
        setCurrentView(VIEWS[currentIdx + 1]);
        setIsFading(false);
      }, 800); // fade out duration

      return () => clearTimeout(viewTimeout);
    }, 4500);

    return () => clearTimeout(fadeTimeout);
  }, [currentView, showSkip]);

  const handleSkipOnboarding = () => {
    setShowSkip(true);
    skipOnboarding(true);
  };

  const fadeStyle = {
    opacity: isFading ? 0 : 1,
    transition: 'opacity 0.7s',
  };

  const H1styles = ({
    className,
    text,
  }: {
    className?: string;
    text: string;
  }) => (
    <Typography
      variant='h1'
      textAlign='center'
      fontSize='clamp(3rem, 4cqi, 5rem)'
      color={
        theme.isInverted ? theme.palette.white : theme.palette.themePrimary
      }
      textShadow={theme.typography.textShadows.textLight}
      marginBottom='clamp(1rem, 1cqi, 2rem)'
      className={className}
    >
      {text}
    </Typography>
  );

  const H3styles = ({
    className,
    text,
    marginBottom,
  }: {
    className?: string;
    text: string;
    marginBottom?: string;
  }) => (
    <Typography
      variant='h3'
      textAlign='center'
      fontWeight='200'
      fontVariationSettings='"wght" 300, "wdth" 200, "slnt" 0'
      fontSize='clamp(1.5rem, 3cqi, 3rem)'
      color={theme.palette.neutralPrimary}
      className={className}
      marginBottom={marginBottom}
    >
      {text}
    </Typography>
  );

  const H5styles = ({
    className,
    text,
    marginTop,
    marginBottom,
  }: {
    className?: string;
    text: string;
    marginTop?: string;
    marginBottom?: string;
  }) => (
    <Typography
      variant='h5'
      textAlign='center'
      fontWeight='200'
      fontVariationSettings='"wght" 300, "wdth" 200, "slnt" 0'
      fontSize='clamp(1rem, 1.2cqi, 2rem)'
      color={theme.palette.neutralPrimary}
      className={className}
      marginTop={marginTop}
      marginBottom={marginBottom}
    >
      {text}
    </Typography>
  );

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

  const SkipView = () => (
    <>
      <H1styles text='No problem!' />
      <H3styles text='You can always come back to this later by clicking the "Start onboarding" button in the main menu.' />
      <H3styles
        text='These settings are also available in the Settings gear.'
        className='headingStylesLastChild'
      />
    </>
  );

  const renderView = () => {
    if (showSkip) return <SkipView />;
    const view = currentView;
    if (view === 'welcome') return <WelcomeView />;
    if (view === 'start') return <StartView />;
    if (view === 'done') return <DoneView />;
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
