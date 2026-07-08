export type TabId = "home" | "profile" | "verification" | "pickup" | "products";
export type taxableOptions = "taxable" | "non-taxable";
export type commissionTypes = "percentage" | "fixed" | "";

export interface OperatingHourProps {
  day: string;
  isOpen: boolean;
  start: string;
  end: string;
}
export interface AdditionalLocation {
  cityId: string;
  address: string;
  postalCode: string;
}

export interface BusinessProfileData {
  logoUrl: string | string[] | null;
  bannerUrl: string | string[] | null;
  description: string;
  policies: string;
  // Can be extended to connect directly into your custom <OperatingHour /> inside
  operatingHours: OperatingHourProps[];
  additionalLocations: AdditionalLocation[];
  // The vendor's country was already chosen during onboarding (see
  // app/onboarding/page.tsx) — additional locations here reuse it rather
  // than asking again, so this is just cached from GET /vendors/me.
  vendorCountryId: string;
}

export interface VerificationData {
  idType: string;
  idFileUrl: string | string[] | null;
  businessDocUrl: string | string[] | null; // Optional
  taxClassification: string;
  provincialTaxRegNumber: string;
  isPayoutConnected: boolean;
}

export interface PickupSettingsData {
  noticeTime: string;
  isSameDay: boolean;
  earliestTime: string;
  latestTime: string;
  selectedDays: string[];
  specialInstructions: string;
}

export interface ProductUploadData {
  name: string;
  price: string;
  category: string;
  inventory: string;
  description: string;
  images: string | string[] | null;
  selectedVariants: string[];
  variantValues: Record<string, string[]>;
  variantDetails: Record<
    string,
    Record<string, { price: string; stock: string; sku: string }>
  >;
  taxability: string;
  commissionType: string;
  commissionValue: string;
}

export interface SetupState {
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // Feature datasets
  profile: BusinessProfileData;
  verification: VerificationData;
  pickup: PickupSettingsData;
  products: ProductUploadData;

  // Setters
  updateProfile: (data: Partial<BusinessProfileData>) => void;
  updateVerification: (data: Partial<VerificationData>) => void;
  updatePickup: (data: Partial<PickupSettingsData>) => void;
  updateProducts: (data: Partial<ProductUploadData>) => void;

  // Utility computation engines
  getCompletionMetrics: () => {
    profile: number;
    verification: number;
    pickup: number;
    products: number;
    overallPercentage: number;
    completedStepsCount: number;
  };

  resetStore: () => void;
}
