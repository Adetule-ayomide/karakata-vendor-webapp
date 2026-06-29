"use client";
import { useSetupStore } from "@/store/useSetupStore";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { CustomSelect } from "../CustomSelect";

export default function PickupSettings({
  isSetup = true,
}: {
  isSetup?: boolean;
}) {
  // useSetupStore().resetStore();
  const { pickup, updatePickup, setActiveTab, getCompletionMetrics } =
    useSetupStore();
  const metrics = getCompletionMetrics();

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (metrics.pickup / 100) * circumference;

  const days = ["Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun"];
  const noticeTimeRequired = [
    { value: "30", label: "30 minutes" },
    { value: "60", label: "1 hour" },
    { value: "120", label: "2 hours" },
  ];

  const toggleDay = (day: string) => {
    const prev = pickup.selectedDays;
    const updated = prev.includes(day)
      ? prev.filter((d) => d !== day)
      : [...prev, day];
    updatePickup({ selectedDays: updated });
  };

  return (
    <div className="bg-[#F9FAFB] animate-in fade-in slide-in-from-bottom-4 duration-500">
      {isSetup && (
        <div className="bg-white flex justify-between items-start px-12 pt-12 pb-6">
          <div>
            <button
              onClick={() => setActiveTab("home")}
              className="flex items-center gap-2 text-xs font-bold text-kk-text hover:text-gray-600 transition-colors mb-4 uppercase tracking-tight"
            >
              <ArrowLeftIcon size={14} weight="bold" /> Back to setup
            </button>
            <h1 className="text-[40px] font-bold text-black mb-2 tracking-tight">
              Set your pickup availability
            </h1>
            <p className="text-black text-lg">
              Let us know when orders can be picked up from your store.
            </p>
          </div>

          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="46"
                cy="46"
                r={radius}
                stroke="currentColor"
                strokeWidth="4"
                fill="transparent"
                className="text-gray-100"
              />
              <circle
                cx="46"
                cy="46"
                r={radius}
                stroke="currentColor"
                strokeWidth="4"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="text-kk-green transition-all duration-500"
              />
            </svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center text-[12px] font-black text-center">
              {metrics.pickup}%
              <span className="text-[8px] text-gray-400">completed</span>
            </span>
          </div>
        </div>
      )}

      <div
        className={`bg-[#F9FAFB] space-y-10 ${isSetup ? "px-12" : ""} py-6 max-w-7xl`}
      >
        <section className="space-y-4">
          <h3 className="text-[20px] font-semibold text-black">
            Pickup Settings
          </h3>
          <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-8">
            <div className="space-y-3">
              <label className="text-[18px] font-medium text-black">
                Minimum notice required
              </label>
              <p className="text-[14px] text-[#404040]">
                How much time you need to prepare orders before pickup
              </p>
              <CustomSelect
                options={noticeTimeRequired}
                value={pickup.noticeTime}
                placeholder="Select time"
                onChange={(value) => updatePickup({ noticeTime: value })}
              />
            </div>

            <div className="flex items-center justify-between p-6 bg-[#FAFAFA] rounded-2xl">
              <div className="space-y-1">
                <h4 className="text-[18px] font-medium text-black">
                  Same-day pickup
                </h4>
                <p className="text-[14px] text-[#404040]">
                  Allow orders to be picked up on the same day
                </p>
              </div>
              <button
                onClick={() => updatePickup({ isSameDay: !pickup.isSameDay })}
                className={`w-12 h-6 rounded-full transition-colors relative ${pickup.isSameDay ? "bg-kk-green" : "bg-gray-200"}`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${pickup.isSameDay ? "left-7" : "left-1"}`}
                />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[15px] text-black">
                  Earliest pickup time
                </label>
                <input
                  type="time"
                  value={pickup.earliestTime}
                  onChange={(e) =>
                    updatePickup({ earliestTime: e.target.value })
                  }
                  className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-kk-green outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[15px] text-black">
                  Latest pickup time
                </label>
                <input
                  type="time"
                  value={pickup.latestTime}
                  onChange={(e) => updatePickup({ latestTime: e.target.value })}
                  className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-kk-green outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-[20px] font-semibold text-black tracking-widest">
            Pickup Days
          </h3>
          <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-6">
            <div className="flex flex-wrap gap-3">
              {days.map((day, index) => (
                <button
                  key={index}
                  onClick={() => toggleDay(day)}
                  className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                    pickup.selectedDays.includes(day)
                      ? "bg-kk-green text-black"
                      : "bg-[#F5F5F5] text-gray-400 hover:bg-gray-200"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-[20px] font-semibold text-black tracking-widest">
            Extra Notes
          </h3>
          <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-6">
            <textarea
              rows={6}
              value={pickup.specialInstructions}
              onChange={(e) =>
                updatePickup({ specialInstructions: e.target.value })
              }
              placeholder="Add any special instructions for pickups (e.g), loading at dock"
              className="w-full bg-gray-50 border-none rounded-2xl p-5 text-sm focus:ring-1 focus:ring-kk-green outline-none"
            />
          </div>
        </section>

        <footer className="flex justify-between items-center pt-10 border-t border-gray-100">
          <p className="text-xs text-gray-400 font-medium italic">
            Changes are saved automatically
          </p>
          <button
            onClick={() => setActiveTab("products")}
            className="bg-kk-green hover:bg-kk-green/90 text-black px-10 py-4 rounded-xl font-black text-sm flex items-center gap-2 shadow-lg transition-all"
          >
            Continue <ArrowRightIcon size={20} weight="bold" />
          </button>
        </footer>
      </div>
    </div>
  );
}
