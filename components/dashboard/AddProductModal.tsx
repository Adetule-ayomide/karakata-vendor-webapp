"use client";
import { useState } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr";
import { UploadBox } from "../setup/UploadBox";
import VariantOptions from "../setup/VariantOptions";
import VariantOverview from "../setup/VariantOverview";

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  isEdit?: boolean;
}

export function AddProductModal({
  isOpen,
  onClose,
  isEdit,
}: AddProductModalProps) {
  const [taxability, setTaxability] = useState("yes");
  const [commissionType, setCommissionType] = useState("percentage");

  const [selectedVariants, setSelectedVariants] = useState<string[]>([]);
  const [variantValues, setVariantValues] = useState<Record<string, string[]>>(
    {},
  );
  const [variantInputByVariant, setVariantInputByVariant] = useState<
    Record<string, string>
  >({});
  const [variantDetails, setVariantDetails] = useState<
    Record<
      string,
      Record<string, { price: string; stock: string; sku: string }>
    >
  >({});

  if (!isOpen) return null;

  const updateVariantType = (index: number, newVariant: string) => {
    const updated = [...selectedVariants];
    const oldVariant = updated[index];
    updated[index] = newVariant;

    setSelectedVariants(updated);
    setVariantInputByVariant((prev) => {
      const next = { ...prev };
      if (oldVariant && oldVariant !== newVariant) {
        delete next[oldVariant];
      }
      if (newVariant && !(newVariant in next)) {
        next[newVariant] = "";
      }
      return next;
    });
    setVariantValues((prev) => {
      const next = { ...prev };
      if (oldVariant && oldVariant !== newVariant) {
        delete next[oldVariant];
      }
      return next;
    });
    setVariantDetails((prev) => {
      const next = { ...prev };
      if (oldVariant && oldVariant !== newVariant) {
        delete next[oldVariant];
      }
      if (newVariant && !(newVariant in next)) {
        next[newVariant] = {};
      }
      return next;
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 animate-in fade-in duration-200">
      {/* Modal Container */}
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="flex items-start justify-between px-8 pt-8 pb-4 shrink-0 border-b border-transparent">
          <div className="space-y-1">
            <h2 className="text-[20px] font-bold text-black tracking-tight">
              {isEdit ? "Edit Product" : "Add New Product"}
            </h2>
            <p className="text-sm text-kk-text font-medium">
              {isEdit
                ? "Make changes to your product and save when done."
                : "Create a new product with variants and inventory details"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-kk-text hover:text-black transition-colors rounded-full p-1 hover:bg-gray-100"
          >
            <XIcon size={20} weight="bold" />
          </button>
        </div>

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto px-8 pb-8 space-y-6 custom-scrollbar">
          {/* Product Name */}
          <div className="space-y-2">
            <label className="text-sm text-kk-text font-medium ml-1">
              Product Name
            </label>
            <input
              type="text"
              placeholder="African Classic Suit"
              className="w-full bg-[#FAFAFA] border-none rounded-xl px-5 py-3.5 text-[14px] text-black focus:ring-1 focus:ring-kk-green placeholder:text-gray-300 outline-none transition-all"
            />
          </div>

          {/* Product Description */}
          <div className="space-y-2">
            <label className="text-sm text-kk-text font-medium ml-1">
              Product Description
            </label>
            <textarea
              rows={4}
              placeholder="Describe your product"
              className="w-full bg-[#FAFAFA] border-none rounded-xl px-5 py-4 text-[14px] text-black focus:ring-1 focus:ring-kk-green placeholder:text-gray-300 outline-none resize-none transition-all"
            />
          </div>

          {/* Product Images */}
          <div className="space-y-2">
            <label className="text-sm text-kk-text font-medium ml-1">
              Product Images
            </label>
            <UploadBox label="" subtext="" allowMultiple />
          </div>

          {/* SKU and Inventory Grid */}
          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-sm text-kk-text font-medium ml-1">
                SKU
              </label>
              <input
                type="text"
                placeholder="SKU-001"
                className="w-full bg-[#FAFAFA] border-none rounded-xl px-5 py-3.5 text-[14px] text-black focus:ring-1 focus:ring-kk-green placeholder:text-gray-300 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-kk-text font-medium ml-1">
                Total Inventory
              </label>
              <input
                type="text"
                placeholder="00"
                className="w-full bg-[#FAFAFA] border-none rounded-xl px-5 py-3.5 text-[14px] text-black focus:ring-1 focus:ring-kk-green placeholder:text-gray-300 outline-none transition-all"
              />
            </div>
          </div>

          {/* Price Grid */}
          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-sm text-kk-text font-medium ml-1">
                Base Price
              </label>
              <input
                type="text"
                placeholder="$00.00"
                className="w-full bg-[#FAFAFA] border-none rounded-xl px-5 py-3.5 text-[14px] text-black focus:ring-1 focus:ring-kk-green placeholder:text-gray-300 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-kk-text font-medium ml-1">
                Mark down Price
              </label>
              <input
                type="text"
                placeholder="$00.00"
                className="w-full bg-[#FAFAFA] border-none rounded-xl px-5 py-3.5 text-[14px] text-black focus:ring-1 focus:ring-kk-green placeholder:text-gray-300 outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <VariantOptions
              setVariantDetails={setVariantDetails}
              setSelectedVariants={setSelectedVariants}
              selectedVariants={selectedVariants}
              setVariantInputByVariant={setVariantInputByVariant}
              variantInputByVariant={variantInputByVariant}
              updateVariantType={updateVariantType}
              variantValues={variantValues}
              setVariantValues={setVariantValues}
            />
          </div>

          <section>
            <VariantOverview
              selectedVariants={selectedVariants}
              variantValues={variantValues}
              variantDetails={variantDetails}
              setVariantDetails={setVariantDetails}
              setVariantValues={setVariantValues}
            />
          </section>

          {/* Taxability */}
          <div className="space-y-3 pt-2">
            <div className="space-y-1 border-b border-gray-100 pb-3">
              <h3 className="text-[14px] font-bold text-black">Taxability</h3>
              <p className="text-[12px] text-kk-text leading-relaxed pr-4">
                Indicate whether this product is subject to tax. This will be
                applied to the buyer&apos;s total at checkout.
              </p>
            </div>
            <div className="flex items-center gap-6 pt-1">
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="taxability"
                  value="yes"
                  checked={taxability === "yes"}
                  onChange={() => setTaxability("yes")}
                  className="w-4 h-4 accent-kk-green cursor-pointer"
                />
                <span className="text-sm text-black font-medium group-hover:text-gray-600">
                  Yes
                </span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="taxability"
                  value="no"
                  checked={taxability === "no"}
                  onChange={() => setTaxability("no")}
                  className="w-4 h-4 accent-kk-green cursor-pointer"
                />
                <span className="text-sm text-black font-medium group-hover:text-gray-600">
                  No
                </span>
              </label>
            </div>
          </div>

          {/* Commission */}
          <div className="space-y-3 pt-2">
            <div className="space-y-1 border-b border-gray-100 pb-3">
              <h3 className="text-[14px] font-bold text-black">Commission</h3>
              <p className="text-[12px] text-kk-text leading-relaxed pr-4">
                Indicate what type of commission applies to this product. It is
                deducted from your payout each time this product is sold.
              </p>
            </div>
            <div className="flex items-center gap-6 pt-1">
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="commission"
                  value="percentage"
                  checked={commissionType === "percentage"}
                  onChange={() => setCommissionType("percentage")}
                  className="w-4 h-4 accent-kk-green cursor-pointer"
                />
                <span className="text-sm text-black font-medium group-hover:text-gray-600">
                  Percentage
                </span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="commission"
                  value="fixed"
                  checked={commissionType === "fixed"}
                  onChange={() => setCommissionType("fixed")}
                  className="w-4 h-4 accent-kk-green cursor-pointer"
                />
                <span className="text-sm text-black font-medium group-hover:text-gray-600">
                  Fixed Amount
                </span>
              </label>
            </div>

            {/* commission value Input */}
            <div className="pt-2">
              <label className="block text-sm text-kk-text font-medium ml-1 mb-2">
                Value (Percentage or Fixed Amount)
              </label>
              <input
                type="text"
                placeholder="15"
                className="w-full bg-[#FAFAFA] border-none rounded-xl px-5 py-3.5 text-[14px] text-black focus:ring-1 focus:ring-kk-green placeholder:text-gray-300 outline-none transition-all"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 pt-4">
            <button className="bg-[#C6EB7A] hover:bg-[#b8df69] transition-colors text-black px-8 py-3.5 rounded-[10px] font-bold text-[14px]">
              Submit for Review
            </button>
            <button
              onClick={onClose}
              className="text-black hover:text-gray-600 px-4 py-3.5 rounded-[10px] font-bold text-[14px] transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
