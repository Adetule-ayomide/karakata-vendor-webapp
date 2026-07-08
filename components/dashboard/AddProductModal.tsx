"use client";
import { useEffect, useState } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr";
import { UploadBox } from "../setup/UploadBox";
import VariantOptions from "../setup/VariantOptions";
import VariantOverview from "../setup/VariantOverview";
import { CustomSelect } from "../CustomSelect";
import {
  getVendorCategoriesAction,
  submitProductAction,
} from "@/lib/actions/vendor";
import {
  buildProductFormData,
  flattenVariantGroups,
} from "@/lib/productFormData";

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  isEdit?: boolean;
  onSuccess?: () => void;
}

export function AddProductModal({
  isOpen,
  onClose,
  isEdit,
  onSuccess,
}: AddProductModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<string | string[] | null>(null);
  const [categoryId, setCategoryId] = useState("");
  const [inventory, setInventory] = useState("");
  const [price, setPrice] = useState("");
  const [markdownPrice, setMarkdownPrice] = useState("");
  const [taxable, setTaxable] = useState(true);
  const [commissionType, setCommissionType] = useState("percentage");
  const [commissionValue, setCommissionValue] = useState("");

  const [categoryOptions, setCategoryOptions] = useState<
    { label: string; value: string }[]
  >([]);
  const [categoriesUnavailable, setCategoriesUnavailable] = useState(false);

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

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || isEdit) return;
    getVendorCategoriesAction().then((list) => {
      if (list.length === 0) {
        setCategoriesUnavailable(true);
        return;
      }
      setCategoryOptions(
        list.map((c) => ({ label: c.name, value: String(c.id) })),
      );
    });
  }, [isOpen, isEdit]);

  if (!isOpen) return null;

  const resetForm = () => {
    setName("");
    setDescription("");
    setImages(null);
    setCategoryId("");
    setInventory("");
    setPrice("");
    setMarkdownPrice("");
    setTaxable(true);
    setCommissionType("percentage");
    setCommissionValue("");
    setSelectedVariants([]);
    setVariantValues({});
    setVariantInputByVariant({});
    setVariantDetails({});
    setSubmitError(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const updateVariantType = (index: number, newVariant: string) => {
    const updated = [...selectedVariants];
    const oldVariant = updated[index];
    updated[index] = newVariant;
    setSelectedVariants(updated);

    setVariantInputByVariant((prev) => {
      const next = { ...prev };
      if (oldVariant && oldVariant !== newVariant) delete next[oldVariant];
      if (newVariant && !(newVariant in next)) next[newVariant] = "";
      return next;
    });
    setVariantValues((prev) => {
      const next = { ...prev };
      if (oldVariant && oldVariant !== newVariant) delete next[oldVariant];
      return next;
    });
    setVariantDetails((prev) => {
      const next = { ...prev };
      if (oldVariant && oldVariant !== newVariant) delete next[oldVariant];
      if (newVariant && !(newVariant in next)) next[newVariant] = {};
      return next;
    });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);
    const fd = buildProductFormData({
      name,
      description,
      categoryId,
      inventory,
      price,
      markdownPrice: markdownPrice || undefined,
      taxable,
      commissionType,
      commissionValue,
      images,
      variants: flattenVariantGroups(
        selectedVariants,
        variantValues,
        variantDetails,
      ),
    });
    const result = await submitProductAction(fd);
    setIsSubmitting(false);
    if (!result.ok) {
      setSubmitError(result.message);
      return;
    }
    onSuccess?.();
    handleClose();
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
            onClick={handleClose}
            className="text-kk-text hover:text-black transition-colors rounded-full p-1 hover:bg-gray-100"
          >
            <XIcon size={20} weight="bold" />
          </button>
        </div>

        {isEdit ? (
          <div className="flex-1 overflow-y-auto px-8 pb-8">
            <p className="text-sm text-amber-600 bg-amber-50 rounded-xl p-4">
              Editing isn&apos;t available yet — it needs a single-product
              detail endpoint to safely prefill this form first (the update
              endpoint replaces the whole product, so editing without seeing
              current values risks wiping data). Once that endpoint exists,
              this form will be wired up the same way as Add Product.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-8 pb-8 space-y-6 custom-scrollbar">
            {/* Product Name */}
            <div className="space-y-2">
              <label className="text-sm text-kk-text font-medium ml-1">
                Product Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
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
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your product"
                className="w-full bg-[#FAFAFA] border-none rounded-xl px-5 py-4 text-[14px] text-black focus:ring-1 focus:ring-kk-green placeholder:text-gray-300 outline-none resize-none transition-all"
              />
            </div>

            {/* Product Images */}
            <div className="space-y-2">
              <label className="text-sm text-kk-text font-medium ml-1">
                Product Images
              </label>
              <UploadBox
                label=""
                subtext=""
                allowMultiple
                value={images}
                onChange={setImages}
              />
            </div>

            {/* Category and Inventory Grid */}
            <div className="grid grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm text-kk-text font-medium ml-1">
                  Category
                </label>
                <CustomSelect
                  options={categoryOptions}
                  value={categoryId}
                  onChange={setCategoryId}
                  placeholder={
                    categoriesUnavailable
                      ? "Categories unavailable — try again later"
                      : "Select category"
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-kk-text font-medium ml-1">
                  Total Inventory
                </label>
                <input
                  type="text"
                  value={inventory}
                  onChange={(e) => setInventory(e.target.value)}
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
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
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
                  value={markdownPrice}
                  onChange={(e) => setMarkdownPrice(e.target.value)}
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
                <h3 className="text-[14px] font-bold text-black">
                  Taxability
                </h3>
                <p className="text-[12px] text-kk-text leading-relaxed pr-4">
                  Indicate whether this product is subject to tax. This will
                  be applied to the buyer&apos;s total at checkout.
                </p>
              </div>
              <div className="flex items-center gap-6 pt-1">
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="radio"
                    name="taxability"
                    checked={taxable}
                    onChange={() => setTaxable(true)}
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
                    checked={!taxable}
                    onChange={() => setTaxable(false)}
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
                <h3 className="text-[14px] font-bold text-black">
                  Commission
                </h3>
                <p className="text-[12px] text-kk-text leading-relaxed pr-4">
                  Indicate what type of commission applies to this product.
                  It is deducted from your payout each time this product is
                  sold.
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

              <div className="pt-2">
                <label className="block text-sm text-kk-text font-medium ml-1 mb-2">
                  Value (Percentage or Fixed Amount)
                </label>
                <input
                  type="text"
                  value={commissionValue}
                  onChange={(e) => setCommissionValue(e.target.value)}
                  placeholder="15"
                  className="w-full bg-[#FAFAFA] border-none rounded-xl px-5 py-3.5 text-[14px] text-black focus:ring-1 focus:ring-kk-green placeholder:text-gray-300 outline-none transition-all"
                />
              </div>
            </div>

            {submitError && (
              <p className="text-sm text-red-500">{submitError}</p>
            )}

            {/* Action Buttons */}
            <div className="flex items-center gap-4 pt-4">
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-[#C6EB7A] hover:bg-[#b8df69] transition-colors text-black px-8 py-3.5 rounded-[10px] font-bold text-[14px] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Submit for Review"}
              </button>
              <button
                onClick={handleClose}
                className="text-black hover:text-gray-600 px-4 py-3.5 rounded-[10px] font-bold text-[14px] transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
