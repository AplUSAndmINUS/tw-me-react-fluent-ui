import React from 'react';

// Layouts and Hooks
import { ViewportGrid } from '../../../theme/layouts/ViewportGrid';
import { getStyleStepLength, getCurrentText, getCurrentMarkup } from './hooks/useHooks';

// JSX
import { CSSAnimation, TypingAnimation } from './animation-JSX/animations-jsx';

// Styles
import './onboarding-animation.module.scss';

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
      let nextStage = stage.replace('typing', 'markup') as typeof stage;
      setTimeout(() => setStage(nextStage), 500);
    }
    if (stage.includes('markup') && typed.length === fullText.length) {
      let nextStage = stage.replace('markup', 'styling') as typeof stage;
      setTimeout(() => setStage(nextStage), 500);
    }
  }, [typed, stage]);

  // Markup typing
  React.useEffect(() => {
    const fullText = getCurrentMarkup(stage);
    if (stage.includes('markup') && typed.length < fullText.length) {
      const timeout = setTimeout(() => {
        setTyped(fullText.slice(0, typed.length + 1));
      }, 80);
      return () => clearTimeout(timeout);
    }
    if (stage.includes('markup') && typed.length === fullText.length) {
      let nextStage = stage.replace('markup', 'styling') as typeof stage;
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
    <ViewportGrid
      leftChildren={
        <TypingAnimation stage={stage} typed={typed} styleStep={styleStep} />
      }
      rightChildren={<CSSAnimation stage={stage} styleStep={styleStep} />}
    />
  );
};

export default OnboardingAnimation;
