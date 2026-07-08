"use server";

import { apiFetch } from "@/lib/api";
import { getSessionToken } from "@/lib/session";
import { type ActionResult, toErrorResult } from "@/lib/actions/result";
import type {
  City,
  Country,
  PickupAvailabilityPayload,
  VendorCategory,
  VendorDashboardResponse,
  VendorOnboardPayload,
  VendorOnboardResult,
  VendorOrderDetail,
  VendorOrdersListResponse,
  VendorOrderStatusUpdatePayload,
  VendorOrderStatusUpdateResult,
  VendorProductBulkUploadResult,
  VendorProductsListResponse,
  VendorProductUpdatePayload,
  VendorProductUpdateResult,
  VendorProfile,
  VerificationDocumentType,
} from "@/types/api";

interface Envelope<T> {
  data: T;
}

// Used so setup's "Additional Locations" can reuse the country already
// chosen during onboarding (VendorProfile.country) instead of asking again.
export async function getVendorProfileAction(): Promise<VendorProfile | null> {
  try {
    const token = await getSessionToken();
    const res = await apiFetch<Envelope<VendorProfile>>(
      "/vendors/me",
      undefined,
      token,
    );
    return res.data;
  } catch {
    return null;
  }
}

export async function getVendorDashboardAction(): Promise<
  ActionResult<VendorDashboardResponse>
> {
  try {
    const token = await getSessionToken();
    const res = await apiFetch<Envelope<VendorDashboardResponse>>(
      "/vendor/dashboard",
      undefined,
      token,
    );

    return { ok: true, data: res.data };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function getVendorOrdersAction(
  page: number = 1,
): Promise<ActionResult<VendorOrdersListResponse>> {
  try {
    const token = await getSessionToken();
    const res = await apiFetch<VendorOrdersListResponse>(
      `/vendor/orders?page=${page}`,
      undefined,
      token,
    );
    return { ok: true, data: res };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function getVendorOrderAction(
  orderId: number,
): Promise<ActionResult<VendorOrderDetail>> {
  try {
    const token = await getSessionToken();
    const res = await apiFetch<{ data: VendorOrderDetail }>(
      `/vendor/orders/${orderId}`,
      undefined,
      token,
    );
    return { ok: true, data: res.data };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function updateVendorOrderStatusAction(
  orderId: number,
  payload: VendorOrderStatusUpdatePayload,
): Promise<ActionResult<VendorOrderStatusUpdateResult>> {
  try {
    const token = await getSessionToken();
    const res = await apiFetch<{ data: VendorOrderStatusUpdateResult }>(
      `/vendor/orders/${orderId}/status`,
      { method: "PATCH", body: JSON.stringify(payload) },
      token,
    );
    return { ok: true, data: res.data };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function getVendorCategoriesAction(): Promise<VendorCategory[]> {
  try {
    const token = await getSessionToken();
    // Not /vendor-categories as documented — the real, working route is
    // nested under /vendors/ and requires auth. See BACKEND_INTEGRATION_ISSUES.md.
    const res = await apiFetch<Envelope<VendorCategory[]>>(
      "/vendors/vendor-categories",
      undefined,
      token,
    );
    console.log("data Categories=======", res.data);
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

interface NamedLocation {
  id: number;
  name: string;
}

export async function getCountriesAction(): Promise<Country[]> {
  try {
    const res = await apiFetch<Envelope<NamedLocation[]>>("/public/countries");
    console.log("data res=======", res.data.slice(0, 5));
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

// /public/cities filters on the country's id — passing the country name
// instead throws a raw SQL error on the backend ("Unknown column 'country'").
// Onboarding submits city_id (not a name), so the id must be kept here.
export async function getCitiesAction(countryId: number): Promise<City[]> {
  try {
    const res = await apiFetch<Envelope<NamedLocation[]>>(
      `/public/cities?country_id=${countryId}`,
    );
    console.log("data res=======", res.data.slice(0, 5));
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

// Public — no auth required — confirmed live 2026-07-03.
export async function getVerificationDocumentTypesAction(): Promise<
  VerificationDocumentType[]
> {
  try {
    const res = await apiFetch<Envelope<VerificationDocumentType[]>>(
      "/verification-document-types",
    );
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

interface ConnectPayoutResponse {
  data?: {
    url?: string;
    account_link_url?: string;
    onboarding_url?: string;
  };
}

// POST /connect creates (or resumes) the vendor's Stripe Express account and
// returns a hosted onboarding link to redirect the vendor to. As of
// 2026-07-03 this route 500s server-side (`Target class
// [App\Actions\Stripe\CreateExpressAccountAction] does not exist`) — a
// backend bug, not a client-side issue. The exact success response shape
// hasn't been observed live because of that; this checks the field names
// that Stripe-Connect-style APIs conventionally use.
export async function connectPayoutAction(): Promise<
  ActionResult<{ url: string | null }>
> {
  try {
    const token = await getSessionToken();
    const res = await apiFetch<ConnectPayoutResponse>(
      "/connect",
      { method: "POST" },
      token,
    );
    const url =
      res.data?.url ??
      res.data?.account_link_url ??
      res.data?.onboarding_url ??
      null;
    return { ok: true, data: { url } };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function onboardVendorAction(
  payload: VendorOnboardPayload,
): Promise<ActionResult<VendorOnboardResult>> {
  try {
    const token = await getSessionToken();
    const res = await apiFetch<Envelope<VendorOnboardResult>>(
      "/vendors/onboard",
      { method: "POST", body: JSON.stringify(payload) },
      token,
    );
    console.log("onboarding submit response=====", res.data);
    return { ok: true, data: res.data };
  } catch (err) {
    console.log("this is error====", err);
    return toErrorResult(err);
  }
}

// --- Final setup submission (4 separate endpoints, no combined "submit") ---
// Each of these backs one section of the "Submit for review" flow in
// ProductUpload.tsx. store-profile, vendor, and products all take FormData
// (their file fields are validated as real uploads, not base64 JSON
// strings — see the comment in types/api.ts); pickup-availability has no
// files and stays JSON.

export async function submitStoreProfileAction(
  formData: FormData,
): Promise<ActionResult<unknown>> {
  try {
    const token = await getSessionToken();
    const res = await apiFetch<Envelope<unknown>>(
      "/store-profile",
      { method: "POST", body: formData },
      token,
    );
    return { ok: true, data: res.data };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function submitVendorVerificationAction(
  formData: FormData,
): Promise<ActionResult<unknown>> {
  try {
    const token = await getSessionToken();
    const res = await apiFetch<Envelope<unknown>>(
      "/vendor",
      { method: "POST", body: formData },
      token,
    );
    return { ok: true, data: res.data };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function submitPickupAvailabilityAction(
  payload: PickupAvailabilityPayload,
): Promise<ActionResult<unknown>> {
  try {
    const token = await getSessionToken();
    const res = await apiFetch<Envelope<unknown>>(
      "/pickup-availability",
      { method: "POST", body: JSON.stringify(payload) },
      token,
    );
    return { ok: true, data: res.data };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function submitProductAction(
  formData: FormData,
): Promise<ActionResult<unknown>> {
  try {
    const token = await getSessionToken();
    const res = await apiFetch<Envelope<unknown>>(
      "/products",
      { method: "POST", body: formData },
      token,
    );
    return { ok: true, data: res.data };
  } catch (err) {
    return toErrorResult(err);
  }
}

// --- Dashboard product management (list/delete/edit/bulk-upload) ---
// Confirmed 2026-07-08, given directly.

export async function getVendorProductsAction(
  page: number = 1,
): Promise<ActionResult<VendorProductsListResponse>> {
  try {
    const token = await getSessionToken();
    const res = await apiFetch<VendorProductsListResponse>(
      `/vendors/products?page=${page}`,
      undefined,
      token,
    );
    return { ok: true, data: res };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function deleteVendorProductAction(
  productId: number,
): Promise<ActionResult<null>> {
  try {
    const token = await getSessionToken();
    await apiFetch<{ data: null }>(
      `/vendors/products/${productId}`,
      { method: "DELETE" },
      token,
    );
    return { ok: true, data: null };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function updateVendorProductAction(
  productId: number,
  payload: VendorProductUpdatePayload,
): Promise<ActionResult<VendorProductUpdateResult>> {
  try {
    const token = await getSessionToken();
    const res = await apiFetch<{ data: VendorProductUpdateResult }>(
      `/vendors/products/${productId}`,
      { method: "PUT", body: JSON.stringify(payload) },
      token,
    );
    return { ok: true, data: res.data };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function bulkUploadVendorProductsAction(
  file: File,
): Promise<ActionResult<VendorProductBulkUploadResult>> {
  try {
    const token = await getSessionToken();
    const formData = new FormData();
    formData.append("file", file);
    const res = await apiFetch<{ data: VendorProductBulkUploadResult }>(
      "/vendors/products/bulk-upload",
      { method: "POST", body: formData },
      token,
    );
    return { ok: true, data: res.data };
  } catch (err) {
    return toErrorResult(err);
  }
}
