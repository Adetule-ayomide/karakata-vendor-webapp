"use client";
import { useVendorStore } from "@/store/useVendorStore";
import { InfoIcon, MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";
import { StatusPill } from "./StatusPill";
import { CustomSelect } from "../CustomSelect";
import { useState } from "react";
import DashboardHeader from "./Header";
import ConfirmModal from "./ConfirmModal";
import { Order, OrderStatus } from "@/types/vendorStore";
import OrderInfoModal from "./OrderInfoModal";

export default function OrdersManagement() {
  const { orders, updateOrderStatus } = useVendorStore();
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchInput, setSearchInput] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
    order: Order;
    action: OrderStatus;
  } | null>(null);

  const orderFilters = [
    { value: "all", label: "All Orders" },
    { value: "pending", label: "Pending" },
    { value: "completed", label: "Completed" },
    { value: "ready", label: "Ready for Pickup" },
  ];

  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      statusFilter === "all" ||
      order.status.toLowerCase().includes(statusFilter.toLowerCase());
    const matchesSearch =
      !searchInput ||
      order.id.toLowerCase().includes(searchInput.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchInput.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="bg-[#F9FAFB] w-full min-h-screen space-y-8 animate-in fade-in duration-500">
      <DashboardHeader
        title="Orders Management"
        subtitle="Manage and track all customer orders"
      />

      <div className="pt-2 px-8 pb-8 space-y-8">
        <div className="bg-white flex gap-4 p-6 rounded-md">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search by order ID or customer name..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full bg-gray-50/50 border-none rounded-xl py-4 pl-12 pr-4 text-sm outline-none focus:ring-1 focus:ring-kk-green"
            />
          </div>
          <div className="relative w-56">
            <CustomSelect
              options={orderFilters}
              value={statusFilter}
              onChange={setStatusFilter}
              placeholder="Filter status..."
            />
          </div>
        </div>

        <div className="bg-white rounded-md border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-8 py-5 text-sm font-medium text-[#171717]">
                  Order ID
                </th>
                <th className="px-6 py-5 text-sm font-medium text-[#171717]">
                  Customer
                </th>
                <th className="px-6 py-5 text-sm font-medium text-[#171717]">
                  Status
                </th>
                <th className="px-6 py-5 text-sm font-medium text-[#171717]">
                  Date
                </th>
                <th className="px-6 py-5 text-sm font-medium text-[#171717]">
                  Pickup Time
                </th>
                <th className="px-6 py-5 text-sm font-medium text-[#171717]">
                  Total
                </th>
                <th className="px-8 py-5 text-sm font-medium text-[#171717]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  onClick={() => setSelectedOrder(order)}
                  className="cursor-pointer hover:bg-gray-100/30 transition-colors"
                >
                  <td className="px-8 py-6 text-sm font-medium text-black">
                    {order.id}
                  </td>
                  <td className="px-6 py-6 text-sm text-[#525252] font-medium">
                    {order.customer}
                  </td>
                  <td className="px-6 py-6">
                    <StatusPill status={order.status} />
                  </td>
                  <td className="px-6 py-6 text-sm text-[#525252] font-medium">
                    {order.date}
                  </td>
                  <td className="px-6 py-6 text-sm text-[#525252] font-medium">
                    {order.time}
                  </td>
                  <td className="px-6 py-6 text-sm font-medium text-[#525252]">
                    {order.total}
                  </td>
                  <td className="px-8 py-6">
                    <div
                      className="flex items-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button className="p-1.5 text-gray-400 hover:text-gray-600">
                        <InfoIcon size={20} />
                      </button>
                      {order.hasAction && (
                        <button
                          onClick={() =>
                            setConfirmModal({
                              order,
                              action: order.hasAction as OrderStatus,
                            })
                          }
                          className="bg-gray-100 hover:bg-gray-200 text-[#3F3748] text-[11px] font-bold px-4 py-2 rounded-lg"
                        >
                          {order.hasAction}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedOrder && (
        <OrderInfoModal
          selectedOrder={selectedOrder}
          setSelectedOrder={setSelectedOrder}
        />
      )}

      <ConfirmModal
        type="status"
        isOpen={!!confirmModal}
        onClose={() => setConfirmModal(null)}
        onConfirm={() => {
          if (confirmModal) {
            updateOrderStatus(confirmModal.order.id, confirmModal.action);
            setConfirmModal(null);
          }
        }}
        title="Confirm Status Change"
        subtitle={
          confirmModal
            ? `Mark this order as ${confirmModal.action === "Pending" ? "Ready for pickup" : "Completed"}?`
            : ""
        }
      />
    </div>
  );
}
