import {
  StorefrontIcon,
  ShieldCheckIcon,
  ClockIcon,
  ShoppingBagIcon,
} from "@phosphor-icons/react/dist/ssr";
import { SetupCard } from "../SetupCard";
import { useSetupStore } from "@/store/useSetupStore"; // Update tracking link path optionally

function SetupHome({ onNavigate }: { onNavigate: (id: string) => void }) {
  const { getCompletionMetrics } = useSetupStore();
  const metrics = getCompletionMetrics();

  const getStatusLabel = (pct: number) => {
    if (pct === 100) return "Completed";
    if (pct > 0) return "In Progress";
    return "Not Started";
  };

  return (
    <div className="bg-[#F9FAFB]">
      <header className="bg-white mb-6 pl-6 lg:pl-12 pt-12 pb-2">
        <h1 className="text-4xl font-bold text-black mb-2">
          Step up your store
        </h1>
        <p className="text-black text-lg">
          Complete these steps to start receiving orders.
        </p>
      </header>

      <div className="bg-[#F9FAFB] space-y-6 px-6 lg:px-12 py-6 max-w-7xl">
        {/* Progress Overview Card */}
        <div className="bg-white rounded-xl border border-gray-100 p-4 lg:p-8">
          <div className="flex justify-between items-end mb-4">
            <span className="text-sm font-medium text-[#404040]">
              Step {metrics.completedStepsCount} of 4 Completed
            </span>
            <span className="text-2xl font-black text-gray-900">
              {metrics.overallPercentage}%
            </span>
          </div>
          <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-kk-green transition-all duration-1000"
              style={{ width: `${metrics.overallPercentage}%` }}
            />
          </div>
        </div>

        {/* Task List */}
        <SetupCard
          icon={StorefrontIcon}
          title="Business Profile"
          description="Add your business details so your store is ready for customers."
          status={getStatusLabel(metrics.profile)}
          buttonText={metrics.profile > 0 ? "Review" : "Start"}
          onAction={() => onNavigate("profile")}
        />

        <SetupCard
          icon={ShieldCheckIcon}
          title="Verification"
          description="Verify your identity and connect your payout account."
          status={getStatusLabel(metrics.verification)}
          buttonText={metrics.verification > 0 ? "Review" : "Start"}
          onAction={() => onNavigate("verification")}
        />

        <SetupCard
          icon={ClockIcon}
          title="Pickup Preferences"
          description="Set when orders can be picked up from your store."
          status={getStatusLabel(metrics.pickup)}
          buttonText={metrics.pickup > 0 ? "Review" : "Start"}
          onAction={() => onNavigate("pickup")}
        />

        <SetupCard
          icon={ShoppingBagIcon}
          title="Add Products"
          description="Add at least one product to start receiving orders."
          status={getStatusLabel(metrics.products)}
          buttonText={metrics.products > 0 ? "Review" : "Start"}
          onAction={() => onNavigate("products")}
        />
      </div>
    </div>
  );
}

export default SetupHome;
