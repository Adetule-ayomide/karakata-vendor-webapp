"use client";
import { useEffect, useState } from "react";
import { InfoIcon, MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";
import { StatusPill } from "./StatusPill";
import { CustomSelect } from "../CustomSelect";
import DashboardHeader from "./Header";
import OrderInfoModal from "./OrderInfoModal";
import ConfirmModal from "./ConfirmModal";
import RejectOrderModal from "./RejectOrderModal";
import {
  getVendorOrdersAction,
  updateVendorOrderStatusAction,
} from "@/lib/actions/vendor";
import type {
  VendorOrderAction,
  VendorOrderListItem,
  VendorOrderStatusAction,
} from "@/types/api";

export default function OrdersManagement() {
  const [orders, setOrders] = useState<VendorOrderListItem[]>([]);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState<{
    current_page: number;
    per_page: number;
    total: number;
  } | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchInput, setSearchInput] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);
  const [confirmAction, setConfirmAction] = useState<{
    orderId: number;
    action: VendorOrderStatusAction;
    label: string;
  } | null>(null);
  const [rejectOrderId, setRejectOrderId] = useState<number | null>(null);
  const [isSubmittingAction, setIsSubmittingAction] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const loadOrders = () => {
    getVendorOrdersAction(page).then((result) => {
      if (!result.ok) {
        setLoadError(result.message);
        return;
      }
      setOrders(result.data.data);
      setMeta(result.data.meta);
    });
  };

  useEffect(loadOrders, [page]);

  const handleActionClick = (orderId: number, action: VendorOrderAction) => {
    if (action.key === "reject") {
      setRejectOrderId(orderId);
      return;
    }
    setConfirmAction({
      orderId,
      action: action.key as VendorOrderStatusAction,
      label: action.label,
    });
  };

  const submitStatusUpdate = async (
    orderId: number,
    action: VendorOrderStatusAction,
    reason?: string,
  ) => {
    setIsSubmittingAction(true);
    setActionError(null);
    const result = await updateVendorOrderStatusAction(orderId, {
      action,
      reason,
    });
    setIsSubmittingAction(false);
    if (!result.ok) {
      setActionError(result.message);
      return;
    }
    setConfirmAction(null);
    setRejectOrderId(null);
    loadOrders();
  };

  // Built from whatever statuses actually show up, rather than a hardcoded
  // guessed list — "pending" is the only one confirmed live so far.
  const statusOptions = Array.from(new Set(orders.map((o) => o.status))).map(
    (status) => ({
      value: status,
      label: status.charAt(0).toUpperCase() + status.slice(1),
    }),
  );
  const orderFilters = [
    { value: "all", label: "All Orders" },
    ...statusOptions,
  ];

  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    const matchesSearch =
      !searchInput ||
      order.order_number.toLowerCase().includes(searchInput.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchInput.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const totalPages = meta ? Math.ceil(meta.total / meta.per_page) : 1;

  return (
    <div className="bg-[#F9FAFB] w-full min-h-screen space-y-8 animate-in fade-in duration-500">
      <DashboardHeader
        title="Orders Management"
        subtitle="Manage and track all customer orders"
      />

      <div className="pt-2 px-8 pb-8 space-y-8">
        {loadError && (
          <p className="text-xs text-amber-600">
            Couldn&apos;t load orders: {loadError}
          </p>
        )}
        {actionError && (
          <p className="text-xs text-red-500">
            Couldn&apos;t update order: {actionError}
          </p>
        )}

        <div className="bg-white flex gap-4 p-6 rounded-md">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search by order number or customer name..."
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
              {filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-8 py-10 text-sm text-gray-400 text-center"
                  >
                    No orders found.
                  </td>
                </tr>
              )}
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  onClick={() => setSelectedOrderId(order.id)}
                  className="cursor-pointer hover:bg-gray-100/30 transition-colors"
                >
                  <td className="px-8 py-6 text-sm font-medium text-black">
                    {order.order_number}
                  </td>
                  <td className="px-6 py-6 text-sm text-[#525252] font-medium">
                    {order.customer.name}
                  </td>
                  <td className="px-6 py-6">
                    <StatusPill status={order.status} />
                  </td>
                  <td className="px-6 py-6 text-sm text-[#525252] font-medium">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-6 text-sm text-[#525252] font-medium">
                    {new Date(order.pickup_time).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td className="px-6 py-6 text-sm font-medium text-[#525252]">
                    ${order.total}
                  </td>
                  <td className="px-8 py-6">
                    <div
                      className="flex items-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => setSelectedOrderId(order.id)}
                        className="p-1.5 text-gray-400 hover:text-gray-600"
                      >
                        <InfoIcon size={20} />
                      </button>
                      {order.available_actions
                        .filter((a) => a.key !== "view")
                        .map((action) => (
                          <button
                            key={action.key}
                            onClick={() => handleActionClick(order.id, action)}
                            className="bg-gray-100 hover:bg-gray-200 text-[#3F3748] text-[11px] font-bold px-4 py-2 rounded-lg"
                          >
                            {action.label}
                          </button>
                        ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-sm text-gray-500">
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {selectedOrderId !== null && (
        <OrderInfoModal
          key={selectedOrderId}
          orderId={selectedOrderId}
          onClose={() => setSelectedOrderId(null)}
        />
      )}

      <ConfirmModal
        type="status"
        isOpen={!!confirmAction}
        onClose={() => setConfirmAction(null)}
        onConfirm={() => {
          if (confirmAction) {
            submitStatusUpdate(confirmAction.orderId, confirmAction.action);
          }
        }}
        title="Confirm order update"
        subtitle={
          confirmAction ? `Mark this order as "${confirmAction.label}"?` : ""
        }
        confirmText={isSubmittingAction ? "Updating..." : "Yes, Confirm"}
      />

      <RejectOrderModal
        isOpen={rejectOrderId !== null}
        onClose={() => setRejectOrderId(null)}
        isSubmitting={isSubmittingAction}
        onConfirm={(reason) => {
          if (rejectOrderId !== null) {
            submitStatusUpdate(rejectOrderId, "reject", reason);
          }
        }}
      />
    </div>
  );
}
