import { ApiError } from "@/lib/errors";

// Server Actions only forward an error's `message` to the client — custom
// classes and extra fields (like ApiError's `status`/`errors`) don't survive
// the RPC boundary. So actions never throw; they resolve to this instead.
export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string; errors?: Record<string, string[]> };

export function toErrorResult(err: unknown): ActionResult<never> {
  if (err instanceof ApiError) {
    return { ok: false, message: err.message, errors: err.errors };
  }
  return { ok: false, message: "Something went wrong. Please try again." };
}
