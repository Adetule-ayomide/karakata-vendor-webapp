import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { VendorFormData } from "@/types/vendor-onboarding";

interface OnboardingDraftState {
  step: number;
  values: Partial<VendorFormData>;
  setStep: (step: number | ((prev: number) => number)) => void;
  saveDraft: (step: number, values: Partial<VendorFormData>) => void;
  clearDraft: () => void;
}

const initialState = { step: 1, values: {} as Partial<VendorFormData> };

export const useOnboardingDraftStore = create<OnboardingDraftState>()(
  persist(
    (set) => ({
      ...initialState,
      setStep: (step) =>
        set((state) => ({
          step: typeof step === "function" ? step(state.step) : step,
        })),
      saveDraft: (step, values) => set({ step, values }),
      clearDraft: () => set(initialState),
    }),
    {
      name: "kk-onboarding-draft",
      skipHydration: true,
    },
  ),
);
