import { SetupState, TabId } from "@/types/setup";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const initialDefaultState = {
  activeTab: "home",
  profile: {
    logoUrl: null,
    bannerUrl: null,
    description: "",
    policies: "",
    operatingHours: [],
    additionalLocations: [],
    vendorCountryId: "",
  },
  verification: {
    idType: "",
    idFileUrl: null,
    businessDocUrl: null,
    taxClassification: "",
    provincialTaxRegNumber: "",
    isPayoutConnected: false,
  },
  pickup: {
    noticeTime: "",
    isSameDay: false,
    earliestTime: "",
    latestTime: "",
    selectedDays: [],
    specialInstructions: "",
  },
  products: {
    name: "",
    price: "",
    category: "",
    inventory: "",
    description: "",
    images: [],
    selectedVariants: [],
    variantValues: {},
    variantDetails: {},
    taxability: "",
    commissionType: "",
    commissionValue: "",
  },
};

export const useSetupStore = create<SetupState>()(
  persist(
    (set, get) => ({
      ...initialDefaultState,
      setActiveTab: (tab) => set({ activeTab: tab }),

      updateProfile: (data) =>
        set((state) => ({ profile: { ...state.profile, ...data } })),
      updateVerification: (data) =>
        set((state) => ({ verification: { ...state.verification, ...data } })),
      updatePickup: (data) =>
        set((state) => ({ pickup: { ...state.pickup, ...data } })),
      updateProducts: (data) =>
        set((state) => ({ products: { ...state.products, ...data } })),

      getCompletionMetrics: () => {
        const { profile, verification, pickup, products } = get();

        // 1. Business Profile Metrics Validation
        // For demonstration, we assume description and policies determine completion status
        const profileRequired = [
          profile.logoUrl,
          profile.bannerUrl,
          profile.operatingHours,
          profile.description.trim(),
          profile.policies.trim(),
        ];
        const profileDone = profileRequired.filter(Boolean).length;
        const profilePct = Math.round(
          (profileDone / profileRequired.length) * 100,
        );

        // 2. Verification Metrics Validation
        // Note: businessDocUrl is optional. Payout connection is temporarily
        // excluded from completion since the backend integration is broken —
        // remove this exclusion once payout setup is fixed.
        const verificationRequired = [
          verification.idType,
          verification.idFileUrl,
          verification.businessDocUrl,
          verification.taxClassification,
          verification.provincialTaxRegNumber.trim(),
        ];
        const verificationDone = verificationRequired.filter(Boolean).length;
        const verificationPct = Math.round(
          (verificationDone / verificationRequired.length) * 100,
        );

        // 3. Pickup Metrics Validation
        const pickupRequired = [
          pickup.noticeTime,
          pickup.earliestTime,
          pickup.latestTime,
          pickup.selectedDays.length > 0 ? "true" : "",
        ];
        const pickupDone = pickupRequired.filter(Boolean).length;
        const pickupPct = Math.round(
          (pickupDone / pickupRequired.length) * 100,
        );

        // 4. Products Metrics Validation
        const productsRequired = [
          products.name.trim(),
          products.price.trim(),
          products.category,
          products.inventory.trim(),
          products.description.trim(),
          products.images,
          products.taxability,
          products.commissionType,
        ];
        const productsDone = productsRequired.filter(Boolean).length;
        const productsPct = Math.round(
          (productsDone / productsRequired.length) * 100,
        );

        // Calculate steps that hit 100% threshold
        const stepsArr = [profilePct, verificationPct, pickupPct, productsPct];
        const completedStepsCount = stepsArr.filter((p) => p === 100).length;
        const overallPercentage = Math.round(
          (profilePct + verificationPct + pickupPct + productsPct) / 4,
        );

        return {
          profile: profilePct,
          verification: verificationPct,
          pickup: pickupPct,
          products: productsPct,
          overallPercentage,
          completedStepsCount,
        };
      },

      resetStore: () => set(initialDefaultState),
    }),
    {
      name: "vendor-onboarding-capture",
      skipHydration: true,
    },
  ),
);
