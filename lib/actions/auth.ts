"use server";

import { apiFetch } from "@/lib/api";
import { type ActionResult, toErrorResult } from "@/lib/actions/result";
import {
  clearSessionToken,
  getSessionToken,
  setSessionToken,
} from "@/lib/session";
import { resolveVendorStage } from "@/lib/vendor-stage";
import type {
  AuthResult,
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  ResetToken,
  VerifyOtpPayload,
} from "@/types/api";

interface Envelope<T> {
  data: T;
}

type NextRoute = { next: "/onboarding" | "/app-submitted" | "/dashboard" };

async function startSession(token: string): Promise<NextRoute> {
  await setSessionToken(token);

  const stage = await resolveVendorStage(token);
  if (stage === "no-profile") return { next: "/onboarding" };
  if (stage === "pending") return { next: "/app-submitted" };
  return { next: "/dashboard" };
}

export async function registerAction(
  payload: RegisterPayload,
): Promise<ActionResult<NextRoute>> {
  try {
    const res = await apiFetch<Envelope<AuthResult>>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return { ok: true, data: await startSession(res.data.token) };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function loginAction(
  payload: LoginPayload,
): Promise<ActionResult<NextRoute>> {
  try {
    const res = await apiFetch<Envelope<AuthResult>>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return { ok: true, data: await startSession(res.data.token) };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function logoutAction(): Promise<void> {
  const token = await getSessionToken();
  if (token) {
    try {
      await apiFetch("/auth/logout", { method: "POST" }, token);
    } catch {
      // best-effort — clear the local session regardless of backend outcome
    }
  }
  await clearSessionToken();
}

export async function forgotPasswordAction(
  payload: ForgotPasswordPayload,
): Promise<ActionResult<true>> {
  try {
    await apiFetch("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return { ok: true, data: true };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function verifyOtpAction(
  payload: VerifyOtpPayload,
): Promise<ActionResult<{ resetToken: string }>> {
  try {
    const res = await apiFetch<Envelope<ResetToken>>("/auth/verify-otp", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return { ok: true, data: { resetToken: res.data.token } };
  } catch (err) {
    return toErrorResult(err);
  }
}

export async function resetPasswordAction(
  payload: ResetPasswordPayload,
): Promise<ActionResult<true>> {
  try {
    await apiFetch("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return { ok: true, data: true };
  } catch (err) {
    return toErrorResult(err);
  }
}
