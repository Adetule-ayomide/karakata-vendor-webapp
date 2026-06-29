"use client";
import { useVendorStore } from "@/store/useVendorStore";
import {
  CardholderIcon,
  ClockIcon,
  CurrencyCircleDollarIcon,
  InfoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { PayoutStatCard } from "./PayoutStatCard";
import DashboardHeader from "./Header";
import { useState } from "react";
import PayOutModal from "./PayOutModal";
import UpdatePayOutModal from "./UpdatePayoutModal";
import { PayoutHistoryItem } from "@/types/vendorStore";

export default function PayoutsManagement() {
  const { payoutDetails, updatePayoutDetails, payoutHistory } =
    useVendorStore();
  const [selectedPayout, setSelectedPayout] =
    useState<PayoutHistoryItem | null>(null);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);

  return (
    <div className="bg-[#F9FAFB] space-y-8 animate-in fade-in duration-500">
      <DashboardHeader
        title="Payouts Management"
        subtitle="Manage your payout preferences and view history"
      />

      <div className="pt-2 pb-12 px-8 space-y-8">
        <div className="grid grid-cols-3 gap-6">
          <PayoutStatCard
            title="Total Earnings"
            value="$12,458.50"
            subtext="+12.5% from last month"
            icon={CurrencyCircleDollarIcon}
            iconColor="text-[#14AE5C]"
          />
          <PayoutStatCard
            title="Pending Payouts"
            value="$1,567.25"
            subtext="Processing soon"
            icon={ClockIcon}
            iconColor="text-[#B08E42]"
          />
          <PayoutStatCard
            title="Completed Payouts"
            value="$8,132.50"
            subtext="Last 30 days"
            icon={CardholderIcon}
            iconColor="text-[#F49F1E]"
          />
        </div>

        <section className="bg-white rounded-md p-8 flex justify-between items-center">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-gray-900">Payout Method</h3>
            <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
              <span className="w-2 h-2 bg-kk-green rounded-full"></span>
              Connected Account Holder: {payoutDetails.accountHolderName} • Bank{" "}
              {payoutDetails.accountNumber} ({payoutDetails.schedule})
            </div>
          </div>
          <button
            className="bg-[#B2E12F] hover:bg-[#a1cc2a] text-black px-8 py-4 rounded-md font-bold text-sm transition-all"
            onClick={() => setUpdateModalVisible(true)}
          >
            Update Payout Details
          </button>
        </section>

        <div className="bg-white rounded-md border border-[#F5F5F5] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F5F5F5]">
                <th className="px-8 py-4 text-sm font-medium text-[#171717]">
                  Transaction ID
                </th>
                <th className="px-6 py-4 text-sm font-medium text-[#171717]">
                  Amount
                </th>
                <th className="px-6 py-4 text-sm font-medium text-[#171717]">
                  Status
                </th>
                <th className="px-6 py-4 text-sm font-medium text-[#171717]">
                  Date
                </th>
                <th className="px-6 py-4 text-sm font-medium text-[#171717]">
                  Method
                </th>
                <th className="px-8 py-4 text-sm font-medium text-[#171717] text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {payoutHistory.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-100/30 transition-colors"
                >
                  <td className="px-8 py-6 text-sm font-medium text-black">
                    {item.transactionId}
                  </td>
                  <td className="px-6 py-6 text-sm text-black">
                    {item.amount}
                  </td>
                  <td className="px-6 py-6">
                    <span
                      className={`px-4 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1.5 ${item.status === "Processing" ? "bg-[#FFF2DD] text-[#D98634]" : item.status === "Pending" ? "bg-kk-text/50" : "bg-[#E9FFEF] text-[#409261]"}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${item.status === "Processing" ? "bg-[#D98634]" : item.status === "Pending" ? "bg-kk-text" : "bg-green-500"}`}
                      />
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-sm text-[#525252]">
                    {item.date}
                  </td>
                  <td className="px-6 py-6 text-sm text-[#525252]">
                    {item.method}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button
                      className="text-[#959595] hover:text-gray-900"
                      onClick={() => setSelectedPayout(item)}
                    >
                      <InfoIcon size={22} weight="bold" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedPayout && (
        <PayOutModal
          selectedPayout={selectedPayout}
          setSelectedPayout={setSelectedPayout}
        />
      )}
      {updateModalVisible && (
        <UpdatePayOutModal
          PayoutDetails={payoutDetails}
          setPayoutDetails={updatePayoutDetails}
          setModalVisible={setUpdateModalVisible}
        />
      )}
    </div>
  );
}
