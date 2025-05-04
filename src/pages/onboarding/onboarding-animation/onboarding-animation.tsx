import React from 'react';

// Components
import { OnboardingContentScreenOne } from '../onboarding';
import { useAppTheme } from '../../../theme/ThemeProvider';
import { FluentButton } from '../../../theme/components/button/button';
import { Typography } from '../../../theme/components/typography/typography';
import { IExtendedTheme } from '../../../theme/theme';

// Hooks
import {
  getCurrentH1Props,
  getCurrentH3Props,
  getCurrentButtonProps,
  getCurrentMarkup,
  getStyleStepLength,
  getCurrentText,
  getCurrentCSS,
  getVariant,
} from './hooks/useHooks';

// Constants
import { h1StyleSteps, h3StyleSteps } from './constants';

// Styles
import './onboarding-animation.module.scss';

export const AnimationOneJSX = (theme: IExtendedTheme) => (
  <Typography variant='h1' {...getCurrentH1Props(h1StyleSteps.length - 1)}>
    welcome in!
  </Typography>
);

export const AnimationTwoJSX = (theme: IExtendedTheme) => (
  <Typography
    variant='h3'
    textAlign='center'
    {...getCurrentH3Props(h3StyleSteps.length - 1)}
  >
    I'm glad you're here :)
  </Typography>
);

export const AnimatedButton = (step: number) => (
  <button {...getCurrentButtonProps(step)}>Start</button>
);

const FinalFluentButton = () => (
  <FluentButton size='large' variant='primary'>
    Start
  </FluentButton>
);

export const OnboardingAnimation: React.FC = () => {
  const [typed, setTyped] = React.useState('');
  const [stage, setStage] = React.useState<
    | 'typing-one'
    | 'typing-two'
    | 'typing-three'
    | 'markup-one'
    | 'markup-two'
    | 'markup-three'
    | 'styling-one'
    | 'styling-two'
    | 'styling-three'
    | 'fadeout-one'
    | 'fadeout-two'
    | 'fadeout-three'
    | 'final-one'
    | 'final-two'
    | 'final-three'
    | 'completed'
  >('typing-one');
  const [styleStep, setStyleStep] = React.useState(0);
  const { theme } = useAppTheme();

  // Typewriter effect
  React.useEffect(() => {
    const fullText = getCurrentText(stage);
    if (stage.includes('typing') && typed.length < fullText.length) {
      const timeout = setTimeout(() => {
        setTyped(fullText.slice(0, typed.length + 1));
      }, 80);
      return () => clearTimeout(timeout);
    }
    if (stage.includes('typing') && typed.length === fullText.length) {
      let nextStage = stage.replace('typing', 'styling') as typeof stage;
      setTimeout(() => setStage(nextStage), 500);
    }
  }, [typed, stage]);

  // Progressive styling
  React.useEffect(() => {
    if (stage.includes('styling') && styleStep < getStyleStepLength(stage)) {
      const timeout = setTimeout(() => setStyleStep(styleStep + 1), 400);
      return () => clearTimeout(timeout);
    }
    if (stage.includes('styling') && styleStep === getStyleStepLength(stage)) {
      let nextStage = stage.replace('styling', 'fadeout') as typeof stage;
      setTimeout(() => setStage(nextStage), 600);
    }
  }, [stage, styleStep]);

  // Fade out, then show final
  React.useEffect(() => {
    if (stage.includes('fadeout')) {
      let nextStage = stage.replace('fadeout', 'final') as typeof stage;
      setTimeout(() => setStage(nextStage), 700);
    }
  }, [stage]);

  React.useEffect(() => {
    if (stage === 'typing-two' || stage === 'typing-three') {
      setTyped('');
      setStyleStep(0);
    }
  }, [stage]);

  React.useEffect(() => {
    if (
      stage === 'styling-one' ||
      stage === 'styling-two' ||
      stage === 'styling-three'
    ) {
      setStyleStep(0);
    }
  }, [stage]);

  return (
    <div className='main-container'>
      {/* Typing animation (code being typed) */}
      <div className='onboarding-typed-animation-container'>
        {(stage.includes('typing') || stage.includes('markup')) && (
          <Typography variant='code'>{typed}</Typography>
        )}
      </div>

      {/* Markup code being typed */}
      {stage.includes('markup') && (
        <Typography variant='code'>{getCurrentMarkup(stage)}</Typography>
      )}

      {/* CSS code being typed and added line by line */}
      {stage.includes('styling') && (
        <Typography variant='code'>
          {getCurrentCSS(stage)
            .slice(0, styleStep + 1)
            .join('\n')}
        </Typography>
      )}

      {/* Result/output (styled JSX, markup, final) */}
      <div
        className={`onboarding-css-animation-container ${
          stage.includes('fadeout')
            ? 'fade-out'
            : stage.includes('final')
              ? 'fade-in'
              : ''
        }`}
      >
        {stage.includes('markup') && getVariant(stage)}

        {stage.includes('styling') && (
          <>
            {stage.includes('styling-one') && AnimationOneJSX(theme)}
            {stage.includes('styling-two') && AnimationTwoJSX(theme)}
            {stage.includes('styling-three') && AnimatedButton(styleStep)}
          </>
        )}

        {stage.includes('final') && (
          <>
            {stage.includes('final-one') && AnimationOneJSX(theme)}
            {stage.includes('final-two') && (
              <>
                {AnimationOneJSX(theme)}
                {AnimationTwoJSX(theme)}
              </>
            )}
            {stage.includes('final-three') && (
              <>
                {AnimationOneJSX(theme)}
                {AnimationTwoJSX(theme)}
                <FinalFluentButton />
              </>
            )}
          </>
        )}
        {stage === 'completed' && <OnboardingContentScreenOne theme={theme} />}
      </div>
    </div>
  );
};

export default OnboardingAnimation;
