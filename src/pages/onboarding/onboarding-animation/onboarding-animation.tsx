import React from 'react';

// Layout
import { ViewportGrid } from '../../../theme/layouts/ViewportGrid';

// Hooks
// Initial text, markup, and styling content
import {
  getStyleStepLength,
  getCurrentText,
  getCurrentMarkup,
} from './hooks/useTextHooks';

// Styling hooks for rendering markup and styling
import {
  useRenderMarkup,
  useRenderCSSLineByLine,
  useRenderFinalCSS,
} from './hooks/useStylingHooks';

// Typing hooks for typing and backspacing
import {
  useLineByLineTyping,
  useTypewriter,
  useBackspace,
} from './hooks/useTypingHooks';

// JSX
import { CSSAnimation, TypingAnimation } from './animation-JSX/animations-jsx';

// Styles
import './onboarding-animation.module.scss';
import {
  fullTextOne,
  fullTextThree,
  fullTextTwo,
  h1StyleSteps,
  h3StyleSteps,
  buttonStyleSteps,
  mistakeTextOne,
  mistakeTextTwo,
  mistakeTextThree,
  successTextOne,
  successTextTwo,
  successTextThree,
  stylingTextOne,
  stylingTextTwo,
  stylingTextThree,
  finalText,
  completedText,
} from './constants';

// Animation steps array
type AnimationStep =
  | { type: 'typing'; text: string }
  | { type: 'mistake'; text: string }
  | { type: 'markup'; markup: string }
  | { type: 'pre-style'; text: string }
  | { type: 'styling'; styleKey: typeof h1StyleSteps | typeof h3StyleSteps | typeof buttonStyleSteps }
  | { type: 'success'; text: string }
  | { type: 'final'; text: string }
  | { type: 'completed'; text: string };

const animationSteps: AnimationStep[] = [
  // first step heading h1
  { type: 'typing', text: fullTextOne },
  { type: 'mistake', text: mistakeTextOne },
  { type: 'markup', markup: '<h1>welcome in!</h1>' },
  { type: 'pre-style', text: stylingTextOne },
  { type: 'styling', styleKey: h1StyleSteps },
  { type: 'success', text: successTextOne },

  // second step heading h3
  { type: 'typing', text: fullTextTwo },
  { type: 'mistake', text: mistakeTextTwo },
  { type: 'markup', markup: "<h3>I'm glad you're here :)</h3>" },
  { type: 'pre-style', text: stylingTextTwo },
  { type: 'styling', styleKey: h3StyleSteps },
  { type: 'success', text: successTextTwo },

  // third step button
  { type: 'typing', text: fullTextThree },
  { type: 'mistake', text: mistakeTextThree },
  { type: 'markup', markup: '<button>Start</button>' },
  { type: 'pre-style', text: stylingTextThree },
  { type: 'styling', styleKey: buttonStyleSteps },
  { type: 'success', text: successTextThree },

  // final step and completion
  { type: 'final', text: finalText },
  { type: 'completed', text: completedText },
];

export const OnboardingAnimation: React.FC = () => {
  const [phase, setPhase] = React.useState<
    'typing' | 'mistake' | 'markup' | 'styling' | 'completed'
  >('typing');
  const [stepIndex, setStepIndex] = React.useState(0);
  const [typed, setTyped] = React.useState('');
  const [styleStep, setStyleStep] = React.useState(0);

  const currentStep = animationSteps[stepIndex];

  // Effect to handle phase transitions
  React.useEffect(() => {
    if (!currentStep) return;
    if (phase === 'completed') return;

    if (currentStep.type === 'typing') {
      setTyped('');
      setStyleStep(0);
      const fullText = currentStep.text;
      if (typed.length < fullText.length) {
        const timeout = setTimeout(() => {
          setTyped(fullText.slice(0, typed.length + 1));
        }, 80);
        return () => clearTimeout(timeout);
      } else {
        // Advance to next step
        setTimeout(() => {
          setStepIndex((idx) => idx + 1);
          setPhase(animationSteps[stepIndex + 1]?.type || 'completed');
        }, 500);
      }
    } else if (currentStep.type === 'markup') {
      setTyped('');
      setStyleStep(0);
      const fullText = currentStep.markup;
      if (typed.length < fullText.length) {
        const timeout = setTimeout(() => {
          setTyped(fullText.slice(0, typed.length + 1));
        }, 80);
        return () => clearTimeout(timeout);
      } else {
        setTimeout(() => {
          setStepIndex((idx) => idx + 1);
          setPhase(animationSteps[stepIndex + 1]?.type || 'completed');
        }, 500);
      }
    } else if (currentStep.type === 'styling') {
      setTyped('');
      // Get the number of style steps for this styleKey
      const totalSteps = getStyleStepLength(currentStep.styleKey);
      if (styleStep < totalSteps) {
        const timeout = setTimeout(() => setStyleStep((s) => s + 1), 400);
        return () => clearTimeout(timeout);
      } else {
        setTimeout(() => {
          setStepIndex((idx) => idx + 1);
          setPhase(animationSteps[stepIndex + 1]?.type || 'completed');
        }, 600);
      }
    } else if (currentStep.type === 'final') {
      setTyped('');
      setStyleStep(0);
      setTimeout(() => {
        setPhase('completed');
      }, 1000);
    }
  }, [phase, stepIndex, typed, styleStep, currentStep]);

  // Reset typed and styleStep when stepIndex changes
  React.useEffect(() => {
    setTyped('');
    setStyleStep(0);
  }, [stepIndex]);

  // Pass the correct props to TypingAnimation based on phase
  let typingProps = { phase, typed, styleStep, currentStep };

  return (
    <ViewportGrid
      leftChildren={
        <TypingAnimation stage={phase} typed={typed} styleStep={styleStep} />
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
