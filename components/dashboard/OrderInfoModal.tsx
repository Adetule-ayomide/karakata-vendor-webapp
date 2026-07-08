"use client";
import { useEffect, useState } from "react";
import { XIcon } from "@phosphor-icons/react";
import { getVendorOrderAction } from "@/lib/actions/vendor";
import type { VendorOrderDetail } from "@/types/api";
import { StatusPill } from "./StatusPill";

function OrderInfoModal({
  orderId,
  onClose,
}: {
  orderId: number;
  onClose: () => void;
}) {
  const [order, setOrder] = useState<VendorOrderDetail | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Parent renders this with `key={orderId}` so switching orders remounts
  // a fresh instance instead of needing to reset state here.
  useEffect(() => {
    getVendorOrderAction(orderId).then((result) => {
      if (!result.ok) {
        setLoadError(result.message);
        return;
      }
      setOrder(result.data);
    });
  }, [orderId]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-gray-200 px-8 py-6">
          <div>
            <h2 className="text-lg font-semibold text-black">
              Order Details {order ? `- ${order.order_number}` : ""}
            </h2>
            <p className="text-sm text-[#525252] mt-1">
              Complete order information and customer details
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition"
          >
            <XIcon size={22} />
          </button>
        </div>

        {loadError && (
          <p className="px-8 pt-6 text-xs text-amber-600">
            Couldn&apos;t load order: {loadError}
          </p>
        )}

        {!order && !loadError && (
          <p className="px-8 py-10 text-sm text-gray-400 text-center">
            Loading order details...
          </p>
        )}

        {order && (
          <div className="space-y-6 px-8 py-6">
            <div className="flex items-center justify-between">
              <StatusPill status={order.status} />
              <StatusPill status={order.payment_status} />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs tracking-wide text-[#A1A1A1] capitalize">
                  Customer name
                </p>
                <p className="mt-2 text-[15px] font-medium text-black">
                  {order.customer.name}
                </p>
              </div>
              <div>
                <p className="text-xs tracking-wide text-[#A1A1A1] capitalize">
                  Customer phone number
                </p>
                <p className="mt-2 text-[15px] font-medium text-black">
                  {order.customer.phone || "—"}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs tracking-wide text-[#A1A1A1] capitalize">
                Delivery address
              </p>
              <p className="mt-2 text-[15px] font-medium text-black">
                {order.address.address}, {order.address.city},{" "}
                {order.address.state}, {order.address.country}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs tracking-wide text-[#A1A1A1] capitalize">
                  Order date
                </p>
                <p className="mt-2 text-[15px] font-medium text-black">
                  {new Date(order.created_at).toLocaleString()}
                </p>
              </div>
              {order.notes && (
                <div>
                  <p className="text-xs tracking-wide text-[#A1A1A1] capitalize">
                    Notes
                  </p>
                  <p className="mt-2 text-[15px] font-medium text-black">
                    {order.notes}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <p className="text-xs uppercase tracking-wide text-[#A1A1A1]">
                Order items
              </p>
              <div className="max-h-48 overflow-y-auto space-y-2 rounded-xl border border-[#F5F5F5]">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 px-4 py-2"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-black">
                        {item.product}
                        {item.variant ? ` (${item.variant})` : ""}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-black">
                      ${item.subtotal}
                    </p>
                  </div>
                ))}
                <div className="flex flex-col gap-2 bg-[#FAFAFA] p-4">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span>
                    <span>${order.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Tax</span>
                    <span>${order.tax}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Delivery fee</span>
                    <span>${order.delivery_fee}</span>
                  </div>
                  <div className="flex justify-between md:items-center">
                    <span className="text-sm font-semibold text-gray-600">
                      Total
                    </span>
                    <span className="text-lg font-bold text-black">
                      ${order.total}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderInfoModal;
