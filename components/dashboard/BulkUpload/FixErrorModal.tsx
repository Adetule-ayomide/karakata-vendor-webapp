"use client";
import { useMemo, useState } from "react";
import {
  XIcon,
  WarningIcon,
  CaretDownIcon,
  TrashIcon,
  PlusIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ProductRow, VariantRowItem } from "@/types/order";
import { VariantRow } from "./VariantRow";
import { validateProductRow } from "@/app/utils/validateProductRow";

interface FixErrorModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRow?: ProductRow | null;
  onSave?: (updatedRow: ProductRow, moveToNext?: boolean) => void;
}

export function FixErrorModal({
  isOpen,
  onClose,
  selectedRow,
  onSave,
}: FixErrorModalProps) {
  const getInitialUrls = (row?: ProductRow | null) => {
    const urls =
      row?.["Image URLs"]
        ?.split("|")
        .map((u) => u.trim())
        .filter(Boolean) ?? [];
    return urls.length ? urls : [""];
  };

  const [prevSelectedRow, setPrevSelectedRow] = useState<
    ProductRow | null | undefined
  >(selectedRow);
  const [productName, setProductName] = useState(
    selectedRow?.["Product Name"] || "",
  );
  const [description, setDescription] = useState(
    selectedRow?.["Product Description"] || "",
  );
  const [category, setCategory] = useState(selectedRow?.Category || "");
  const [sku, setSku] = useState(selectedRow?.SKU || "");
  const [stock, setStock] = useState(selectedRow?.["Total Inventory"] || "");
  const [basePrice, setBasePrice] = useState(selectedRow?.["Base Price"] || "");
  const [markdownPrice, setMarkdownPrice] = useState(
    selectedRow?.["Mark down Price"] || "",
  );
  const [imageUrls, setImageUrls] = useState<string[]>(() =>
    getInitialUrls(selectedRow),
  );
  const [variantRows, setVariantRows] = useState<VariantRowItem[]>(
    selectedRow?._variants || [],
  );

  if (selectedRow !== prevSelectedRow) {
    setPrevSelectedRow(selectedRow);
    setProductName(selectedRow?.["Product Name"] || "");
    setDescription(selectedRow?.["Product Description"] || "");
    setCategory(selectedRow?.Category || "");
    setSku(selectedRow?.SKU || "");
    setStock(selectedRow?.["Total Inventory"] || "");
    setBasePrice(selectedRow?.["Base Price"] || "");
    setMarkdownPrice(selectedRow?.["Mark down Price"] || "");
    setImageUrls(getInitialUrls(selectedRow));
    setVariantRows(selectedRow?._variants || []);
  }

  // ── Live validation from current form state ─────────────────────────────────
  const liveErrors = useMemo(
    () =>
      validateProductRow({
        productName,
        description,
        sku,
        basePrice,
        markdownPrice,
        stock,
        imageUrls,
        variantRows,
      }),
    [
      productName,
      description,
      sku,
      basePrice,
      markdownPrice,
      stock,
      imageUrls,
      variantRows,
    ],
  );

  // Helper: does a live error message mention a keyword?
  const hasError = (...keywords: string[]) =>
    liveErrors.some((e) =>
      keywords.some((k) => e.toLowerCase().includes(k.toLowerCase())),
    );

  const fieldClass = (errorMatch: boolean) =>
    errorMatch
      ? "bg-[#FEF3F2] border border-[#FDA29B] text-[#B42318]"
      : "bg-[#FAFAFA] border border-transparent text-black";

  // ── Handlers ────────────────────────────────────────────────────────────────
  const handleImageUrlChange = (index: number, value: string) =>
    setImageUrls((prev) => prev.map((url, i) => (i === index ? value : url)));

  const handleVariantChange = (
    index: number,
    field: keyof VariantRowItem,
    value: string,
  ) =>
    setVariantRows((prev) =>
      prev.map((v, i) => (i === index ? { ...v, [field]: value } : v)),
    );

  const buildUpdatedRow = (): ProductRow => {
    const cleanedImageUrls = imageUrls.map((u) => u.trim()).filter(Boolean);
    const totalInventory = variantRows.reduce(
      (sum, v) => sum + (parseInt(v.stock, 10) || 0),
      0,
    );
    return {
      ...(selectedRow as ProductRow),
      "Product Name": productName,
      "Product Description": description,
      Category: category,
      SKU: sku,
      "Base Price": basePrice,
      "Mark down Price": markdownPrice,
      "Total Inventory": totalInventory.toString(),
      "Image URLs": cleanedImageUrls.join("|"),
      _variants: variantRows,
      _errors: liveErrors, // keep _errors in sync
      // "Variant Sizes": variantRows.map((v) => v.size).join("|"),
      // "Variant Colors": variantRows.map((v) => v.color).join("|"),
      // "Variant Prices": variantRows.map((v) => v.basePrice).join("|"),
      // "Variant Markdowns": variantRows.map((v) => v.markdownPrice).join("|"),
      // "Variant Stocks": variantRows.map((v) => v.stock).join("|"),
      // "Variant SKUs": variantRows.map((v) => v.sku).join("|"),
    };
  };

  if (!isOpen || !selectedRow) return null;

  const isFixed = liveErrors.length === 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-212.5 max-h-[95vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="px-8 pt-7 pb-4 shrink-0 relative border-b border-transparent">
          <div className="space-y-1">
            <h2 className="text-[18px] font-bold text-black tracking-tight">
              {productName || selectedRow["Product Name"] || "Unnamed Product"}
            </h2>
            <p
              className={`text-[13px] font-medium ${isFixed ? "text-green-600" : "text-gray-400"}`}
            >
              {isFixed
                ? "All errors resolved — ready to save"
                : `${liveErrors.length} error${liveErrors.length !== 1 ? "s" : ""} remaining`}
            </p>
          </div>
          <button
            onClick={onClose}
            className="absolute top-7 right-8 text-gray-400 hover:text-black transition-colors rounded-full p-1 hover:bg-gray-100"
          >
            <XIcon size={18} weight="bold" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-8 pb-6 space-y-6 custom-scrollbar">
          {/* Error / success banner */}
          {isFixed ? (
            <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-[14px] p-4 flex items-center gap-3 animate-in fade-in duration-200">
              <CheckCircleIcon
                size={22}
                weight="fill"
                className="text-green-500 shrink-0"
              />
              <p className="text-[13px] font-bold text-green-700">
                All issues resolved
              </p>
            </div>
          ) : (
            <div className="bg-[#FFF9EB] border border-[#FDEB82] rounded-[14px] p-4 flex items-start gap-3.5 animate-in fade-in duration-200">
              <WarningIcon
                size={22}
                weight="fill"
                className="text-[#F79009] shrink-0 mt-0.5"
              />
              <div className="space-y-0.5">
                <h4 className="text-[14px] font-bold text-[#B54708]">
                  {liveErrors.length} issue{liveErrors.length !== 1 ? "s" : ""}{" "}
                  to fix
                </h4>
                <ul className="text-[12px] text-[#B54708]/90 font-medium space-y-1">
                  {liveErrors.map((error, idx) => (
                    <li key={idx}>• {error}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="text-[13px] font-bold text-black tracking-wide uppercase opacity-80">
              Basic Info
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[12px] text-gray-400 font-semibold ml-0.5">
                  Product Name
                </label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className={`w-full rounded-xl px-4 py-3 text-[13px] font-medium outline-none ${fieldClass(hasError("product name"))}`}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[12px] text-gray-400 font-semibold ml-0.5">
                  Category
                </label>
                <div className="relative">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-[#FAFAFA] border border-transparent rounded-xl px-4 py-3 text-[13px] text-black font-medium outline-none appearance-none cursor-pointer focus:bg-white focus:border-gray-200"
                  >
                    <option value={category}>{category}</option>
                  </select>
                  <CaretDownIcon
                    size={14}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[12px] text-gray-400 font-semibold ml-0.5">
                Product Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your product"
                className={`w-full rounded-xl px-4 py-3 text-[13px] font-medium outline-none resize-none placeholder:text-gray-300 ${fieldClass(hasError("product description"))}`}
              />
            </div>
          </div>

          {/* Pricing & Inventory */}
          <div className="space-y-4 pt-1">
            <h3 className="text-[13px] font-bold text-black tracking-wide uppercase opacity-80">
              Pricing & Inventory
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-[12px] text-gray-400 font-semibold ml-0.5">
                  SKU
                </label>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  className={`w-full rounded-xl px-4 py-3 text-[13px] font-medium outline-none ${fieldClass(hasError("sku"))}`}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[12px] text-gray-400 font-semibold ml-0.5">
                  Stock
                </label>
                <input
                  type="text"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className={`w-full rounded-xl px-4 py-3 text-[13px] font-medium outline-none ${fieldClass(hasError("total inventory"))}`}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[12px] text-gray-400 font-semibold ml-0.5">
                  Base Price
                </label>
                <input
                  type="text"
                  value={basePrice}
                  onChange={(e) => setBasePrice(e.target.value)}
                  placeholder="20"
                  className={`w-full rounded-xl px-4 py-3 text-[13px] font-medium outline-none ${fieldClass(hasError("base price"))}`}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[12px] text-gray-400 font-semibold ml-0.5">
                  Mark down Price
                </label>
                <input
                  type="text"
                  value={markdownPrice}
                  onChange={(e) => setMarkdownPrice(e.target.value)}
                  placeholder="$15"
                  className={`w-full rounded-xl px-4 py-3 text-[13px] font-medium outline-none ${fieldClass(hasError("mark down price"))}`}
                />
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="space-y-4 pt-1">
            <h3 className="text-[13px] font-bold text-black tracking-wide uppercase opacity-80">
              Images
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-7 space-y-3">
                <label className="block text-[12px] text-gray-400 font-semibold ml-0.5">
                  Image URLs
                </label>
                {imageUrls.map((url, idx) => {
                  let urlError = false;
                  if (url.trim()) {
                    try {
                      new URL(url);
                    } catch {
                      urlError = true;
                    }
                  }
                  const emptyError =
                    !url.trim() &&
                    imageUrls.filter((u) => u.trim()).length === 0;
                  return (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={url}
                        onChange={(e) =>
                          handleImageUrlChange(idx, e.target.value)
                        }
                        placeholder="https://example.com/image.jpg"
                        className={`flex-1 rounded-xl px-4 py-3 text-[12px] font-medium outline-none ${fieldClass(urlError || emptyError)}`}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setImageUrls((prev) =>
                            prev.filter((_, i) => i !== idx),
                          )
                        }
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <TrashIcon size={18} />
                      </button>
                    </div>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setImageUrls((prev) => [...prev, ""])}
                  className="mt-2 flex items-center gap-1.5 text-[#A4D62E] hover:text-[#91C224] border border-dashed border-[#A4D62E] rounded-xl px-4 py-2.5 text-[13px] font-bold transition-all bg-white"
                >
                  <PlusIcon size={14} weight="bold" /> Add another image URL
                </button>
              </div>
              <div className="md:col-span-5 space-y-3">
                <label className="block text-[12px] text-gray-400 font-semibold ml-0.5">
                  Image Preview
                </label>
                <div className="flex flex-wrap gap-3">
                  {imageUrls.slice(0, 3).map((img, idx) => (
                    <div
                      key={idx}
                      className="relative w-21 h-23.5 rounded-xl border border-gray-100 bg-gray-50 overflow-hidden"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img || "/icons/placeholder.png"}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "/icons/placeholder.png";
                        }}
                        alt={`Preview ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Variants */}
          <div className="space-y-3 pt-1">
            <h3 className="text-[14px] font-bold text-black">
              Variants ({variantRows.length})
            </h3>
            <div className="border border-gray-100 rounded-xl overflow-hidden bg-white">
              <table className="w-full text-left text-[12px]">
                <thead className="bg-[#FAFAFA] border-b border-gray-100 text-gray-400 font-bold">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">Size</th>
                    <th className="py-2.5 px-4 font-semibold">Color</th>
                    <th className="py-2.5 px-4 font-semibold">SKU</th>
                    <th className="py-2.5 px-4 font-semibold">Base Price</th>
                    <th className="py-2.5 px-4 font-semibold">
                      Markdown Price
                    </th>
                    <th className="py-2.5 px-4 font-semibold">Stock</th>
                    <th className="py-2.5 px-4 font-semibold">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-black font-medium">
                  {variantRows.map((variant, idx) => (
                    <VariantRow
                      key={variant.id}
                      row={variant}
                      hasErrors={{
                        size: !variant.size.trim(),
                        color: !variant.color.trim(),
                        sku: !variant.sku.trim(),
                        basePrice:
                          !variant.basePrice.trim() ||
                          isNaN(parseFloat(variant.basePrice)) ||
                          parseFloat(variant.basePrice) <= 0,
                        stock:
                          isNaN(parseInt(variant.stock, 10)) ||
                          parseInt(variant.stock, 10) < 0,
                        markdownPrice: (() => {
                          const vp = parseFloat(variant.basePrice),
                            vm = parseFloat(variant.markdownPrice || "");
                          return !isNaN(vm) && !isNaN(vp) && vm >= vp;
                        })(),
                      }}
                      onChange={(field, value) =>
                        handleVariantChange(idx, field, value)
                      }
                      onRemove={() =>
                        setVariantRows((prev) =>
                          prev.filter((_, i) => i !== idx),
                        )
                      }
                    />
                  ))}
                </tbody>
              </table>
            </div>
            <button
              type="button"
              onClick={() =>
                setVariantRows((prev) => [
                  ...prev,
                  {
                    id: crypto.randomUUID(),
                    size: "",
                    color: "",
                    sku,
                    basePrice,
                    markdownPrice,
                    stock: "0",
                  },
                ])
              }
              className="flex items-center gap-1.5 text-[#A4D62E] hover:text-[#91C224] border border-[#E5F5C3] hover:bg-[#F4FBE4] rounded-xl px-4 py-2.5 text-[13px] font-bold transition-all bg-white"
            >
              <PlusIcon size={14} weight="bold" /> Add variant
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-4 shrink-0 bg-white border-t border-gray-100 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-[14px] font-bold text-gray-500 hover:text-black transition-colors"
            >
              <ArrowLeftIcon size={16} weight="bold" /> Back
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={() => onSave?.(buildUpdatedRow(), false)}
                disabled={!isFixed}
                className={`px-6 py-3 rounded-xl font-bold text-[14px] transition-all ${!isFixed ? "bg-[#D9F49F] text-black/40 cursor-not-allowed" : "bg-[#A4D62E] hover:bg-[#96C920] text-black shadow-md"}`}
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => onSave?.(buildUpdatedRow(), true)}
                disabled={!isFixed}
                className={`border px-5 py-3 rounded-xl font-bold text-[14px] flex items-center gap-1.5 transition-colors ${!isFixed ? "border-gray-200 text-gray-300 cursor-not-allowed" : "border-[#A4D62E] hover:bg-[#F4FBE4] text-[#8BB623]"}`}
              >
                Save & next error <ArrowRightIcon size={16} weight="bold" />
              </button>
            </div>
          </div>
          <p className="text-[12px] text-gray-400 font-medium">
            Need help? Check out our{" "}
            <a href="#" className="text-[#A4D62E] hover:underline">
              documentation
            </a>{" "}
            or{" "}
            <a href="#" className="text-[#A4D62E] hover:underline">
              contact support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
