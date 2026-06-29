import { useMemo, useState } from "react";
import {
  CaretDownIcon,
  CaretUpIcon,
  PencilSimpleIcon,
  TrashIcon,
  PlusIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ProductRow, ProductVariant } from "@/types/order";
import ConfirmModal from "../ConfirmModal";

export function PreviewProductRow({
  row,
  defaultExpanded = false,
  onSave,
  onDelete,
}: {
  row: ProductRow;
  defaultExpanded?: boolean;
  onSave: (originalKey: string, updatedRow: ProductRow) => void;
  onDelete: (originalKey: string) => void;
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [isEditing, setIsEditing] = useState(false);
  const [showAllImages, setShowAllImages] = useState(false);
  const [showImageInput, setShowImageInput] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [rowData, setRowData] = useState<ProductRow>(row);
  const originalKey = `${row.SKU}-${row["Product Name"]}`;
  const [confirmDelete, setConfirmDelete] = useState(false);

  // const computedVariants = useMemo<ProductVariant[]>(() => {
  //   const rowAny = row as ProductRow & Record<string, string>;
  //   const sourceVariants = row._variants ?? [];
  //   const sizeSource = sourceVariants.length
  //     ? sourceVariants.map((v) => v.size)
  //     : (rowAny["Variant Sizes"] || rowAny["Size Variants"] || "")
  //         .split("|")
  //         .map((v) => v.trim())
  //         .filter(Boolean);
  //   const colorSource = sourceVariants.length
  //     ? sourceVariants.map((v) => v.color)
  //     : (rowAny["Variant Colors"] || rowAny["Color Variants"] || "")
  //         .split("|")
  //         .map((v) => v.trim())
  //         .filter(Boolean);

  //   const sizes = Array.from(new Set(sizeSource));
  //   const colors = Array.from(new Set(colorSource));
  //   const savedPrices = (rowAny["Variant Prices"] || "")
  //     .split("|")
  //     .map((v) => v.trim());
  //   const savedMarkdowns = (rowAny["Variant Markdowns"] || "")
  //     .split("|")
  //     .map((v) => v.trim());
  //   const savedStocks = (rowAny["Variant Stocks"] || "")
  //     .split("|")
  //     .map((v) => v.trim());
  //   const savedSkus = (rowAny["Variant SKUs"] || "")
  //     .split("|")
  //     .map((v) => v.trim());

  //   const combinations =
  //     sizes.length && colors.length
  //       ? sizes.flatMap((size) => colors.map((color) => ({ size, color })))
  //       : [{ size: sizes[0] || "", color: colors[0] || "" }];

  //   return combinations.map((combo, index) => ({
  //     id: `${combo.size}-${combo.color}-${index}`,
  //     size: combo.size,
  //     color: combo.color,
  //     sku: savedSkus[index] || row.SKU,
  //     basePrice: savedPrices[index] || rowAny["Base Price"] || "",
  //     markdownPrice: savedMarkdowns[index] || rowAny["Mark down Price"] || "",
  //     stock: savedStocks[index] || rowAny["Total Inventory"] || "0",
  //   }));
  // }, [row]);

  const computedVariants = useMemo<ProductVariant[]>(() => {
    const rowAny = row as ProductRow & Record<string, string>;
    const sourceVariants = row._variants ?? [];

    // When _variants are already saved, use them as-is — never cross-join
    if (sourceVariants.length) {
      return sourceVariants.map((v, index) => ({
        id: v.id || `${v.size}-${v.color}-${index}`,
        size: v.size,
        color: v.color,
        sku: v.sku || row.SKU,
        basePrice: v.basePrice || rowAny["Base Price"] || "",
        markdownPrice: v.markdownPrice || rowAny["Mark down Price"] || "",
        stock: v.stock ?? "0",
      }));
    }

    // First-time load from raw CSV columns — cross-join is intentional here
    const sizeSource = (
      rowAny["Variant Sizes"] ||
      rowAny["Size Variants"] ||
      ""
    )
      .split("|")
      .map((v) => v.trim())
      .filter(Boolean);
    const colorSource = (
      rowAny["Variant Colors"] ||
      rowAny["Color Variants"] ||
      ""
    )
      .split("|")
      .map((v) => v.trim())
      .filter(Boolean);

    const sizes = Array.from(new Set(sizeSource));
    const colors = Array.from(new Set(colorSource));

    const savedPrices = (rowAny["Variant Prices"] || "")
      .split("|")
      .map((v) => v.trim());
    const savedMarkdowns = (rowAny["Variant Markdowns"] || "")
      .split("|")
      .map((v) => v.trim());
    const savedStocks = (rowAny["Variant Stocks"] || "")
      .split("|")
      .map((v) => v.trim());
    const savedSkus = (rowAny["Variant SKUs"] || "")
      .split("|")
      .map((v) => v.trim());

    const combinations =
      sizes.length && colors.length
        ? sizes.flatMap((size) => colors.map((color) => ({ size, color })))
        : [{ size: sizes[0] || "", color: colors[0] || "" }];

    return combinations.map((combo, index) => ({
      id: `${combo.size}-${combo.color}-${index}`,
      size: combo.size,
      color: combo.color,
      sku: savedSkus[index] || row.SKU,
      basePrice: savedPrices[index] || rowAny["Base Price"] || "",
      markdownPrice: savedMarkdowns[index] || rowAny["Mark down Price"] || "",
      // Don't fall back to Total Inventory here — that's a product-level field,
      // not a per-variant stock, and causes inflated totals on missing indexes
      stock: savedStocks[index] || "0",
    }));
  }, [row]);

  const [lastRow, setLastRow] = useState<ProductRow>(row);
  const [variantRows, setVariantRows] =
    useState<ProductVariant[]>(computedVariants);

  if (lastRow !== row) {
    setLastRow(row);
    setVariantRows(computedVariants);
  }

  const imageUrls =
    row["Image URLs"]
      ?.split("|")
      .map((url) => url.trim())
      .filter(Boolean) || [];
  const displayImages = showAllImages ? imageUrls : imageUrls.slice(0, 3);
  const additionalImageCount = Math.max(0, imageUrls.length - 3);

  const rowDataAny = row as ProductRow & Record<string, string>;
  const sizes = Array.from(
    new Set(
      (rowDataAny["Variant Sizes"] || rowDataAny["Size Variants"] || "")
        .split("|")
        .map((value: string) => value.trim())
        .filter(Boolean) || [],
    ),
  );
  const colors = Array.from(
    new Set(
      (rowDataAny["Variant Colors"] || rowDataAny["Color Variants"] || "")
        .split("|")
        .map((value: string) => value.trim())
        .filter(Boolean) || [],
    ),
  );

  // const buildUpdatedRow = (): ProductRow => {
  //   const uniqueSizes = Array.from(
  //     new Set(variantRows.map((variant) => variant.size).filter(Boolean)),
  //   );
  //   const uniqueColors = Array.from(
  //     new Set(variantRows.map((variant) => variant.color).filter(Boolean)),
  //   );
  //   const variantPrices = variantRows.map((variant) =>
  //     variant.basePrice.trim(),
  //   );
  //   const variantStocks = variantRows.map((variant) => variant.stock.trim());
  //   const variantSkus = variantRows.map((variant) => variant.sku.trim());
  //   const totalStock = variantRows
  //     .reduce((sum, variant) => sum + Number(variant.stock || 0), 0)
  //     .toString();

  //   const updatedRow = {
  //     ...row,
  //     _variants: variantRows,
  //     "Variant Sizes": uniqueSizes.join("|"),
  //     "Variant Colors": uniqueColors.join("|"),
  //     "Base Price": variantRows[0]?.basePrice || row["Base Price"],
  //     "Total Inventory": totalStock || row["Total Inventory"],
  //     SKU: variantRows[0]?.sku || row.SKU,
  //     "Variant Prices": variantPrices.join("|"),
  //     "Variant Stocks": variantStocks.join("|"),
  //     "Variant SKUs": variantSkus.join("|"),
  //   };

  //   return updatedRow as unknown as ProductRow;
  // };

  const buildUpdatedRow = (): ProductRow => {
    const uniqueSizes = Array.from(
      new Set(variantRows.map((v) => v.size).filter(Boolean)),
    );
    const uniqueColors = Array.from(
      new Set(variantRows.map((v) => v.color).filter(Boolean)),
    );
    const variantPrices = variantRows.map((v) => v.basePrice.trim());
    const variantStocks = variantRows.map((v) => v.stock.trim());
    const variantSkus = variantRows.map((v) => v.sku.trim());

    // Use parseInt to avoid NaN from whitespace or empty strings corrupting the sum
    const totalStock = variantRows
      .reduce((sum, v) => sum + (parseInt(v.stock.trim(), 10) || 0), 0)
      .toString();

    return {
      ...row,
      _variants: variantRows,
      "Variant Sizes": uniqueSizes.join("|"),
      "Variant Colors": uniqueColors.join("|"),
      "Base Price": variantRows[0]?.basePrice || row["Base Price"],
      "Total Inventory": totalStock, // always use the computed sum, never fall back to stale value
      SKU: variantRows[0]?.sku || row.SKU,
      "Variant Prices": variantPrices.join("|"),
      "Variant Stocks": variantStocks.join("|"),
      "Variant SKUs": variantSkus.join("|"),
    } as unknown as ProductRow;
  };

  const handleSaveChanges = () => {
    const updatedRow = buildUpdatedRow();
    setRowData(updatedRow);
    setIsEditing(false);
    onSave(originalKey, updatedRow);
  };

  const handleAddImage = () => {
    const nextUrl = newImageUrl.trim();
    if (!nextUrl) return;

    const updatedRow: ProductRow = {
      ...row,
      "Image URLs": [...imageUrls, nextUrl].join("|"),
    };
    setRowData(updatedRow);
    setNewImageUrl("");
    setShowImageInput(false);
    setShowAllImages(true);
    onSave(originalKey, updatedRow);
  };

  return (
    <div
      className={`transition-colors ${isExpanded ? "bg-[#FAFAFA]" : "bg-white hover:bg-gray-50/50"}`}
    >
      {/* Header Row (Always Visible) */}
      <div
        className="flex items-center py-4 px-5 cursor-pointer gap-4"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <button className="text-gray-400 hover:text-black p-1 shrink-0 transition-colors">
          {isExpanded ? (
            <CaretUpIcon size={18} weight="bold" />
          ) : (
            <CaretDownIcon size={18} weight="bold" />
          )}
        </button>

        <div className="flex items-center gap-3 w-55 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrls[0] || "/icons/placeholder.png"}
            alt={rowData["Product Name"]}
            className="w-10 h-10 rounded-lg object-cover border border-gray-200"
          />
          <div className="truncate">
            <h4 className="text-[13px] font-bold text-black truncate">
              {rowData["Product Name"]}
            </h4>
            <p className="text-[11px] text-gray-400 font-semibold truncate">
              {rowData.SKU}
            </p>
          </div>
        </div>

        <div className="w-16 shrink-0 text-[13px] font-bold text-black">
          ${rowData["Base Price"]}
        </div>
        <div className="w-12 shrink-0 text-[13px] font-medium text-gray-500">
          {rowData["Total Inventory"]}
        </div>

        <div className="w-30 shrink-0">
          <p className="text-[12px] font-medium text-gray-500 leading-tight">
            {sizes.length} Sizes
          </p>
          <p className="text-[11px] text-gray-400 font-medium">
            {colors.length} Colors
          </p>
        </div>

        <div className="flex-1 flex items-center gap-1.5">
          <div className="flex -space-x-2">
            {imageUrls.slice(0, 2).map((img, idx) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={idx}
                src={img || "/icons/placeholder.png"}
                className="w-7 h-7 rounded bg-white border border-white object-cover"
                alt=""
              />
            ))}
          </div>
          {additionalImageCount > 0 && (
            <span className="text-[11px] text-gray-500 font-medium ml-1">
              +{additionalImageCount}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0 pr-2">
          <button
            className="p-1.5 text-gray-500 hover:text-black hover:bg-gray-100 rounded-md transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(true);
              setIsEditing(true);
            }}
          >
            <PencilSimpleIcon size={18} weight="bold" />
          </button>
          <button
            className="p-1.5 text-gray-500 hover:text-[#F04438] hover:bg-[#FEF3F2] rounded-md transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setConfirmDelete(true);
            }}
          >
            <TrashIcon size={18} weight="bold" />
          </button>
        </div>
      </div>

      {/* Expanded Details Body */}
      {isExpanded && (
        <div className="px-14 pb-6 pt-2 flex flex-col gap-6 border-t border-gray-100 bg-[#FAFAFA] animate-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-1 xl:grid-cols-[1.75fr_1fr] gap-6">
            <div className="space-y-4">
              <div className="max-h-60 border border-gray-100 rounded-xl overflow-y-auto bg-white shadow-sm">
                <div className="px-4 py-3 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                  <h5 className="text-[13px] font-bold text-black">
                    Variants ({variantRows.length})
                  </h5>
                  {isEditing && (
                    <button
                      className="text-[12px] text-[#A4D62E] hover:text-[#91C224] font-bold"
                      onClick={handleSaveChanges}
                    >
                      Save edit
                    </button>
                  )}
                </div>
                <table className="w-full text-left text-[12px]">
                  <thead className="bg-[#FAFAFA] border-b border-gray-100 text-gray-500 font-semibold">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold">Size</th>
                      <th className="py-2.5 px-4 font-semibold">Color</th>
                      <th className="py-2.5 px-4 font-semibold">SKU</th>
                      <th className="py-2.5 px-4 font-semibold">Price</th>
                      <th className="py-2.5 px-4 font-semibold">Stock</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {variantRows.map((variant, idx) => (
                      <tr key={variant.id} className="hover:bg-gray-50/40">
                        <td className="py-2.5 px-4">
                          {isEditing ? (
                            <input
                              value={variant.size}
                              onChange={(e) =>
                                setVariantRows((prev) =>
                                  prev.map((item, index) =>
                                    index === idx
                                      ? { ...item, size: e.target.value }
                                      : item,
                                  ),
                                )
                              }
                              className="w-10 rounded-lg border border-gray-200 bg-[#FAFAFA] px-2 py-1 text-[12px] text-gray-700 outline-none focus:bg-white focus:border-gray-300"
                            />
                          ) : (
                            <span className="font-bold text-gray-700">
                              {variant.size}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-4">
                          {isEditing ? (
                            <input
                              value={variant.color}
                              onChange={(e) =>
                                setVariantRows((prev) =>
                                  prev.map((item, index) =>
                                    index === idx
                                      ? { ...item, color: e.target.value }
                                      : item,
                                  ),
                                )
                              }
                              className="w-14 rounded-lg border border-gray-200 bg-[#FAFAFA] px-2 py-1 text-[12px] text-gray-700 outline-none focus:bg-white focus:border-gray-300"
                            />
                          ) : (
                            <span className="text-gray-500">
                              {variant.color}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-4">
                          {isEditing ? (
                            <input
                              value={variant.sku}
                              onChange={(e) =>
                                setVariantRows((prev) =>
                                  prev.map((item, index) =>
                                    index === idx
                                      ? { ...item, sku: e.target.value }
                                      : item,
                                  ),
                                )
                              }
                              className="w-18 rounded-lg border border-gray-200 bg-[#FAFAFA] px-2 py-1 text-[12px] text-gray-700 outline-none focus:bg-white focus:border-gray-300"
                            />
                          ) : (
                            <span className="text-gray-400 text-[11px] font-semibold">
                              {variant.sku}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-4">
                          {isEditing ? (
                            <input
                              value={variant.basePrice}
                              onChange={(e) =>
                                setVariantRows((prev) =>
                                  prev.map((item, index) =>
                                    index === idx
                                      ? { ...item, basePrice: e.target.value }
                                      : item,
                                  ),
                                )
                              }
                              className="w-18 rounded-lg border border-gray-200 bg-[#FAFAFA] px-2 py-1 text-center text-[12px] text-gray-700 outline-none focus:bg-white focus:border-gray-300"
                            />
                          ) : (
                            <span>{variant.basePrice}</span>
                          )}
                        </td>
                        <td className="py-2.5 px-4">
                          {isEditing ? (
                            <input
                              value={variant.stock}
                              onChange={(e) =>
                                setVariantRows((prev) =>
                                  prev.map((item, index) =>
                                    index === idx
                                      ? { ...item, stock: e.target.value }
                                      : item,
                                  ),
                                )
                              }
                              className="w-12 rounded-lg border border-gray-200 bg-[#FAFAFA] px-2 py-1 text-center text-[12px] text-gray-700 outline-none focus:bg-white focus:border-gray-300"
                            />
                          ) : (
                            <span className="text-gray-500">
                              {variant.stock}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h5 className="text-[13px] font-bold text-black">
                  Product Images ({imageUrls.length})
                </h5>
                {imageUrls.length > 3 ? (
                  <button
                    className="text-[11px] text-[#A4D62E] font-bold hover:underline"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowAllImages((prev) => !prev);
                    }}
                  >
                    {showAllImages ? "Show less" : "View all"}
                  </button>
                ) : null}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {displayImages.map((img, idx) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={idx}
                    src={img || "/icons/placeholder.png"}
                    className="w-full h-20 rounded-lg object-cover border border-gray-200 shadow-sm"
                    alt=""
                  />
                ))}
              </div>
              {showImageInput ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="https://example.com/new-image.jpg"
                    className="flex-1 rounded-xl border border-gray-200 bg-[#FAFAFA] px-4 py-3 text-[13px] text-black outline-none focus:bg-white focus:border-gray-200"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddImage();
                    }}
                    className="bg-[#A4D62E] hover:bg-[#96C920] text-black px-4 py-2 rounded-xl font-bold text-[12px]"
                  >
                    Add
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowImageInput(true);
                  }}
                  className="flex items-center gap-1.5 text-[#A4D62E] hover:text-[#91C224] border border-[#E5F5C3] hover:bg-[#F4FBE4] rounded-lg px-3 py-2 text-[12px] font-bold transition-all bg-white shadow-sm"
                >
                  <PlusIcon size={14} weight="bold" /> Add Image
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        type="delete"
        title="Delete Product"
        subtitle="Are you sure you want to delete this product?"
        onConfirm={() => onDelete(originalKey)}
      />
    </div>
  );
}
