import { CustomSelect } from "../CustomSelect";
import { Button } from "../Button";
import { XIcon } from "@phosphor-icons/react/dist/ssr";

interface PayoutDetails {
  accountHolderName: string;
  accountNumber: string;
  routingNumber: string;
  schedule: string;
}

function UpdatePayOutModal({
  PayoutDetails,
  setPayoutDetails,
  setModalVisible,
}: {
  PayoutDetails: PayoutDetails;
  setPayoutDetails: (payout: PayoutDetails) => void;
  setModalVisible: (visible: boolean) => void;
}) {
  const payoutSchedule = [
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
    { value: "quarterly", label: "Quarterly" },
    { value: "yearly", label: "Yearly" },
  ];
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6"
      onClick={() => setModalVisible(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl space-y-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-8 py-6">
          <div>
            <h2 className="text-lg font-semibold text-black">
              Payout Settings
            </h2>
            <p className="text-sm text-[#525252] mt-1">
              Update your bank account or payout preferences
            </p>
          </div>
          <button
            onClick={() => setModalVisible(false)}
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition"
          >
            <XIcon size={22} />
          </button>
        </div>

        <div className="space-y-4 px-8 pb-10 overflow-y-auto">
          <div className="flex flex-col">
            <label className="text-kk-text">Account Holder Name</label>
            <input
              type="text"
              className="w-full mt-2 bg-[#FAFAFA] border border-[#F5F5F5] rounded-lg px-4 py-3 text-[15px] font-medium text-black outline-none focus:ring focus:ring-kk-green"
              value={PayoutDetails?.accountHolderName || ""}
              onChange={(e) =>
                setPayoutDetails({
                  ...PayoutDetails,
                  accountHolderName: e.target.value,
                })
              }
            />
          </div>

          <div className="flex flex-col">
            <label className="text-kk-text">Account Number</label>
            <input
              type="text"
              className="w-full mt-2 bg-[#FAFAFA] border border-[#F5F5F5] rounded-lg px-4 py-3 text-[15px] font-medium text-black outline-none focus:ring focus:ring-kk-green"
              value={PayoutDetails?.accountNumber || ""}
              onChange={(e) =>
                setPayoutDetails({
                  ...PayoutDetails,
                  accountNumber: e.target.value,
                })
              }
            />
          </div>

          <div className="flex flex-col">
            <label className="text-kk-text">Routing Number</label>
            <input
              type="text"
              className="w-full mt-2 bg-[#FAFAFA] border border-[#F5F5F5] rounded-lg px-4 py-3 text-[15px] font-medium text-black outline-none focus:ring focus:ring-kk-green"
              value={PayoutDetails?.routingNumber || ""}
              onChange={(e) =>
                setPayoutDetails({
                  ...PayoutDetails,
                  routingNumber: e.target.value,
                })
              }
            />
          </div>

          <div className="pb-10">
            <div className="mb-3">
              <label className="text-kk-text">Payout Schedule</label>
            </div>
            <CustomSelect
              options={payoutSchedule}
              value={PayoutDetails?.schedule || ""}
              onChange={(value) =>
                setPayoutDetails({ ...PayoutDetails, schedule: value })
              }
            />
          </div>

          <div className="flex justify-end mt-5 gap-6">
            <Button
              onClick={() => {
                setModalVisible(false);
                // save to database
              }}
              className="flex-1"
            >
              Save changes
            </Button>
            <Button
              variant="ghost"
              onClick={() => setModalVisible(false)}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UpdatePayOutModal;
