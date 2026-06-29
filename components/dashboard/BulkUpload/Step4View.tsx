import {
  CheckCircleIcon,
  PackageIcon,
  ShieldCheckIcon,
  TimerIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useDashboard } from "@/components/dashboard/DashboardContext";

export function Step4View({
  submittedCount,
  errorCount,
  onUploadMore,
  onClose,
}: {
  submittedCount: number;
  errorCount: number;
  onUploadMore: () => void;
  onClose: () => void;
}) {
  const { setActiveTab } = useDashboard();

  const handleViewProducts = () => {
    setActiveTab("products");
    onClose();
  };

  return (
    <div className="flex flex-col items-center justify-center py-2 animate-in fade-in zoom-in-95 duration-400">
      {/* Success Icon */}
      <div className="w-20 h-20 bg-[#F1FDCA] rounded-full flex items-center justify-center mb-6">
        <CheckCircleIcon size={50} color="#75A709" />
      </div>

      <h2 className="text-[20px] font-bold text-black mb-2.5 tracking-tight">
        Products uploaded successfully
      </h2>
      <p className="text-[13px] text-gray-500 font-medium text-center max-w-115 leading-relaxed mb-8">
        {submittedCount} products are submitted for review. Your inventory will
        be updated and your customers can start purchasing immediately once it
        is approved.
      </p>

      {/* CTA Buttons */}
      <div className="flex items-center gap-4 mb-12">
        <button
          onClick={handleViewProducts}
          className="bg-[#A4D62E] hover:bg-[#96C920] text-black px-6 py-3 rounded-xl font-bold text-[14px] shadow-sm transition-colors"
        >
          View Products
        </button>
        <button
          onClick={onUploadMore}
          className="bg-white border border-[#A4D62E] hover:bg-[#F4FBE4] text-[#8BB623] px-6 py-3 rounded-xl font-bold text-[14px] transition-colors shadow-sm"
        >
          Upload More products
        </button>
      </div>

      {/* Stats Cards Bottom Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-162.5">
        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-3 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-gray-200 transition-colors">
          <PackageIcon size={24} className="text-black" />
          <div>
            <div className="text-[22px] font-bold text-black leading-tight mb-0.5">
              {submittedCount}
            </div>
            <div className="text-[11px] font-bold text-gray-400 tracking-wider uppercase">
              Total Live Items
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-3 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-gray-200 transition-colors">
          <ShieldCheckIcon size={24} className="text-black" />
          <div>
            <div className="text-[22px] font-bold text-black leading-tight mb-0.5">
              {errorCount}
            </div>
            <div className="text-[11px] font-bold text-gray-400 tracking-wider uppercase">
              Errors Found
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-3 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-gray-200 transition-colors">
          <TimerIcon size={24} className="text-black" />
          <div>
            <div className="text-[18px] font-bold text-black leading-tight mb-1.5 mt-1">
              INSTANT
            </div>
            <div className="text-[11px] font-bold text-gray-400 tracking-wider uppercase">
              Global Sync Time
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
