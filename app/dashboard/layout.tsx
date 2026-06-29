import { redirect } from "next/navigation";
import { DashboardProvider } from "@/components/dashboard/DashboardContext";
import { DashboardSideBar } from "@/components/dashboard/SideBar";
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
  } catch {
    stage = "no-profile"; // fail closed on an unexpected error
  }
  if (stage === "no-profile") redirect("/onboarding");
  if (stage === "pending") redirect("/app-submitted");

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
