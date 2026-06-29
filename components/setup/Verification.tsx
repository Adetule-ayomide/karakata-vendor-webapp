import { UploadBox } from "./UploadBox";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { CustomSelect } from "../CustomSelect";
import { Button } from "../Button";
import { useSetupStore } from "@/store/useSetupStore";

export default function Verification() {
  const {
    verification,
    updateVerification,
    setActiveTab,
    getCompletionMetrics,
  } = useSetupStore();
  const metrics = getCompletionMetrics();

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (metrics.verification / 100) * circumference;

  const idTypeOptions = [
    { value: "provincial_photo_id", label: "Provincial photo ID" },
    { value: "drivers_license", label: "Driver's License" },
    { value: "permanent_resident_card", label: "Permanent Resident Card" },
    { value: "canadian_passport", label: "Canadian Passport" },
    { value: "us_passport", label: "US Passport" },
    { value: "state_id", label: "State ID" },
    { value: "us_green_card", label: "US Green Card" },
    { value: "military_id", label: "Military ID" },
  ];

  const countryTaxClassifications = [
    { value: "canadian", label: "Canadian" },
    { value: "us", label: "United States" },
    { value: "other", label: "Other" },
  ];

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
            Verify your business
          </h1>
          <p className="text-black text-lg">
            This helps us keep the marketplace secure and enables payouts.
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
            {metrics.verification}%
            <span className="text-[8px] text-gray-400">completed</span>
          </span>
        </div>
      </div>

      <div className="bg-[#F9FAFB] space-y-6 px-12 py-6 max-w-7xl">
        <section>
          <h3 className="text-[20px] font-semibold text-black pb-2">
            Identity Verification
          </h3>
          <div className="space-y-8">
            <div className="bg-white grid grid-cols-1 gap-10 rounded-3xl border border-gray-100 p-6">
              <CustomSelect
                label="Select ID Type"
                subLabel="Pick the identification document you want to submit for verification."
                placeholder="Select ID"
                options={idTypeOptions}
                value={verification.idType}
                onChange={(value) => updateVerification({ idType: value })}
              />
            </div>
            <div className="bg-white grid grid-cols-1 gap-10 rounded-3xl border border-gray-100 p-6">
              <UploadBox
                label="Government-issued ID"
                subtext="Upload a photo of your identification document..."
                value={verification.idFileUrl}
                onChange={(base64Str) =>
                  updateVerification({ idFileUrl: base64Str })
                }
              />
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-[20px] font-semibold text-black pb-2">
            Business Information
          </h3>
          <div className="bg-white grid grid-cols-1 gap-10 rounded-3xl border border-gray-100 p-6">
            <UploadBox
              label="Business Registration Document (Optional)"
              subtext="Certificate of incorporation..."
              value={verification.businessDocUrl}
              onChange={(base64Str) =>
                updateVerification({ businessDocUrl: base64Str })
              }
            />
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-bold text-black">Tax Information</h3>
          <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-bold text-black">
                Add your tax details for verification
              </p>
              <div className="bg-white grid grid-cols-1 gap-10 rounded-xl border border-gray-100 py-6 px-2">
                <CustomSelect
                  label="Country tax classification"
                  placeholder="Select tax classification"
                  value={verification.taxClassification}
                  options={countryTaxClassifications}
                  onChange={(value) =>
                    updateVerification({ taxClassification: value })
                  }
                />
              </div>
              <label className="text-sm font-semibold text-black">
                Provincial Tax Registration Number
              </label>
              <input
                placeholder="Enter your Provincial Tax Registration Number"
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-md p-2.5 text-sm focus:ring-1 focus:ring-kk-green transition-all outline-none"
                value={verification.provincialTaxRegNumber}
                onChange={(e) =>
                  updateVerification({ provincialTaxRegNumber: e.target.value })
                }
              />
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-bold text-black">Payout Setup</h3>
          <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-bold text-black">
                Connect your bank account to receive payouts securely through
                Stripe.
              </p>
              <div className="w-full">
                <Button
                  onClick={() =>
                    updateVerification({
                      isPayoutConnected: !verification.isPayoutConnected,
                    })
                  }
                  variant={
                    verification.isPayoutConnected ? "outline" : "primary"
                  }
                >
                  {verification.isPayoutConnected
                    ? "✓ Connected Account"
                    : "Connect payout account"}
                </Button>
              </div>
              <p className="text-xs text-[#A1A1A1]">
                Powered by Stripe • Secure Platform Setup
              </p>
            </div>
          </div>
        </section>

        <footer className="flex justify-between items-center pt-10 border-t border-gray-100">
          <p className="text-xs text-gray-400 font-medium italic">
            Changes are saved automatically
          </p>
          <button
            onClick={() => setActiveTab("pickup")}
            className="bg-kk-green hover:bg-kk-green/90 text-black px-10 py-4 rounded-xl font-black text-sm flex items-center gap-2 shadow-lg transition-all"
          >
            Continue <ArrowRightIcon size={20} weight="bold" />
          </button>
        </footer>
      </div>
    </div>
  );
}
