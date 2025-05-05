import React from 'react';

// Hooks
// Initial text, markup, and styling content
import {
  getStyleStepLength,
  getCurrentText,
  getCurrentMarkup,
} from './useTextHooks';

// Styling hooks for rendering markup and styling
import {
  useRenderMarkup,
  useRenderCSSLineByLine,
  useRenderFinalCSS,
} from './useStylingHooks';

// Typing hooks for typing and backspacing
import {
  useLineByLineTyping,
  useTypewriter,
  useBackspace,
} from './useTypingHooks';

// Styles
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
} from '../constants';

// Animation steps array
type AnimationStep =
  | { type: 'typing'; text: string }
  | { type: 'mistake'; text: string }
  | { type: 'markup'; markup: string }
  | { type: 'pre-style'; text: string }
  | {
      type: 'styling';
      styleKey:
        | typeof h1StyleSteps
        | typeof h3StyleSteps
        | typeof buttonStyleSteps;
    }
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

const useOnboardingAnimation = () => {
  const [phase, setPhase] = React.useState<
    | 'typing'
    | 'mistake'
    | 'markup'
    | 'pre-style'
    | 'styling'
    | 'success'
    | 'final'
    | 'completed'
  >('typing');
  const [stepIndex, setStepIndex] = React.useState(0);
  const [styleStep, setStyleStep] = React.useState(0);

  // animation step from the animationSteps array
  const currentStep = animationSteps[stepIndex];

  // typed text, all full text, typed, and backspace
  const fullText = currentStep && 'text' in currentStep ? currentStep.text : '';
  const typedText = useTypewriter(fullText, 40);
  const lineByLineText = useLineByLineTyping(fullText, 40);
  const backspaceText = useBackspace(typedText, 40);

  // Then use them based on phase:
  const displayedText =
    phase === 'typing' || phase === 'pre-style'
      ? typedText
      : phase === 'styling'
        ? lineByLineText
        : phase === 'mistake'
          ? backspaceText
          : '';
  
  React.useEffect(() => {
    if (phase === 'typing') {
      setTypedText(typedText);
    }
  }, [phase, typedText]);

  return { phase, stepIndex, styleStep, displayedText, currentStep };
};

export default useOnboardingAnimation;
