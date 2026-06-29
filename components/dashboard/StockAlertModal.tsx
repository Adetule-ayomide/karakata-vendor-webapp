"use client";
import { useState } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr";

interface StockAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StockAlertModal({ isOpen, onClose }: StockAlertModalProps) {
  const [isLowStockAlertOn, setIsLowStockAlertOn] = useState(true);
  const [notifyMethod, setNotifyMethod] = useState("in-app");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40  p-4 animate-in fade-in duration-200">
      {/* Modal Container */}
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header Section */}
        <div className="px-8 pt-8 pb-5 shrink-0 relative">
          <div className="pr-8 space-y-1.5">
            <h2 className="text-[20px] font-bold text-black tracking-tight">
              Stock Alert Threshold
            </h2>
            <p className="text-[13px] text-gray-500 font-medium leading-relaxed">
              Get notified when this product&apos;s stock drops to a certain
              quantity.
              <br />
              Set your minimum threshold below.
            </p>
          </div>
          <button
            onClick={onClose}
            className="absolute top-8 right-8 text-gray-400 hover:text-black transition-colors rounded-full p-1 hover:bg-gray-100"
          >
            <XIcon size={20} weight="bold" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-8 pb-8 custom-scrollbar">
          {/* Alert Status */}
          <div className="flex items-center justify-between py-4 border-y border-gray-100 mb-6">
            <span className="text-[14px] text-gray-600 font-medium">
              Alert status
            </span>
            <div className="flex items-center gap-2 bg-[#F2FCED] text-[#2D8A39] px-3 py-1.5 rounded-full text-[12px] font-bold tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2D8A39]"></span>
              Active
            </div>
          </div>

          {/* Form Fields (Product Info) */}
          <div className="space-y-5 mb-8">
            <div className="space-y-2">
              <label className="text-[13px] text-gray-400 font-medium ml-1">
                Product Name
              </label>
              <input
                type="text"
                defaultValue="African Classic Suit"
                readOnly
                className="w-full bg-[#F9FAFB] border-none rounded-xl px-4 py-3.5 text-[14px] text-black focus:ring-0 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[13px] text-gray-400 font-medium ml-1">
                Product Description
              </label>
              <input
                type="text"
                defaultValue="Full body suit"
                readOnly
                className="w-full bg-[#F9FAFB] border-none rounded-xl px-4 py-3.5 text-[14px] text-black focus:ring-0 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-[13px] text-gray-400 font-medium ml-1">
                  SKU
                </label>
                <input
                  type="text"
                  defaultValue="SKU-001"
                  readOnly
                  className="w-full bg-[#F9FAFB] border-none rounded-xl px-4 py-3.5 text-[14px] text-black focus:ring-0 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[13px] text-gray-400 font-medium ml-1">
                  Variants
                </label>
                <input
                  type="text"
                  defaultValue="3"
                  readOnly
                  className="w-full bg-[#F9FAFB] border-none rounded-xl px-4 py-3.5 text-[14px] text-black focus:ring-0 outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[13px] text-gray-400 font-medium ml-1">
                Total Inventory
              </label>
              <input
                type="text"
                defaultValue="3"
                readOnly
                className="w-full bg-[#F9FAFB] border-none rounded-xl px-4 py-3.5 text-[14px] text-black focus:ring-0 outline-none"
              />
            </div>
          </div>

          <hr className="border-gray-100 mb-6" />

          {/* Low Stock Alert Configuration */}
          <div className="space-y-4 mb-8">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-[15px] font-bold text-black">
                  Low Stock Alert
                </h3>
                {/* Custom Toggle Switch */}
                <button
                  type="button"
                  onClick={() => setIsLowStockAlertOn(!isLowStockAlertOn)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    isLowStockAlertOn ? "bg-[#94C926]" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      isLowStockAlertOn ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
              {!isLowStockAlertOn && (
                <p className="text-[13px] text-kk-text mt-2">
                  Notify me when stock is low
                </p>
              )}
            </div>

            {isLowStockAlertOn && (
              <div className="space-y-2">
                <label className="text-[13px] text-gray-500 font-medium">
                  Notify me when stock drops to
                </label>
                <input
                  type="text"
                  placeholder="e.g 5 units"
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-[14px] text-black focus:ring-1 focus:ring-[#94C926] focus:border-[#94C926] placeholder:text-gray-300 outline-none transition-all"
                />
              </div>
            )}
          </div>

          {/* Notification Method */}
          {isLowStockAlertOn && (
            <div className="space-y-3">
              <h3 className="text-[14px] font-bold text-black">
                Notify me via
              </h3>
              <div className="flex items-center gap-6">
                {/* In-app Radio */}

                <input
                  type="radio"
                  id="in-app"
                  name="notifyMethod"
                  value="in-app"
                  checked={notifyMethod === "in-app"}
                  onChange={() => setNotifyMethod("in-app")}
                  className="hidden"
                />
                <label
                  htmlFor="in-app"
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${notifyMethod === "in-app" ? "border-[#94C926]" : "border-gray-300 group-hover:border-gray-400"}`}
                  >
                    {notifyMethod === "in-app" && (
                      <div className="w-2 h-2 rounded-full bg-[#94C926]" />
                    )}
                  </div>
                  <span className="text-[13px] text-black font-medium">
                    In-app
                  </span>
                </label>

                {/* Email Radio */}

                <input
                  type="radio"
                  id="email"
                  name="notifyMethod"
                  value="email"
                  checked={notifyMethod === "email"}
                  onChange={() => setNotifyMethod("email")}
                  className="hidden"
                />
                <label
                  htmlFor="email"
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${notifyMethod === "email" ? "border-[#94C926]" : "border-gray-300 group-hover:border-gray-400"}`}
                  >
                    {notifyMethod === "email" && (
                      <div className="w-2 h-2 rounded-full bg-[#94C926]" />
                    )}
                  </div>
                  <span className="text-[13px] text-black font-medium">
                    Email
                  </span>
                </label>

                {/* Both Radio */}
                <input
                  type="radio"
                  id="both"
                  name="notifyMethod"
                  value="both"
                  checked={notifyMethod === "both"}
                  onChange={() => setNotifyMethod("both")}
                  className="hidden"
                />
                <label
                  htmlFor="both"
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${notifyMethod === "both" ? "border-[#94C926]" : "border-gray-300 group-hover:border-gray-400"}`}
                  >
                    {notifyMethod === "both" && (
                      <div className="w-2 h-2 rounded-full bg-[#94C926]" />
                    )}
                  </div>
                  <span className="text-[13px] text-black font-medium">
                    Both
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex items-center gap-4 pt-10">
            <button className="bg-[#A4D62E] hover:bg-[#96C920] transition-colors text-black px-8 py-3.5 rounded-xl font-bold text-[14px]">
              Save Changes
            </button>
            <button
              onClick={onClose}
              className="text-black hover:bg-gray-50 px-6 py-3.5 rounded-xl font-bold text-[14px] transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
