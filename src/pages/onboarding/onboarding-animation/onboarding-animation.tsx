import React from 'react';

import onboarding, { OnboardingContentScreenOne } from '../onboarding';
import { useAppTheme } from '../../../theme/ThemeProvider';
import { FluentButton } from '@/theme/components/button/button';
import { Typography } from '@/theme/components/typography/typography';
import './onboarding-animation.module.scss';
import { IExtendedTheme } from '@/theme/theme';
import {
  fullTextOne,
  fullTextTwo,
  fullTextThree,
  HTMLCodeOne,
  HTMLCodeTwo,
  HTMLCodeThree,
  CSSCodeOne,
  CSSCodeTwo,
  CSSCodeThree,
} from './constants';

const AnimationOneJSX = (theme: IExtendedTheme) => (
  <Typography
    variant='h1'
    textAlign='center'
    fontSize='clamp(4rem, 4cqi, 6rem)'
    color={theme.isInverted ? theme.palette.white : theme.palette.themePrimary}
    textShadow={theme.typography.fonts.h1.textShadow}
    marginBottom='clamp(0.5rem, 1cqi, 1rem)'
  >
    welcome in!
  </Typography>
);

const AnimationTwoJSX = (theme: IExtendedTheme) => (
  <Typography
    variant='h3'
    textAlign='center'
    fontWeight='200'
    fontVariationSettings='"wght" 300, "wdth" 200, "slnt" 0'
    fontSize='clamp(1.5rem, 3cqi, 3.5rem)'
    color={theme.palette.neutralPrimary}
    marginBottom='clamp(1rem, 2cqi, 2rem)'
  >
    I'm glad you're here :)
  </Typography>
);

const AnimationThreeJSX = (theme: IExtendedTheme) => (
  <FluentButton size='large' variant='primary'>
    Start
  </FluentButton>
);

const getCurrentText = (stage: string) => {
  if (stage.startsWith('typing-one') || stage.startsWith('styling-one'))
    return fullTextOne;
  if (stage.startsWith('typing-two') || stage.startsWith('styling-two'))
    return fullTextTwo;
  if (stage.startsWith('typing-three') || stage.startsWith('styling-three'))
    return fullTextThree;
  return '';
};

export const OnboardingAnimation: React.FC = () => {
  const [typed, setTyped] = React.useState('');
  const [stage, setStage] = React.useState<
    | 'typing-one'
    | 'styling-one'
    | 'fadeout-one'
    | 'final-one'
    | 'typing-two'
    | 'styling-two'
    | 'fadeout-two'
    | 'final-two'
    | 'typing-three'
    | 'styling-three'
    | 'fadeout-three'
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
    if (stage.includes('styling') && styleStep < 3) {
      const timeout = setTimeout(() => setStyleStep(styleStep + 1), 400);
      return () => clearTimeout(timeout);
    }
    if (stage.includes('styling') && styleStep === 3) {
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

  return (
    <div className='main-container'>
      <div className='onboarding-typed-animation-container'>
        {stage.includes('typing') && (
          <Typography variant='code'>{typed}</Typography>
        )}
      </div>
      <div className='onboarding-css-animation-container'>
        {stage.includes('final') && AnimationOneJSX(theme)}
        {(stage === 'final-two' || stage === 'final-three') &&
          AnimationTwoJSX(theme)}
        {stage === 'final-three' && AnimationThreeJSX(theme)}
        {stage === 'completed' && <OnboardingContentScreenOne theme={theme} />}
      </div>
    </div>
  );
};

export default OnboardingAnimation;
