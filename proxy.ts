import { NextRequest, NextResponse } from "next/server";
import { ApiError } from "@/lib/errors";
import { AUTH_COOKIE } from "@/lib/session";
import { resolveVendorStage } from "@/lib/vendor-stage";

const AUTH_PAGES = ["/sign-in", "/sign-up"];
const STAGE_ROUTE: Record<Awaited<ReturnType<typeof resolveVendorStage>>, string> = {
  "no-profile": "/onboarding",
  pending: "/app-submitted",
  approved: "/dashboard",
};

export async function proxy(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE)?.value;
  const { pathname } = request.nextUrl;
  const isAuthPage = AUTH_PAGES.includes(pathname);

  if (!token && !isAuthPage) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  if (token && isAuthPage) {
    // This is the one middleware path worth an extra fetch — it only runs
    // when visiting the auth pages, not on every protected-route navigation.
    // Finer-grained access control beyond "logged in or not" for /dashboard
    // and /setup themselves lives in their respective layouts.
    let stage: Awaited<ReturnType<typeof resolveVendorStage>> = "no-profile";
    try {
      stage = await resolveVendorStage(token);
    } catch (err) {
      // A 401 means this cookie's token is stale/expired/revoked on the
      // backend — it isn't "logged in with no profile", it's not logged in
      // at all. Clear it here (a proxy response, unlike a layout render, is
      // allowed to mutate cookies) and let the sign-in page render normally
      // instead of bouncing to onboarding with a dead token.
      if (err instanceof ApiError && err.status === 401) {
        const response = NextResponse.next();
        response.cookies.delete(AUTH_COOKIE);
        return response;
      }
      // Any other error: fail closed — safest landing spot on an unexpected error
    }
    return NextResponse.redirect(new URL(STAGE_ROUTE[stage], request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/setup/:path*", "/onboarding", "/sign-in", "/sign-up"],
};
