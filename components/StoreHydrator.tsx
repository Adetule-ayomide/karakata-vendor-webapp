"use client";

import { useEffect } from "react";
import { useVendorStore } from "@/store/useVendorStore";
import { useSetupStore } from "@/store/useSetupStore";
import { useOnboardingDraftStore } from "@/store/useOnboardingDraftStore";

// All three stores use `skipHydration: true` so the first client render
// matches the server's default state exactly (avoiding a hydration
// mismatch), then rehydrate from localStorage here, after hydration has
// already settled.
export function StoreHydrator() {
  useEffect(() => {
    useVendorStore.persist.rehydrate();
    useSetupStore.persist.rehydrate();
    useOnboardingDraftStore.persist.rehydrate();
  }, []);

  return null;
}
