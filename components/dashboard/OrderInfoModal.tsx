import { Order } from "@/types/vendorStore";
import { XIcon } from "@phosphor-icons/react";

function OrderInfoModal({
  selectedOrder,
  setSelectedOrder,
}: {
  selectedOrder: Order | null;
  setSelectedOrder: (order: Order | null) => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6"
      onClick={() => setSelectedOrder(null)}
    >
      <div
        className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-gray-200 px-8 py-6">
          <div>
            <h2 className="text-lg font-semibold text-black">
              Order Details - {selectedOrder?.id.toUpperCase()}
            </h2>
            <p className="text-sm text-[#525252] mt-1">
              Complete order information and customer details
            </p>
          </div>
          <button
            onClick={() => setSelectedOrder(null)}
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition"
          >
            <XIcon size={22} />
          </button>
        </div>

        <div className="space-y-6 px-8 py-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs tracking-wide text-[#A1A1A1] capitalize">
                Customer name
              </p>
              <p className="mt-2 text-[15px] font-medium text-black">
                {selectedOrder?.customer}
              </p>
            </div>
            <div>
              <p className="text-xs tracking-wide text-[#A1A1A1] capitalize">
                Customer phone number
              </p>
              <p className="mt-2 text-[15px] font-medium text-black">
                {selectedOrder?.customerPhone}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs tracking-wide text-[#A1A1A1] capitalize">
                Order date
              </p>
              <p className="mt-2 text-[15px] font-medium text-black">
                {selectedOrder?.date}
              </p>
            </div>
            <div>
              <p className="text-xs tracking-wide text-[#A1A1A1] capitalize">
                Pick-up time
              </p>
              <p className="mt-2 text-[15px] font-medium text-black">
                {selectedOrder?.time}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-[#A1A1A1]">
              Pick up instruction
            </p>
            <p className="mt-2 rounded-xl border border-[#F5F5F5] bg-[#FAFAFA] p-4 text-sm text-gray-700">
              {selectedOrder?.pickupInstruction}
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-xs uppercase tracking-wide text-[#A1A1A1]">
              Order item
            </p>
            <div className="h-48 overflow-y-auto space-y-2 rounded-xl border border-[#F5F5F5]">
              {selectedOrder?.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-4 px-4 py-2"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-black">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-black">{item.price}</p>
                </div>
              ))}
              <div className="flex flex-col gap-3 bg-[#FAFAFA] p-4 md:flex-row md:items-center md:justify-between">
                <span className="text-sm font-semibold text-gray-600">
                  Total
                </span>
                <span className="text-lg font-bold text-black">
                  {selectedOrder?.total}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderInfoModal;
