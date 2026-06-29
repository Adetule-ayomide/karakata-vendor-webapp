import React, { useState } from "react";
import { Button } from "../Button";
import {
  CaretDownIcon,
  CaretUpIcon,
  PlusIcon,
  XIcon,
} from "@phosphor-icons/react/dist/ssr";
import { CustomSelect } from "../CustomSelect";

interface VariantOptionsProps {
  setVariantDetails: React.Dispatch<
    React.SetStateAction<
      Record<
        string,
        Record<string, { price: string; stock: string; sku: string }>
      >
    >
  >;
  setSelectedVariants: React.Dispatch<React.SetStateAction<string[]>>;
  selectedVariants: string[];
  setVariantInputByVariant: React.Dispatch<
    React.SetStateAction<Record<string, string>>
  >;
  variantInputByVariant: Record<string, string>;
  updateVariantType: (index: number, newVariant: string) => void;
  variantValues: Record<string, string[]>;
  setVariantValues: React.Dispatch<
    React.SetStateAction<Record<string, string[]>>
  >;
}

function VariantOptions({
  setVariantDetails,
  setSelectedVariants,
  selectedVariants,
  setVariantInputByVariant,
  variantInputByVariant,
  updateVariantType,
  variantValues,
  setVariantValues,
}: VariantOptionsProps) {
  const [isVariantsOpen, setIsVariantsOpen] = useState(false);

  const addNewVariantSlot = () => {
    setSelectedVariants((prev) => [...prev, ""]);
  };

  const productVariants = [
    { label: "Color", value: "color" },
    { label: "Size", value: "size" },
    { label: "Material", value: "material" },
  ];

  const availableVariantOptions = (index: number) =>
    productVariants.filter(
      (option) =>
        !selectedVariants.some(
          (variant, i) => variant === option.value && i !== index,
        ),
    );

  const hasEmptyVariantSlot = selectedVariants.some(
    (variant) => variant === "",
  );

  const allExistingVariantsHaveValues = selectedVariants.every(
    (variant) => variant && variantValues[variant]?.length > 0,
  );
  const canAddNewVariant =
    selectedVariants.length < productVariants.length &&
    !hasEmptyVariantSlot &&
    !selectedVariants.includes("") &&
    (selectedVariants.length === 0 || allExistingVariantsHaveValues);

  return (
    <div className="bg-white rounded-md border border-[#F5F5F5]">
      <button
        onClick={() => setIsVariantsOpen(!isVariantsOpen)}
        className="w-full flex items-center justify-between p-2.5 bg-[#FAFAFA] border border-[#F5F5F5]"
      >
        <h3 className="text-[16px] text-black">Variants (Optional)</h3>
        {isVariantsOpen ? (
          <CaretUpIcon size={20} />
        ) : (
          <CaretDownIcon size={20} />
        )}
      </button>

      {isVariantsOpen && (
        <div className="px-8 py-4 space-y-6 animate-in slide-in-from-top-2 duration-300">
          <p className="text-sm text-gray-400">
            Add size, color, or other variants
          </p>

          <div className="space-y-6">
            <>
              {selectedVariants.map((variant, index) => (
                <div key={index} className="space-y-3">
                  <CustomSelect
                    label="Product Variant"
                    options={availableVariantOptions(index)}
                    value={variant}
                    onChange={(val) => updateVariantType(index, val)}
                    labelStyle="text-kk-text font-normal!"
                  />

                  {variant && (
                    <>
                      <label className="text-kk-text text-[13px] font-normal! capitalize">
                        {variant} value
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {variantValues[variant]?.map((value) => (
                          <div
                            key={`${variant}-${value}`}
                            className="inline-flex items-center gap-2 rounded-xl bg-[#FAFFE6] px-3 py-1.5 text-sm text-kk-green"
                          >
                            <span className="capitalize">{value}</span>
                            <button
                              type="button"
                              onClick={() => {
                                setVariantValues((prev) => ({
                                  ...prev,
                                  [variant]: (prev[variant] ?? []).filter(
                                    (item) => item !== value,
                                  ),
                                }));
                                setVariantDetails((prev) => {
                                  const next = { ...prev };
                                  if (next[variant]) {
                                    const { [value]: _, ...rest } =
                                      next[variant];
                                    next[variant] = rest;
                                  }
                                  return next;
                                });
                              }}
                              className="rounded-full p-1 text-kk-green hover:bg-kk-green/10"
                            >
                              <XIcon size={14} weight="bold" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  <div className="text-kk-text text-[13px] space-y-2">
                    <input
                      type="text"
                      value={variantInputByVariant[variant] ?? ""}
                      onChange={(e) =>
                        setVariantInputByVariant((prev) => ({
                          ...prev,
                          [variant]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          const value = (
                            variantInputByVariant[variant] ?? ""
                          ).trim();
                          if (!value) return;
                          setVariantValues((prev) => {
                            const current = prev[variant] ?? [];
                            if (current.includes(value)) return prev;
                            return {
                              ...prev,
                              [variant]: [...current, value],
                            };
                          });
                          setVariantDetails((prev) => ({
                            ...prev,
                            [variant]: {
                              ...prev[variant],
                              [value]: {
                                price: "0.00",
                                stock: "0",
                                sku: "",
                              },
                            },
                          }));
                          setVariantInputByVariant((prev) => ({
                            ...prev,
                            [variant]: "",
                          }));
                        }
                      }}
                      placeholder={`Enter ${variant} value`}
                      className="w-full bg-[#FAFAFA] border-none rounded-lg p-3 text-sm focus:ring focus:ring-kk-green placeholder:text-[14px] placeholder-[#A1A1A1] outline-none"
                    />
                    <p className="text-kk-text text-[11px]">
                      Press Enter to add
                    </p>
                  </div>
                </div>
              ))}

              <Button
                variant="outline"
                className={`text-kk-green ${selectedVariants.length > 0 ? "w-full" : "w-40"}`}
                leftIcon={<PlusIcon size={18} weight="bold" />}
                onClick={addNewVariantSlot}
                disabled={!canAddNewVariant}
              >
                {selectedVariants.length === 0
                  ? "Add Variant"
                  : "Add another variant"}
              </Button>
            </>
          </div>
        </div>
      )}
    </div>
  );
}

export default VariantOptions;
