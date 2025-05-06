import React from 'react';

// Remove zustand store import
// import useAnimationStore from '../../../../store/store-specs/animationStore';
import { animationSteps } from '../constants';
// Hooks

// Typing hooks for typing and backspacing
import {
  useLineByLineTyping,
  useTypewriter,
  useBackspace,
} from './useTypingHooks';

const useOnboardingAnimation = () => {
  console.log('[useOnboardingAnimation] MOUNT');
  // Use local state for animation
  const [waitDone, setWaitDone] = React.useState(false);
  const [stepIndex, setStepIndex] = React.useState(0);
  const [styleStep, setStyleStep] = React.useState(0);
  const [backspaceTarget, setBackspaceTarget] = React.useState('');

  const currentStep = animationSteps[stepIndex];
  const phase = currentStep.type;
  const fullText =
    'text' in currentStep
      ? currentStep.text
      : 'markup' in currentStep
        ? currentStep.markup
        : '';
  const speed = ('speed' in currentStep && currentStep.speed) || 40;
  console.log('[useOnboardingAnimation] fullText:', fullText);
  console.log('[useOnboardingAnimation] speed:', speed);
  const typedText = useTypewriter(fullText, speed);
  const lineByLineText = useLineByLineTyping(fullText, speed);
  const backspaceText = useBackspace(backspaceTarget, speed);

  // Wait phase: set up timer
  React.useEffect(() => {
    if (phase === 'wait') {
      setWaitDone(false);
      const duration = currentStep.duration || 1000;
      const timeout = setTimeout(() => setWaitDone(true), duration);
      return () => clearTimeout(timeout);
    }
  }, [phase, stepIndex, currentStep]);

  // Compute if the current phase is done
  const isPhaseDone = (() => {
    switch (phase) {
      case 'wait':
        return waitDone;
      case 'typing':
      case 'mistake':
      case 'success':
      case 'final':
      case 'completed':
        return typedText.length === fullText.length;
      case 'backspace':
        return backspaceText.length === 0;
      case 'styling':
        return lineByLineText.length === 0;
      // Add more cases as needed
      default:
        return false;
    }
  })();

  const displayedText = React.useMemo(() => {
    if (
      phase === 'typing' ||
      phase === 'mistake' ||
      phase === 'markup' ||
      phase === 'pre-style' ||
      phase === 'success' ||
      phase === 'final' ||
      phase === 'completed'
    )
      return typedText;
    if (phase === 'backspace') return backspaceText;
    if (phase === 'styling') return lineByLineText;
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

  // Advance step when phase is done, with a pause
  React.useEffect(() => {
    if (isPhaseDone && stepIndex < animationSteps.length - 1) {
      const pause = currentStep.pauseAfterStep ?? 800; // 800ms default pause
      const timeout = setTimeout(() => {
        setStepIndex((i) => i + 1);
        setWaitDone(false); // reset for next wait phase
      }, pause);
      return () => clearTimeout(timeout);
    }
  }, [isPhaseDone, stepIndex, currentStep]);

  // Animation logic: advance steps, handle styleStep, etc.
  React.useEffect(() => {
    console.log('[useOnboardingAnimation] Animation effect running', {
      phase,
      stepIndex,
      typedText,
      backspaceText,
      lineByLineText,
      currentStep,
      fullText,
    });

    const handlePauseAndAdvance = (
      phase: (typeof animationSteps)[number]['type'],
      isPhaseDone?: boolean,
      pause = 2500
    ) => {
      let timeout: NodeJS.Timeout | undefined;

      switch (phase) {
        case 'wait':
          setWaitDone(false);
          timeout = setTimeout(() => setWaitDone(true), 0);
          break;
        case 'typing':
        case 'markup':
        case 'mistake':
        case 'pre-style':
        case 'success':
        case 'final':
        case 'completed': {
          const speed = 'speed' in currentStep ? currentStep.speed : 150;
          if (!isPhaseDone) {
            timeout = setTimeout(() => setWaitDone(false), speed);
          }
          break;
        }
        case 'backspace': {
          const backspaceSpeed =
            'speed' in currentStep ? currentStep.speed : 120;
          const prevStep = animationSteps[stepIndex - 1];
          if ('text' in prevStep) {
            setBackspaceTarget(prevStep.text);
          } else if ('markup' in prevStep) {
            setBackspaceTarget(prevStep.markup);
          } else setBackspaceTarget('');
          if (!isPhaseDone) {
            timeout = setTimeout(() => setWaitDone(false), backspaceSpeed);
          }
          break;
        }
        case 'styling':
          // Only set up timer if not done
          if (!isPhaseDone) {
            // ...your styling timer logic here if needed
          }
          break;
        // ...other phases
      }

      return () => clearTimeout(timeout);
    };

    // Always call handlePauseAndAdvance for the current phase
    return handlePauseAndAdvance(phase, isPhaseDone);
  }, [
    phase,
    isPhaseDone,
    stepIndex,
    backspaceText,
    lineByLineText,
    currentStep,
    fullText,
    waitDone,
    typedText,
  ]);

  // Reset styleStep when stepIndex changes
  React.useEffect(() => {
    setStyleStep(0);
  }, [stepIndex]);

  // console.log('[useOnboardingAnimation] render', { stepIndex, phase });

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
