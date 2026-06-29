import { UploadBox } from "./UploadBox";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  PlusIcon,
} from "@phosphor-icons/react/dist/ssr";
import OperatingHour from "../dashboard/OperatingHour";
import { useSetupStore } from "@/store/useSetupStore";

export default function BusinessProfile() {
  const { profile, updateProfile, setActiveTab, getCompletionMetrics } =
    useSetupStore();
  const metrics = getCompletionMetrics();

  // Radian stroke configuration tracking calculations
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (metrics.profile / 100) * circumference;

  return (
    <div className="bg-[#F9FAFB]">
      <div className="bg-white flex justify-between items-start px-12 pt-12 pb-6">
        <div>
          <button
            onClick={() => setActiveTab("home")}
            className="flex items-center gap-2 text-sm font-semibold text-kk-text hover:text-gray-600 transition-colors mb-4 tracking-tight cursor-pointer"
          >
            <ArrowLeftIcon size={14} weight="bold" /> Back to setup
          </button>
          <h1 className="text-[40px] font-bold text-black mb-2 tracking-tight">
            Set up your store profile
          </h1>
          <p className="text-black text-lg">
            Add your business details so your store is ready for customers.
          </p>
        </div>

        {/* Radial Progress Metric */}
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
            {metrics.profile}%
            <span className="text-[8px]! text-gray-400">completed</span>
          </span>
        </div>
      </div>

      <div className="bg-[#F9FAFB] space-y-6 px-12 py-6 max-w-7xl">
        <section>
          <h3 className="text-[20px] font-semibold text-black pb-2">
            Branding
          </h3>
          <div className="space-y-8">
            <div className="bg-white grid grid-cols-1 gap-10 rounded-3xl border border-gray-100 p-6">
              <UploadBox
                label="Store Logo"
                subtext="This will appear on your store page"
                value={profile.logoUrl}
                onChange={(base64Str) => updateProfile({ logoUrl: base64Str })}
              />
            </div>
            <div className="bg-white grid grid-cols-1 gap-10 rounded-3xl border border-gray-100 p-6">
              <UploadBox
                label="Store Banner"
                subtext="Banner image for your store profile"
                value={profile.bannerUrl}
                onChange={(base64Str) =>
                  updateProfile({ bannerUrl: base64Str })
                }
              />
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-bold text-black">Store Details</h3>
          <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-bold text-black">
                Store Description
              </label>
              <p className="text-xs text-[#404040] mt-1">
                Give a short overview of your products...
              </p>
              <textarea
                rows={4}
                value={profile.description}
                onChange={(e) => updateProfile({ description: e.target.value })}
                placeholder="Tell customers about your store..."
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-2xl p-5 text-sm focus:ring-1 focus:ring-kk-green transition-all outline-none"
              />
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-8">
            <div className="space-y-2">
              <label className="text-sm font-bold text-black">
                Store Policies
              </label>
              <p className="text-xs text-[#404040] mt-1">
                Let customers know your terms...
              </p>
              <textarea
                rows={4}
                value={profile.policies}
                onChange={(e) => updateProfile({ policies: e.target.value })}
                placeholder="Return policy, shipping information..."
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-2xl p-5 text-sm focus:ring-1 focus:ring-kk-green transition-all outline-none"
              />
            </div>
          </div>
        </section>

        <OperatingHour />

        <section className="bg-white rounded-3xl border border-gray-100 p-10">
          <h3 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-widest">
            Additional Locations
          </h3>
          <button className="flex items-center gap-2 px-5 py-3 border border-kk-green/30 rounded-xl text-kk-green font-bold text-sm hover:bg-kk-green/5 transition-colors">
            <PlusIcon size={18} weight="bold" /> Add location
          </button>
        </section>

        <footer className="flex justify-between items-center pt-10 border-t border-gray-100">
          <p className="text-xs text-gray-400 font-medium italic">
            Changes are saved automatically
          </p>
          <button
            onClick={() => setActiveTab("verification")}
            className="bg-kk-green hover:bg-kk-green/90 text-black px-10 py-4 rounded-xl font-black text-sm flex items-center gap-2 shadow-lg transition-all"
          >
            Continue <ArrowRightIcon size={20} weight="bold" />
          </button>
        </footer>
      </div>
    </div>
  );
}
