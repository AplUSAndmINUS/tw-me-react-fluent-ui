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
  const [styleStep, setStyleStep] = React.useState(0);
  const [waitDone, setWaitDone] = React.useState(false);
  
  const currentStep = animationSteps[stepIndex];
  const phase = currentStep.type;
  const fullText = 'text' in currentStep ? currentStep.text : 'markup' in currentStep ? currentStep.markup : '';
  const speed = ('speed' in currentStep && currentStep.speed) || 40;
  console.log('[useOnboardingAnimation] fullText:', fullText);
  console.log('[useOnboardingAnimation] speed:', speed);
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

  // // Animation logic: advance steps, handle styleStep, etc.
  React.useEffect(() => {
    console.log('[useOnboardingAnimation] Animation effect running', {
      phase,
      stepIndex,
      // typedText,
      // backspaceText,
      // lineByLineText,
      // currentStep,
      // fullText,
    });

    // Check if the current step is "done"
    let isDone = false;
    if (phase === 'wait') {
      // console.log(`  [useOnboardingAnimation] wait ${stepIndex} start`);
      setWaitDone(false);
      const duration = currentStep.duration || 1000;
      const timeout = setTimeout(() => setWaitDone(true), duration);
      // console.log(`[useOnboardingAnimation] wait ${stepIndex} done`);
      return () => clearTimeout(timeout);
    } else if (phase === 'typing') {
      console.log('[useOnboardingAnimation] typing done');
      // isDone = typedText.length === fullText.length;
    } else if (phase === 'backspace') {
      console.log('[useOnboardingAnimation] backspace done');
      // isDone = backspaceText.length === 0;
    } else if (phase === 'mistake' || phase === 'success' || phase === 'final' || phase === 'completed') {
      console.log('[useOnboardingAnimation] mistake/success/final/completed done');
      // isDone = typedText.length === 0;
    } else if (phase === 'styling') {
      console.log('[useOnboardingAnimation] styling done');
      // isDone = lineByLineText.length === 0;
    }
    // ...other phases
  }, [phase, stepIndex, currentStep /* other dependencies needed for isDone */]);

  React.useEffect(() => {
    let isDone = false;
    if (phase === 'wait') {
      isDone = waitDone;
    }
    // if (waitDone) {
    //   if (stepIndex < animationSteps.length - 1) {
    //     setStepIndex(stepIndex + 1);
    //   }
    // }
  }, [waitDone, phase, stepIndex]);

  //   const handlePhaseChange = (newPhase: AnimationStep['type']) => {
  //     setPhase(newPhase);
  //     setStepIndex((i) => i + 1);
  //   };

  //   // Map phase to its "done" condition and log message
  //   const phaseDoneConditions: Record<AnimationStep['type'], boolean> = {
  //     wait: phase === 'wait' && currentStep.type === 'wait',
  //     typing: phase === 'typing' && typedText.length === fullText.length,
  //     backspace: phase === 'backspace' && backspaceText.length === 0,
  //     mistake: phase === 'mistake' && typedText.length === 0,
  //     success: phase === 'success' && typedText.length === 0,
  //     final: phase === 'final' && typedText.length === 0,
  //     completed: phase === 'completed' && typedText.length === 0,
  //     styling: phase === 'styling' && lineByLineText.length === 0,
  //     markup: false, // add logic if needed
  //     'pre-style': false, // add logic if needed
  //   };

  //   const phaseDelays: Record<AnimationStep['type'], number> = {
  //     wait: currentStep.type === 'wait' ? currentStep.duration : 800,
  //     typing: 800,
  //     backspace: 800,
  //     mistake: 800,
  //     success: 800,
  //     final: 800,
  //     completed: 800,
  //     styling: 800,
  //     markup: 800,
  //     'pre-style': 800,
  //   };

  //   if (phaseDoneConditions[phase] && nextStep) {
  //     console.log(`[ANIMATION] phase: ${phase}`, { stepIndex });
  //     timeout = setTimeout(
  //       () => handlePhaseChange(nextStep.type),
  //       phaseDelays[phase]
  //     );
  //   }

  //   return () => timeout && clearTimeout(timeout);

  // }, [
  //   phase,
  //   currentStep,
  //   stepIndex,
  //   // typedText,
  //   // backspaceText,
  //   // lineByLineText,
  //   // fullText,
  // ]);
  //   phase,
  //   backspaceText,
  //   lineByLineText,
  //   typedText,
  //   stepIndex,
  //   currentStep,
  //   fullText,
  // ]);

  // // Reset styleStep when stepIndex changes
  // React.useEffect(() => {
  //   setStyleStep(0);
  // }, [stepIndex]);

  // console.log('[useOnboardingAnimation] render', { stepIndex, phase });

  return {
    phase,
    stepIndex,
    styleStep: 0,
    displayedText: '',
    currentStep,
    prevMarkup: '',
  };
};

export default useOnboardingAnimation;
