import React from 'react';
import useAnimationStore from '../../../../store/store-specs/animationStore';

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
  | { type: 'wait'; duration: number }
  | { type: 'typing'; text: string; speed: 150 }
  | { type: 'backspace'; text: string; speed: 80 }
  | { type: 'mistake'; text: string; speed: 120 }
  | { type: 'markup'; markup: string; speed: 125 }
  | { type: 'pre-style'; text: string; speed: 125 }
  | {
      type: 'styling';
      styleKey:
        | typeof h1StyleSteps
        | typeof h3StyleSteps
        | typeof buttonStyleSteps;
      speed: number;
    }
  | { type: 'success'; text: string; speed: 120 }
  | { type: 'final'; text: string; speed: 120 }
  | { type: 'completed'; text: string; speed: 120 };

const animationSteps: AnimationStep[] = [
  // first step heading h1
  { type: 'wait', duration: 1000 },
  { type: 'typing', text: fullTextOne, speed: 150 },
  { type: 'backspace', text: fullTextOne, speed: 80 },
  { type: 'mistake', text: mistakeTextOne, speed: 120 },
  { type: 'backspace', text: mistakeTextOne, speed: 80 },
  { type: 'markup', markup: '<h1>welcome in!</h1>', speed: 125 },
  { type: 'pre-style', text: stylingTextOne, speed: 125 },
  { type: 'styling', styleKey: h1StyleSteps, speed: 125 },
  { type: 'success', text: successTextOne, speed: 120 },
  { type: 'backspace', text: successTextOne, speed: 80 },
  // second step heading h3
  { type: 'wait', duration: 1000 },
  { type: 'typing', text: fullTextTwo, speed: 150 },
  { type: 'backspace', text: fullTextTwo, speed: 80 },
  { type: 'mistake', text: mistakeTextTwo, speed: 120 },
  { type: 'backspace', text: mistakeTextTwo, speed: 80 },
  { type: 'markup', markup: "<h3>I'm glad you're here :)</h3>", speed: 125 },
  { type: 'pre-style', text: stylingTextTwo, speed: 125 },
  { type: 'styling', styleKey: h3StyleSteps, speed: 125 },
  { type: 'success', text: successTextTwo, speed: 120 },
  { type: 'backspace', text: successTextTwo, speed: 80 },

  // third step button
  { type: 'wait', duration: 1000 },
  { type: 'typing', text: fullTextThree, speed: 150 },
  { type: 'backspace', text: fullTextThree, speed: 80 },
  { type: 'mistake', text: mistakeTextThree, speed: 120 },
  { type: 'backspace', text: mistakeTextThree, speed: 80 },
  { type: 'markup', markup: '<button>Start</button>', speed: 125 },
  { type: 'pre-style', text: stylingTextThree, speed: 125 },
  { type: 'styling', styleKey: buttonStyleSteps, speed: 125 },
  { type: 'success', text: successTextThree, speed: 120 },
  { type: 'backspace', text: successTextThree, speed: 80 },
  // final step and completion
  { type: 'wait', duration: 1000 },
  { type: 'final', text: finalText, speed: 120 },
  { type: 'completed', text: completedText, speed: 120 },
];

const useOnboardingAnimation = () => {
  console.log('[useOnboardingAnimation] MOUNT');
  // Use zustand store for animation state
  const {
    phase,
    stepIndex,
    styleStep,
    changePhase,
    incrementStepIndex,
    incrementStyleStep,
  } = useAnimationStore();

  const currentStep = React.useMemo(
    () => animationSteps[stepIndex],
    [stepIndex]
  );
  const fullText = React.useMemo(
    () =>
      ('text' in currentStep && currentStep.text) ||
      ('markup' in currentStep && currentStep.markup) ||
      '',
    [currentStep]
  );
  const speed = ('speed' in currentStep && currentStep.speed) || 40;
  const typedText = useTypewriter(fullText, speed);
  const lineByLineText = useLineByLineTyping(fullText, speed);
  const backspaceText = useBackspace(typedText, speed);

  const displayedText = React.useMemo(() => {
    if (phase === 'typing' || phase === 'pre-style') return typedText;
    if (phase === 'backspace') return backspaceText;
    if (phase === 'styling') return lineByLineText;
    if (phase === 'mistake') return backspaceText;
    if ('text' in currentStep) return currentStep.text;
    if ('markup' in currentStep) return currentStep.markup;
    return '';
  }, [phase, typedText, backspaceText, lineByLineText, currentStep]);

  const prevMarkup = React.useMemo(() => {
    return animationSteps
      .slice(0, stepIndex)
      .reverse()
      .find((step) => step.type === 'markup')?.markup;
  }, [stepIndex]);

  // Animation logic: advance steps, handle styleStep, etc.
  React.useEffect(() => {
    let timeout: NodeJS.Timeout | undefined;

    if (phase === 'wait' && currentStep.type === 'wait') {
      console.log('[ANIMATION] phase: wait', {
        stepIndex,
        duration: currentStep.duration,
      });
      timeout = setTimeout(() => incrementStepIndex(), currentStep.duration);
    } else if (phase === 'typing' && typedText.length === fullText.length) {
      console.log('[ANIMATION] phase: typing', {
        stepIndex,
        typedTextLength: typedText.length,
      });
      timeout = setTimeout(() => incrementStepIndex(), 800);
    }

    return () => timeout && clearTimeout(timeout);
  }, [phase, stepIndex, currentStep, typedText, fullText, incrementStepIndex]);

  // Reset styleStep when stepIndex changes
  React.useEffect(() => {
    // Reset styleStep to 0 when stepIndex changes
    useAnimationStore.setState({ styleStep: 0 });
  }, [stepIndex]);

  console.log(
    '[useOnboardingAnimation] MOUNT stepIndex:',
    stepIndex,
    'phase:',
    phase
  );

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
