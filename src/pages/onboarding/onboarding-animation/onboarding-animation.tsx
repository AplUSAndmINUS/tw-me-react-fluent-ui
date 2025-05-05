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

// Animation steps array
type AnimationStep =
  | { type: 'typing'; text: string }
  | { type: 'markup'; markup: string }
  | { type: 'styling'; styleKey: string }
  | { type: 'final' };

const animationSteps: AnimationStep[] = [
  { type: 'typing', text: 'welcome in!' },
  { type: 'markup', markup: '<h1>welcome in!</h1>' },
  { type: 'styling', styleKey: 'styling-one' },
  { type: 'typing', text: "I'm glad you're here :)" },
  { type: 'markup', markup: "<h3>I'm glad you're here :)</h3>" },
  { type: 'styling', styleKey: 'styling-two' },
  { type: 'typing', text: 'Start' },
  { type: 'markup', markup: '<button>Start</button>' },
  { type: 'styling', styleKey: 'styling-three' },
  { type: 'final' },
];

export const OnboardingAnimation: React.FC = () => {
  const [phase, setPhase] = React.useState<
    'typing' | 'markup' | 'styling' | 'final' | 'completed'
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
      rightChildren={<CSSAnimation stage={phase} styleStep={styleStep} currentStep={currentStep} />}
    />
  );
};

export default OnboardingAnimation;
