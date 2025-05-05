import React from 'react';

// Hooks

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
  | { type: 'backspace'; text: string }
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
  { type: 'backspace', text: fullTextOne },
  { type: 'mistake', text: mistakeTextOne },
  { type: 'backspace', text: mistakeTextOne },
  { type: 'markup', markup: '<h1>welcome in!</h1>' },
  { type: 'pre-style', text: stylingTextOne },
  { type: 'styling', styleKey: h1StyleSteps },
  { type: 'success', text: successTextOne },
  { type: 'backspace', text: successTextOne },
  // second step heading h3
  { type: 'typing', text: fullTextTwo },
  { type: 'backspace', text: fullTextTwo },
  { type: 'mistake', text: mistakeTextTwo },
  { type: 'backspace', text: mistakeTextTwo },
  { type: 'markup', markup: "<h3>I'm glad you're here :)</h3>" },
  { type: 'pre-style', text: stylingTextTwo },
  { type: 'styling', styleKey: h3StyleSteps },
  { type: 'success', text: successTextTwo },
  { type: 'backspace', text: successTextTwo },

  // third step button
  { type: 'typing', text: fullTextThree },
  { type: 'backspace', text: fullTextThree },
  { type: 'mistake', text: mistakeTextThree },
  { type: 'backspace', text: mistakeTextThree },
  { type: 'markup', markup: '<button>Start</button>' },
  { type: 'pre-style', text: stylingTextThree },
  { type: 'styling', styleKey: buttonStyleSteps },
  { type: 'success', text: successTextThree },
  { type: 'backspace', text: successTextThree },
  // final step and completion
  { type: 'final', text: finalText },
  { type: 'completed', text: completedText },
];

const useOnboardingAnimation = () => {
  const [stepIndex, setStepIndex] = React.useState(0);
  const [styleStep, setStyleStep] = React.useState(0);

  const currentStep = animationSteps[stepIndex];
  const phase = currentStep.type;

  // Get the text for typing/backspace/line-by-line
  const fullText = 'text' in currentStep ? currentStep.text : '';
  const typedText = useTypewriter(fullText, 40);
  const lineByLineText = useLineByLineTyping(fullText, 40);
  const backspaceText = useBackspace(typedText, 10);

  // Pick what to display based on phase
  let displayedText = '';
  if (phase === 'typing' || phase === 'pre-style') {
    displayedText = typedText;
  } else if (phase === 'backspace') {
    displayedText = backspaceText;
  } else if (phase === 'styling') {
    displayedText = lineByLineText;
  } else if (phase === 'mistake') {
    displayedText = backspaceText;
  } else if ('text' in currentStep) {
    displayedText = currentStep.text;
  } else if ('markup' in currentStep) {
    displayedText = currentStep.markup;
  }

  const prevMarkup = React.useMemo(() => {
    return animationSteps
      .slice(0, stepIndex)
      .reverse()
      .find((step) => step.type === 'markup')?.markup;
  }, [stepIndex]);

  // Animation logic: advance steps, handle styleStep, etc.
  React.useEffect(() => {
    let timeout: NodeJS.Timeout | undefined;

    if (phase === 'typing' && typedText.length === fullText.length) {
      timeout = setTimeout(() => setStepIndex((i) => i + 1), 800);
    } else if (phase === 'mistake' && backspaceText.length === 0) {
      timeout = setTimeout(() => setStepIndex((i) => i + 1), 800);
    } else if (phase === 'backspace' && backspaceText.length === 0) {
      timeout = setTimeout(() => setStepIndex((i) => i + 1), 800);
    } else if (phase === 'markup') {
      timeout = setTimeout(() => setStepIndex((i) => i + 1), 1000);
    } else if (phase === 'pre-style' && typedText.length === fullText.length) {
      timeout = setTimeout(() => setStepIndex((i) => i + 1), 800);
    } else if (phase === 'styling' && 'styleKey' in currentStep) {
      const totalSteps = currentStep.styleKey.length;
      if (styleStep < totalSteps - 1) {
        timeout = setTimeout(() => setStyleStep((s) => s + 1), 500);
      } else {
        timeout = setTimeout(() => setStepIndex((i) => i + 1), 800);
      }
    } else if (phase === 'success') {
      timeout = setTimeout(() => setStepIndex((i) => i + 1), 1000);
    } else if (phase === 'final' && typedText.length === fullText.length) {
      timeout = setTimeout(() => setStepIndex((i) => i + 1), 800);
    } else if (phase === 'completed' && typedText.length === fullText.length) {
      timeout = setTimeout(() => setStepIndex((i) => i + 1), 800);
    }

    return () => timeout && clearTimeout(timeout);
  }, [
    phase,
    backspaceText,
    typedText,
    fullText.length,
    lineByLineText,
    currentStep,
    styleStep,
    stepIndex,
  ]);

  // Reset styleStep when stepIndex changes
  React.useEffect(() => {
    setStyleStep(0);
  }, [stepIndex]);

  return {
    phase,
    stepIndex,
    styleStep,
    displayedText,
    currentStep,
    prevMarkup,
  };
};

export default useOnboardingAnimation;
