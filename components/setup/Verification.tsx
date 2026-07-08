import { useEffect, useState } from "react";
import { UploadBox } from "./UploadBox";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { CustomSelect } from "../CustomSelect";
import { Button } from "../Button";
import { useSetupStore } from "@/store/useSetupStore";
import {
  connectPayoutAction,
  getVerificationDocumentTypesAction,
} from "@/lib/actions/vendor";

// Fallback used if the live /verification-document-types lookup is
// unavailable. Values here won't match a real document type id, so
// submission built from these will be rejected by the backend — same
// tradeoff as the onboarding form's category/country/city fallbacks.
const FALLBACK_ID_TYPES = [
  { value: "provincial_photo_id", label: "Provincial photo ID" },
  { value: "drivers_license", label: "Driver's License" },
  { value: "permanent_resident_card", label: "Permanent Resident Card" },
  { value: "canadian_passport", label: "Canadian Passport" },
  { value: "us_passport", label: "US Passport" },
  { value: "state_id", label: "State ID" },
  { value: "us_green_card", label: "US Green Card" },
  { value: "military_id", label: "Military ID" },
];

export default function Verification() {
  const {
    verification,
    updateVerification,
    setActiveTab,
    getCompletionMetrics,
  } = useSetupStore();
  const metrics = getCompletionMetrics();

  const [idTypeOptions, setIdTypeOptions] = useState(FALLBACK_ID_TYPES);
  const [idTypesUnavailable, setIdTypesUnavailable] = useState(false);
  const [isConnectingPayout, setIsConnectingPayout] = useState(false);
  const [payoutError, setPayoutError] = useState<string | null>(null);

  useEffect(() => {
    getVerificationDocumentTypesAction().then((list) => {
      if (list.length === 0) {
        setIdTypesUnavailable(true);
        return;
      }
      setIdTypeOptions(
        list.map((type) => ({ label: type.name, value: String(type.id) })),
      );
    });
  }, []);

  const handleConnectPayout = async () => {
    setPayoutError(null);
    setIsConnectingPayout(true);
    const result = await connectPayoutAction();
    setIsConnectingPayout(false);

    if (!result.ok) {
      setPayoutError(result.message);
      return;
    }
    if (result.data.url) {
      window.location.href = result.data.url;
      return;
    }
    updateVerification({ isPayoutConnected: true });
  };

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (metrics.verification / 100) * circumference;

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
                placeholder={
                  idTypesUnavailable
                    ? "ID types unavailable — try again later"
                    : "Select ID"
                }
                options={idTypeOptions}
                value={verification.idType}
                onChange={(value) => updateVerification({ idType: value })}
              />
              {idTypesUnavailable && (
                <p className="text-xs text-amber-600">
                  We couldn&apos;t load document types. Please check back
                  shortly.
                </p>
              )}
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
                  onClick={handleConnectPayout}
                  isLoading={isConnectingPayout}
                  disabled={
                    verification.isPayoutConnected || isConnectingPayout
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
              {payoutError && (
                <p className="text-xs text-red-500">{payoutError}</p>
              )}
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
