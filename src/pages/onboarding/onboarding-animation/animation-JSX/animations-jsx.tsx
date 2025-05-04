import {
  getCurrentH1Props,
  getCurrentH3Props,
  getCurrentButtonProps,
  getCurrentMarkup,
  getCurrentCSS,
  getVariant,
} from '../hooks/useHooks';

import { Typography } from '../../../../theme/components/typography/typography';
import { FluentButton } from '../../../../theme/components/button/button';
import { h1StyleSteps, h3StyleSteps } from '../constants';
import { OnboardingContentScreenOne } from '../../onboarding';
import { useAppTheme } from '../../../../theme/ThemeProvider';

const AnimationOneJSX = () => (
  <Typography
    variant='h1'
    fontFamily='Times New Roman'
    {...getCurrentH1Props(h1StyleSteps.length - 1)}
  >
    welcome in!
  </Typography>
);

const AnimationTwoJSX = () => (
  <Typography
    variant='h3'
    textAlign='center'
    {...getCurrentH3Props(h3StyleSteps.length - 1)}
  >
    I'm glad you're here :)
  </Typography>
);

export const AnimationThreeJSX = () => {
  return <div>AnimationThreeJSX</div>;
};

const AnimatedButton = (step: number) => (
  <button {...getCurrentButtonProps(step)}>Start</button>
);

const FinalFluentButton = () => (
  <FluentButton size='large' variant='primary'>
    Start
  </FluentButton>
);

const TypingAnimation: React.FC<{
  stage: string;
  typed: string;
  styleStep: number;
}> = ({ stage, typed, styleStep }) => {
  const { theme } = useAppTheme();

  const typingStyles = {
    fontSize: '2rem',
    color: theme.palette.neutralPrimary
  }
  // For "typing" stages, show the typewriter text
  if (stage.includes('typing')) {
    return (
      <div className='onboarding-typed-animation-container'>
        <code style={typingStyles}>{typed}</code>
      </div>
    );
  }

  // For "markup" stages, show the HTML markup being typed
  if (stage.includes('markup')) {
    return <code style={typingStyles}>{getCurrentMarkup(stage)}</code>;
  }

  // For "styling" stages, show the CSS code being typed
  if (stage.includes('styling')) {
    return (
      <code style={typingStyles}>
        {getCurrentCSS(stage)
          .slice(0, styleStep + 1)
          .join('\n')}
      </code>
    );
  }

  // Default fallback
  return <div className='onboarding-typed-animation-container' />;
};

const CSSAnimation: React.FC<{ stage: string; styleStep: number }> = ({
  stage,
  styleStep,
}) => {
  const { theme } = useAppTheme();

  return (
    <div className='onboarding-css-animation-container'>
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
            {stage.includes('styling-one') && <AnimationOneJSX />}
            {stage.includes('styling-two') && <AnimationTwoJSX />}
            {stage.includes('styling-three') && AnimatedButton(styleStep)}
          </>
        )}

        {stage.includes('final') && (
          <>
            {stage.includes('final-one') && <AnimationOneJSX />}
            {stage.includes('final-two') && (
              <>
                <AnimationOneJSX />
                <AnimationTwoJSX />
              </>
            )}
            {stage.includes('final-three') && (
              <>
                <AnimationOneJSX />
                <AnimationTwoJSX />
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

export { CSSAnimation, TypingAnimation };
