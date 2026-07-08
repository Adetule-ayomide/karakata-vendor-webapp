import { redirect } from "next/navigation";
import Sidebar from "@/components/setup/SideBar";
import { ApiError } from "@/lib/errors";
import { getSessionToken } from "@/lib/session";
import { resolveVendorStage } from "@/lib/vendor-stage";

export default async function VendorSetupLayout({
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
  // Setup is open to both pending and approved vendors — only a missing
  // profile (never onboarded) is blocked.
  if (stage === "no-profile") redirect("/onboarding");

  return (
    <div className="flex min-h-screen bg-white">
      <aside className="w-40 md:w-64 bg-white border-r border-gray-100 flex flex-col fixed h-full">
        <Sidebar />
      </aside>
      <main className="ml-36 md:ml-64 flex-1">{children}</main>
    </div>
  );
}
