import React from 'react';

import { Typography } from '../../../theme/components/typography/typography';
import { FluentButton } from '../../../theme/components/button/button';
import { h1StyleSteps, h3StyleSteps } from './constants';
import { useAppTheme } from '../../../theme/ThemeProvider';
import useOnboardingAnimation from './hooks/useOnboardingAnimation';
import { ViewportGrid } from '../../../theme/layouts/ViewportGrid';

const FinalFluentButton = () => (
  <FluentButton size='large' variant='primary'>
    Start
  </FluentButton>
);

type TypingAnimationProps = {
  stage: string;
  typed: string;
  styleStep: number;
  currentStep?: any;
};

const TypingAnimation: React.FC<TypingAnimationProps> = ({ stage, typed }) => {
  const { theme } = useAppTheme();

  const typingStyles = {
    fontSize: 'clamp(1rem, 2cqi, 2rem)',
    color: theme.palette.neutralPrimary,
  };

  if (stage === 'typing') {
    return (
      <div className='onboarding-typed-animation-container'>
        <code style={typingStyles}>{typed}</code>
      </div>
    );
  }

  if (stage === 'mistake') {
    return (
      <div className='onboarding-typed-animation-container'>
        <code className='mistake-text' style={typingStyles}>
          {typed}{' '}
          <span role='img' aria-label='angry'>
            😠
          </span>
        </code>
      </div>
    );
  }

  if (stage === 'markup') {
    return (
      <div className='onboarding-typed-animation-container'>
        <code style={typingStyles}>{typed}</code>
      </div>
    );
  }

  if (stage === 'styling') {
    return (
      <div className='onboarding-typed-animation-container'>
        <code style={typingStyles}>{/* ... */}</code>
      </div>
    );
  }

  if (stage === 'success' || stage === 'completed') {
    return (
      <div className='onboarding-typed-animation-container'>
        <code className='success-text' style={typingStyles}>
          {typed}{' '}
          <span role='img' aria-label='smile'>
            😄
          </span>
          <span role='img' aria-label='confetti'>
            🎉
          </span>
        </code>
      </div>
    );
  }

  return null;
};

// Helper: progressively merge style steps
const getMergedStyle = (steps: any[], styleStep: number) =>
  steps
    .slice(0, styleStep + 1)
    .reduce((acc, curr) => ({ ...acc, ...curr }), {});

const CSSAnimation: React.FC<{
  stage: string;
  styleStep: number;
  currentStep?: any;
}> = ({ stage, styleStep, currentStep }) => {
  // Markup output (unstyled)
  if (stage === 'markup' && currentStep?.markup) {
    return (
      <div className='onboarding-css-animation-container'>
        <Typography variant='code'>{currentStep.markup}</Typography>
      </div>
    );
  }

  // Styling output (progressively styled JSX)
  if (stage === 'styling' && currentStep?.styleKey) {
    let jsx = null;
    if (currentStep.styleKey === 'styling-one') {
      const style = getMergedStyle(h1StyleSteps, styleStep);
      jsx = (
        <Typography variant='h1' style={style}>
          welcome in!
        </Typography>
      );
    } else if (currentStep.styleKey === 'styling-two') {
      const style = getMergedStyle(h3StyleSteps, styleStep);
      jsx = (
        <Typography variant='h3' textAlign='center' style={style}>
          I'm glad you're here :)
        </Typography>
      );
    } else if (currentStep.styleKey === 'styling-three') {
      // You can create a similar array for button styles if needed
      // For now, just show a progressively styled button
      // Replace with your button style steps if you have them
      jsx = (
        <button
          style={getMergedStyle(
            require('../constants').buttonStyleSteps,
            styleStep
          )}
        >
          Start
        </button>
      );

      if (currentStep.styleKey === currentStep.styleKey.length - 1) {
        jsx = <FinalFluentButton />;
      }
    }
    return <div className='onboarding-css-animation-container'>{jsx}</div>;
  }

  // Final output (fully styled)
  if (stage === 'completed') {
    return (
      <div className='onboarding-css-animation-container'>
        <Typography
          variant='h1'
          style={getMergedStyle(h1StyleSteps, h1StyleSteps.length - 1)}
        >
          welcome in!
        </Typography>
        <Typography
          variant='h3'
          textAlign='center'
          style={getMergedStyle(h3StyleSteps, h3StyleSteps.length - 1)}
        >
          I'm glad you're here :)
        </Typography>
        <FluentButton size='large' variant='primary'>
          Start
        </FluentButton>
      </div>
    );
  }

  // Default fallback
  return <div className='onboarding-css-animation-container' />;
};

const OnboardingAnimation: React.FC = () => {
  const { phase, styleStep, displayedText, currentStep } =
    useOnboardingAnimation();

  return (
    <ViewportGrid
      leftChildren={
        <TypingAnimation
          stage={phase}
          typed={displayedText}
          styleStep={styleStep}
        />
      }
      rightChildren={
        <CSSAnimation
          stage={phase}
          styleStep={styleStep}
          currentStep={currentStep}
        />
      }
    />
  );
};

export default OnboardingAnimation;
