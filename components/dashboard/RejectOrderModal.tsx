"use client";
import { useState } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr";
import { Button } from "../Button";

export default function RejectOrderModal({
  isOpen,
  onClose,
  onConfirm,
  isSubmitting,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  isSubmitting: boolean;
}) {
  const [reason, setReason] = useState("");

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-lg font-semibold text-black">Reject order</h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition"
          >
            <XIcon size={20} />
          </button>
        </div>
        <p className="text-sm text-[#525252] mt-1">
          The customer will be notified. Please provide a reason.
        </p>

        <textarea
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g. Out of stock"
          className="w-full mt-4 bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl p-4 text-sm focus:ring-1 focus:ring-kk-green outline-none"
        />

        <div className="flex justify-end gap-3 mt-6">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => onConfirm(reason)}
            disabled={!reason.trim() || isSubmitting}
            isLoading={isSubmitting}
          >
            Reject order
          </Button>
        </div>
      </div>
    </div>
  );
}
