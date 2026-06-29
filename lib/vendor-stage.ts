import { apiFetch } from "@/lib/api";
import { ApiError } from "@/lib/errors";
import type { VendorProfile } from "@/types/api";

interface Envelope<T> {
  data: T;
}

export type VendorStage = "no-profile" | "pending" | "approved";

// Edge-compatible (only fetch/process.env) so it works from both proxy.ts
// and Server Component layouts. Gates on `approved_at` rather than `status`
// — its name/nullability is unambiguous, while the exact non-approved
// `status` string has never been observed live (see BACKEND_INTEGRATION_ISSUES.md).
export async function resolveVendorStage(token: string): Promise<VendorStage> {
  try {
    const res = await apiFetch<Envelope<VendorProfile>>(
      "/vendors/me",
      undefined,
      token,
    );
    return res.data.approved_at ? "approved" : "pending";
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return "no-profile";
    }
    throw err;
  }
}
