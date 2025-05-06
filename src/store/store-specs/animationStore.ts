import { create } from 'zustand';

interface AnimationStore {
  phase: string;
  stepIndex: number;
  styleStep: number;
  changePhase: (newPhase: string) => void;
  incrementStepIndex: () => void;
  incrementStyleStep: () => void;
}

const useAnimationStore = create<AnimationStore>((set) => ({
  phase: 'wait',
  stepIndex: 0,
  styleStep: 0,
  changePhase: (newPhase: string) => set(() => ({ phase: newPhase })),
  incrementStepIndex: () =>
    set((state) => ({ stepIndex: state.stepIndex + 1 })),
  incrementStyleStep: () =>
    set((state) => ({ styleStep: state.styleStep + 1 })),
}));

export default useAnimationStore;
