import { redirect } from "next/navigation";
import Sidebar from "@/components/setup/SideBar";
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
  } catch {
    stage = "no-profile"; // fail closed on an unexpected error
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
