// DTOs for the Kara Kata backend (https://dev.api.kara-kata.com/api/documentation)
// Note: several fields/shapes here were confirmed against the live dev API
// rather than the (incomplete/inaccurate in places) OpenAPI spec.

export interface RegisterPayload {
  email: string;
  password: string;
  password_confirmation: string;
  first_name: string;
  last_name: string;
}

export interface AuthUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
}

export interface AuthResult {
  user: AuthUser;
  token: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface VerifyOtpPayload {
  email: string;
  otp: string;
}

// verify-otp's "token" is a short-lived password-reset token, not a login session token.
export interface ResetToken {
  token: string;
}

export interface ResetPasswordPayload {
  email: string;
  reset_token: string;
  password: string;
  password_confirmation: string;
}

export interface VendorProfile {
  id: number;
  legal_business_name: string;
  operating_name?: string | null;
  business_number?: string | null;
  gst_hst_registration_status?: string | null;
  gst_hst_registration_number?: string | null;
  number_of_physical_stores?: number | null;
  website_url?: string | null;
  country: string;
  physical_store_range: string;
  contact_full_name: string;
  contact_email: string;
  contact_phone: string;
  reason_for_joining: string;
  status: string;
  approved_at: string | null;
  category: Record<string, unknown>;
  locations: Record<string, unknown>[];
  social_links: Record<string, unknown>[];
  operating_cities: Record<string, unknown>[];
  created_at: string;
}

export interface ApiErrorBody {
  status?: string;
  success?: boolean;
  message?: string;
  errors?: Record<string, string[]>;
}

// Confirmed live 2026-06-26 against GET /vendors/vendor-categories.
export interface VendorCategory {
  id: number;
  name: string;
}

export interface VendorLocation {
  country: string;
  city: string;
  address: string;
  is_primary?: boolean;
}

export interface VendorOperatingCity {
  country: string;
  city: string;
}

export interface VendorSocialLink {
  platform: string;
  url: string;
}

export interface VendorOnboardPayload {
  legal_business_name: string;
  operating_name?: string;
  vendor_category_id: number;
  country: string;
  physical_store_range: "1" | "2-5" | "5+";
  contact_full_name: string;
  contact_email: string;
  contact_phone: string;
  reason_for_joining: string;
  locations: VendorLocation[];
  operating_cities: VendorOperatingCity[];
  social_links?: VendorSocialLink[];
  // Not in the documented request schema, confirmed live via a successful
  // 201 response on 2026-06-26 (see BACKEND_INTEGRATION_ISSUES.md):
  // business_number and gst_hst_registration_status are real and persisted.
  // `incorporation_number` is NOT a real field — it's silently dropped.
  // The form's "incorporation or registration number" input actually maps to
  // gst_hst_registration_number (the model has no incorporation-specific field).
  business_number?: string;
  gst_hst_registration_status?: string;
  gst_hst_registration_number?: string;
  // Also available on the model but not yet collected by the UI:
  // number_of_physical_stores (exact count, distinct from physical_store_range),
  // website_url (a dedicated field, separate from social_links).
}

export type VendorOnboardResult = VendorProfile;
