"use server";

import { apiFetch } from "@/lib/api";
import { getSessionToken } from "@/lib/session";
import { type ActionResult, toErrorResult } from "@/lib/actions/result";
import type {
  VendorCategory,
  VendorOnboardPayload,
  VendorOnboardResult,
} from "@/types/api";

interface Envelope<T> {
  data: T;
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
    console.log("data res=======", res);
    return Array.isArray(res.data) ? res.data : [];
  } catch {
    return [];
  }
}

interface NamedLocation {
  id: number;
  name: string;
}

export async function getCountriesAction(): Promise<string[]> {
  try {
    const res = await apiFetch<Envelope<NamedLocation[]>>("/public/countries");
    return Array.isArray(res.data) ? res.data.map((c) => c.name) : [];
  } catch {
    return [];
  }
}

export async function getCitiesAction(country: string): Promise<string[]> {
  try {
    const res = await apiFetch<Envelope<NamedLocation[]>>(
      `/public/cities?country=${encodeURIComponent(country)}`,
    );
    return Array.isArray(res.data) ? res.data.map((c) => c.name) : [];
  } catch {
    return [];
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
    return { ok: true, data: res.data };
  } catch (err) {
    return toErrorResult(err);
  }
}
