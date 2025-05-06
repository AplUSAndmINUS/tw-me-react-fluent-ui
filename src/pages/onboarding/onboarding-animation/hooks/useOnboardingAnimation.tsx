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
import { AnimationStep } from '../../onboarding.types';

const useOnboardingAnimation = () => {
  console.log('[useOnboardingAnimation] MOUNT');
  // Use local state for animation
  const [stepIndex, setStepIndex] = React.useState(0);
  const [waitDone, setWaitDone] = React.useState(false);
  const [styleStep, setStyleStep] = React.useState(0);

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
  const backspaceText = useBackspace(typedText, speed);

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
        return typedText.length === fullText.length;
      case 'backspace':
        return backspaceText.length === 0;
      case 'styling':
        return lineByLineText.length === 0;
      case 'mistake':
      case 'success':
      case 'final':
      case 'completed':
        return typedText.length === 0;
      // Add more cases as needed
      default:
        return false;
    }
  })();

  // Advance step when phase is done
  React.useEffect(() => {
    if (isPhaseDone && stepIndex < animationSteps.length - 1) {
      setStepIndex((i) => i + 1);
      setWaitDone(false); // reset for next wait phase
    }
  }, [isPhaseDone, stepIndex]);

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

  // // Animation logic: advance steps, handle styleStep, etc.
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
    let timeout: NodeJS.Timeout | undefined;

    // Check if the current step is "done"
    if (phase === 'wait') {
      // console.log(`  [useOnboardingAnimation] wait ${stepIndex} start`);
      setWaitDone(false);
      const duration = currentStep.duration || 1000;
      timeout = setTimeout(() => setWaitDone(true), duration);
      return () => clearTimeout(timeout);
    } else if (phase === 'typing') {
      console.log('[useOnboardingAnimation] typing done');
      const speed = currentStep.speed || 150;
      timeout = setTimeout(() => setWaitDone(true), speed);
      return () => clearTimeout(timeout);
    } else if (phase === 'backspace') {
      console.log('[useOnboardingAnimation] backspace done');
      const speed = currentStep.speed || 80;
      timeout = setTimeout(() => setWaitDone(true), speed);
      return () => clearTimeout(timeout);
    } else if (
      phase === 'mistake' ||
      phase === 'success' ||
      phase === 'final' ||
      phase === 'completed'
    ) {
      console.log(
        '[useOnboardingAnimation] mistake/success/final/completed done'
      );
    } else if (phase === 'styling') {
      console.log('[useOnboardingAnimation] styling done');
    }
    // ...other phases
  }, [
    phase,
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
