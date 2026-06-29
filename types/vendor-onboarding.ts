export type VendorFormData = {
  legalBusinessName: string;
  operatingName: string;
  businessCategory: string;
  country: string;
  cities: string[];
  businessNumber: string;
  gstHstRegistrationStatus: string;
  incorporationNumber: string;

  physicalStores: string;
  locations: { address: string; city: string }[];

  fullName: string;
  email: string;
  phone: string;
  reason: string;
  website?: string;
};
