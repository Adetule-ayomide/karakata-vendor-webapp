import { redirect } from "next/navigation";
import { ApiError } from "@/lib/errors";
import { getSessionToken } from "@/lib/session";
import { resolveVendorStage } from "@/lib/vendor-stage";
import { LogoutButton } from "@/components/LogoutButton";

export default async function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = await getSessionToken();
  if (!token) redirect("/sign-in");

  try {
    await resolveVendorStage(token);
  } catch (err) {
    // A 401 here means the token itself is stale/expired/revoked. Send the
    // user back to sign in — proxy.ts clears the dead cookie when it lands
    // there (a layout render, unlike a proxy response, can't mutate cookies)
    // — rather than letting onboarding render with a token that will
    // silently fail every authenticated fetch (e.g. business categories)
    // for the rest of the session.
    if (err instanceof ApiError && err.status === 401) {
      redirect("/sign-in");
    }
    // Any other error (network hiccup, backend 500) shouldn't block
    // onboarding — the page's own lookups already degrade gracefully to
    // fallback option lists.
  }

  return (
    <>
      <LogoutButton className="fixed top-4 right-4 sm:top-6 sm:right-8 z-20" />
      {children}
    </>
  );
}
