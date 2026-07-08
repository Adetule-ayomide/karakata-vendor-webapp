import { redirect } from "next/navigation";
import { DashboardProvider } from "@/components/dashboard/DashboardContext";
import { DashboardSideBar } from "@/components/dashboard/SideBar";
import { ApiError } from "@/lib/errors";
import { getSessionToken } from "@/lib/session";
import { resolveVendorStage } from "@/lib/vendor-stage";

export default async function VendorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = await getSessionToken();
  if (!token) redirect("/sign-in");

  let stage: Awaited<ReturnType<typeof resolveVendorStage>>;
  try {
    stage = await resolveVendorStage(token);
  } catch (err) {
    // A 401 means the token is stale/expired/revoked, not that the vendor
    // has no profile — send the user back to sign in (proxy.ts clears the
    // dead cookie when it lands there) instead of quietly routing them to
    // onboarding with a dead token.
    if (err instanceof ApiError && err.status === 401) {
      redirect("/sign-in");
    }
    stage = "no-profile"; // fail closed on any other unexpected error
  }
  if (stage === "no-profile") redirect("/onboarding");
  // TEMPORARILY loosened to let a "pending" (not-yet-approved) vendor
  // through so dashboard integration work can proceed without waiting on
  // admin approval each time. Re-tighten (redirect "pending" to
  // /app-submitted, as before) once dashboard integration is done — ask
  // the user for explicit go-ahead first, don't just revert unprompted.

  return (
    <DashboardProvider>
      <div className="flex min-h-screen bg-white">
        <aside className="w-40 md:w-64 bg-white border-r border-gray-100 flex flex-col fixed h-full">
          <DashboardSideBar />
        </aside>
        <main className="ml-36 md:ml-64 flex-1">{children}</main>
      </div>
    </DashboardProvider>
  );
}
