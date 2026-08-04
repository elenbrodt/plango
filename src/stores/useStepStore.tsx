import { create } from "zustand";
import { persist } from "zustand/middleware";

export type StepType = {
  step: number;
  setStep: (step: number) => void;
};

export const useStepStore = create<StepType>()(
  persist(
    (set) => ({
      step: 1,
      setStep: (step: number) => set({ step: step }),
    }),
    {
      name: "sidebar-storage", // chave no localStorage
    },
  ),
);
