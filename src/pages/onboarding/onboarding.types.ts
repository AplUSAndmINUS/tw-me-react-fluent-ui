import {
  h1StyleSteps,
  h3StyleSteps,
  buttonStyleSteps,
} from './onboarding-animation/constants';

// Animation steps array
export type AnimationStep =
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
