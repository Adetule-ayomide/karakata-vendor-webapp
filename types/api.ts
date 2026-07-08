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
  business_name: string;
  legal_business_name: string;
  operating_name?: string | null;
  business_number?: string | null;
  gst_hst_registration_status?: string | null;
  gst_hst_registration_number?: string | null;
  number_of_physical_stores?: number | null;
  website_url?: string | null;
  // This is the country_id echoed back as a string, not a display name.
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

export interface Country {
  id: number;
  name: string;
}

export interface City {
  id: number;
  name: string;
}

// Confirmed live 2026-07-03 against GET /verification-document-types (public,
// no auth required).
export interface VerificationDocumentType {
  id: number;
  name: string;
}

export interface VendorLocation {
  country_id: string;
  city_id: string;
  address: string;
  is_primary?: boolean;
}

export interface VendorOperatingCity {
  country_id: string;
  city_id: string;
}

export interface VendorSocialLink {
  platform: string;
  url: string;
}

export interface VendorOnboardPayload {
  legal_business_name: string;
  operating_name?: string;
  vendor_category_id: number;
  country_id: string;
  physical_store_range: "1" | "2-5" | "5+";
  contact_full_name: string;
  contact_email: string;
  contact_phone: string;
  reason_for_joining: string;
  locations: VendorLocation[];
  operating_cities: VendorOperatingCity[];
  social_links?: VendorSocialLink[];
  website_url?: string;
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
  // number_of_physical_stores (exact count, distinct from physical_store_range).
}

export type VendorOnboardResult = VendorProfile;

// --- Vendor setup submission ---
// /store-profile, /vendor, and /products all validate their file fields as
// real uploads (image/mime/size rules), so they're submitted as FormData
// (see the appendX helpers in components/setup/ProductUpload.tsx), not
// typed JSON bodies — only /pickup-availability (no file fields) has one
// below.
//
// Confirmed field names (given directly or from 422s/SQL errors, as of
// 2026-07-03). Note: several fields the backend team gave us as examples
// turned out to be response/display shapes, not the literal request field
// names/values (store_description vs. description, "PERCENTAGE" vs.
// "percentage", nested commission{} vs. flat commission_type/value,
// capitalized vs. lowercase day names) — worth treating future examples
// from them with the same suspicion.
// store-profile: sends BOTH description and store_description. Confirmed
//   2026-07-03 this is an unfixable-from-the-client backend bug, not a
//   payload issue: the validator's rule is keyed "description" (only rule
//   keys survive Laravel's $request->validate() → $validated array), but
//   the controller's DB-row-building code afterward reads
//   $validated['store_description'], which will ALWAYS be undefined no
//   matter what the client sends, since that key was stripped by
//   validation. Sending store_description too was tried and made no
//   difference — needs an actual backend code fix (read $validated
//   under the same key the rule declares).
//   store_policies[] ({content}), operating_hours[] ({day (lowercase),
//   is_open, opening_time, closing_time — null/omitted when closed}),
//   locations[] ({country_id, city_id, address, postal_code, is_primary};
//   `name` intentionally omitted per user request to backend; array can't
//   be empty — at least one location, including "additional" ones added
//   in the UI, is required). logo/banner field names are still an
//   unconfirmed guess ("logo"/"banner").
// verification: verification_document_type_id, government_id_document,
//   business_document, country_tax_classification,
//   provincial_tax_registration_number.
// products: name, product_category_id, inventory, base_price,
//   markdown_price (optional, not yet collected by the UI), description,
//   images[], variants[] ({name, price, stock, sku}), is_taxable.
//   commission: sends BOTH commission[type]/commission[value] (nested —
//   the validator 422s "commission.type field is required" without it)
//   AND flat commission_type/commission_value (a SQL error showed the
//   DB-insert code reads these instead) — same split-brain pattern as
//   store-profile's description bug, just still workaroundable here since
//   the validator only needs the nested keys, not exclusively the flat ones.

export interface PickupAvailabilityPayload {
  minimum_notice_hours: string;
  same_day_pickup: boolean;
  earliest_pickup_time: string;
  latest_pickup_time: string;
  pickup_days: string[];
  notes: string;
}

// GET /vendor/dashboard. Confirmed 2026-07-04 — metrics shape is exact, but
// recent_orders/low_inventory_products were only ever seen empty, so their
// per-item shape is unconfirmed; typed loosely until a populated example
// is available.
export interface VendorDashboardMetrics {
  active_orders: number;
  total_sales: number;
  total_revenue_payout: number;
  total_inventory: number;
}

export interface VendorDashboardResponse {
  metrics: VendorDashboardMetrics;
  recent_orders: unknown[];
  low_inventory_products: unknown[];
}

// GET /vendor/orders and /vendor/orders/{order}. Confirmed 2026-07-05, given
// directly. `available_actions[].method` tells you the HTTP verb but not the
// URL/body for actually performing accept/reject — that's not wired up yet,
// see the note in OrdersPage.tsx/OrderInfoModal.tsx.
export interface VendorOrderAction {
  key: string;
  label: string;
  method: string;
}

export interface VendorOrderCustomer {
  id: number;
  name: string;
  email: string;
  phone?: string;
}

export interface VendorOrderListItem {
  id: number;
  order_number: string;
  master_order_number: string;
  customer: VendorOrderCustomer;
  status: string;
  payment_status: string;
  pickup_time: string;
  subtotal: string;
  tax: string;
  delivery_fee: string;
  total: string;
  items_count: number;
  created_at: string;
  available_actions: VendorOrderAction[];
}

export interface VendorOrdersListResponse {
  success: boolean;
  message: string;
  data: VendorOrderListItem[];
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    per_page: number;
    total: number;
  };
}

export interface VendorOrderAddress {
  address: string;
  city: string;
  state: string;
  country: string;
}

export interface VendorOrderLineItem {
  id: number;
  product: string;
  variant: string | null;
  quantity: number;
  price: string;
  subtotal: string;
}

export interface VendorOrderDetail {
  id: number;
  order_number: string;
  master_order_number: string;
  status: string;
  payment_status: string;
  customer: VendorOrderCustomer;
  address: VendorOrderAddress;
  items: VendorOrderLineItem[];
  subtotal: string;
  tax: string;
  delivery_fee: string;
  total: string;
  notes: string | null;
  created_at: string;
  accepted_at: string | null;
  ready_at: string | null;
  completed_at: string | null;
  available_actions: VendorOrderAction[];
}

export interface VendorOrderDetailResponse {
  success: boolean;
  message: string;
  data: VendorOrderDetail;
}

// PATCH /vendor/orders/{order}/status. Confirmed 2026-07-07, given directly.
// `reason` is required for "reject" (shown in the example), optional/unused
// otherwise.
export type VendorOrderStatusAction =
  | "accept"
  | "reject"
  | "start_preparing"
  | "mark_ready"
  | "complete";

export interface VendorOrderStatusUpdatePayload {
  action: VendorOrderStatusAction;
  reason?: string;
}

// Only "accept" was shown as a worked example, returning accepted_at — the
// other lifecycle timestamps presumably show up the same way for their
// respective actions (ready_at for mark_ready, completed_at for complete),
// but that's inferred, not confirmed.
export interface VendorOrderStatusUpdateResult {
  id: number;
  order_number: string;
  status: string;
  payment_status: string;
  accepted_at?: string | null;
  ready_at?: string | null;
  completed_at?: string | null;
  available_actions: VendorOrderAction[];
}

// GET /vendors/products, DELETE /vendors/products/{product},
// PUT /vendors/products/{product}. Confirmed 2026-07-08, given directly.
// Note: no create-single-product or get-single-product endpoint has been
// given yet — only list, delete, full update (PUT, looks like a full
// replace not a partial patch), and bulk-upload.
export interface VendorProductListItem {
  id: number;
  name: string;
  sku: string | null;
  price: string;
  variants: number;
  inventory: number;
  status: string;
}

export interface VendorProductsListResponse {
  success: boolean;
  message: string;
  data: VendorProductListItem[];
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number | null;
    last_page: number;
    path: string;
    per_page: number;
    to: number | null;
    total: number;
  };
}

export interface VendorProductUpdatePayload {
  product_category_id: number;
  name: string;
  description: string;
  base_price: number;
  markdown_price?: number;
  inventory: number;
  is_taxable: boolean;
  commission: {
    type: string;
    value: number;
  };
  // Existing images kept by id; the shape for uploading NEW images on edit
  // isn't confirmed (this example only shows re-referencing existing ones).
  images: { id: number }[];
  // Existing variants keep their `id`; new ones omit it.
  variants: {
    id?: number;
    name: string;
    price: number;
    stock: number;
    sku: string;
  }[];
}

export interface VendorProductUpdateResult {
  id: number;
  name: string;
  category: { id: number; name: string };
  description: string;
  base_price: string;
  markdown_price: string | null;
  inventory: number;
  has_variants: boolean;
  is_taxable: boolean;
  commission: { type: string; value: string };
  status: string;
  images: unknown[];
  variants: unknown[];
  created_at: string;
  updated_at: string;
}

export interface VendorProductBulkUploadResult {
  total_rows: number;
  successful: number;
  failed: number;
  errors: { row: number; message: string }[];
}
