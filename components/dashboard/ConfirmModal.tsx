import { XIcon } from "@phosphor-icons/react/dist/ssr";
import { Button } from "../Button";

interface ConfirmModalProps {
  type: "delete" | "status";
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  subtitle: string;
  confirmText?: string;
  cancelText?: string;
}

export default function ConfirmModal({
  type,
  isOpen,
  onClose,
  onConfirm,
  title,
  subtitle,
  confirmText = "Yes, Confirm",
  cancelText = "Cancel",
}: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl p-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition"
          >
            <XIcon size={20} />
          </button>
        </div>

        <div className="flex flex-col items-center px-6 py-4">
          <h2 className="text-[24px] font-semibold text-black">{title}</h2>
          <p className="text-center text-[15px] text-black mt-1">{subtitle}</p>
          <p className="text-center text-[15px] text-black">
            {type === "delete" && "This action cannot be undone."}
            {type === "status" && "The customer will be notified."}
          </p>
        </div>

        <div className="flex justify-center gap-4 px-6 py-6">
          <Button
            onClick={onClose}
            className="flex-1 bg-[#F5F5F5] text-[#404040] hover:bg-[#E5E5E5] transition"
          >
            {cancelText}
          </Button>
          <Button
            onClick={onConfirm}
            className={`flex-1 text-[#404040] ${type === "delete" ? "bg-[#F49F1E] hover:bg-[#E08C0D] text-white" : "bg-kk-green hover:bg-kk-green/90"} transition`}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
}
