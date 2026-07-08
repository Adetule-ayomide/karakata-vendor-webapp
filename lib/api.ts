import { ApiError } from "@/lib/errors";

const API_BASE_URL = process.env.API_BASE_URL;

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
  token?: string,
): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("API_BASE_URL is not configured");
  }

  const headers = new Headers(init?.headers);
  headers.set("Accept", "application/json");
  // FormData bodies (file uploads) must NOT get an explicit Content-Type —
  // fetch needs to set its own multipart boundary, which it only does when
  // the header is left unset.
  if (init?.body && !(init.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
  });

  const isJson = res.headers.get("content-type")?.includes("application/json");
  let body: unknown = null;
  if (isJson) {
    try {
      body = await res.json();
    } catch {
      // Content-type claimed JSON but the body didn't parse — a truncated
      // or malformed response, usually a backend crash mid-render. Surface
      // this as a real ApiError instead of letting the SyntaxError fall
      // through to the generic "Something went wrong" fallback in
      // toErrorResult, which hides the status code entirely.
      throw new ApiError(res.status, {
        message: `Server returned a malformed response (status ${res.status}).`,
      });
    }
  }

  if (!res.ok) {
    throw new ApiError(res.status, (body as { message?: string; errors?: Record<string, string[]> }) ?? {});
  }

  return body as T;
}
