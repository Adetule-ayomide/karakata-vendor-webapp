import { PayOut } from "@/types/payout";
import { XIcon } from "@phosphor-icons/react";
import { StatusPill } from "./StatusPill";
import { PayoutHistoryItem } from "@/types/vendorStore";

function PayOutModal({
  selectedPayout,
  setSelectedPayout,
}: {
  selectedPayout: PayoutHistoryItem | null;
  setSelectedPayout: (payout: PayoutHistoryItem | null) => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6"
      onClick={() => setSelectedPayout(null)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-8 py-6">
          <div>
            <h2 className="text-lg font-semibold text-black">
              Payout Details - {selectedPayout?.id.toUpperCase()}
            </h2>
            <p className="text-sm text-[#525252] mt-1">
              Complete payout transaction information
            </p>
          </div>
          <button
            onClick={() => setSelectedPayout(null)}
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition"
          >
            <XIcon size={22} />
          </button>
        </div>

        <div className="space-y-6 px-8 pb-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs tracking-wide text-[#A1A1A1] capitalize">
                Amount
              </p>
              <p className="mt-2 text-[15px] font-medium text-black">
                {selectedPayout?.amount}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-xs tracking-wide text-[#A1A1A1] capitalize">
                Status
              </p>
              <StatusPill status={selectedPayout?.status || ""} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs tracking-wide text-[#A1A1A1] capitalize">
                Date
              </p>
              <p className="mt-2 text-[15px] font-medium text-black">
                {selectedPayout?.date}
              </p>
            </div>
            <div>
              <p className="text-xs tracking-wide text-[#A1A1A1] capitalize">
                Transaction ID
              </p>
              <p className="mt-2 text-[15px] font-medium text-black">
                {selectedPayout?.transactionId}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-[#A1A1A1]">
              Payment Method
            </p>
            <p className="mt-2 rounded-xl border border-[#F5F5F5] bg-[#FAFAFA] p-4 text-sm text-gray-700">
              {selectedPayout?.method}
            </p>
          </div>

          <div className="p-6 bg-[#F0FDF0] border border-[#83F28D] rounded-lg">
            {selectedPayout?.status === "Completed" && (
              <p className="text-[#13AA22] text-sm">
                This payout has been successfully processed and transferred to
                your account.
              </p>
            )}
            {selectedPayout?.status === "Pending" && (
              <p className="text-[#D98634] text-sm">
                This payout is pending processing.
              </p>
            )}
            {selectedPayout?.status === "Processing" && (
              <p className="text-[#666666] text-sm">
                This payout is currently being processed.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PayOutModal;
