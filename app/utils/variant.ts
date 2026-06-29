import { ProductRow, ProductVariant } from "@/types/order";

export function buildVariants(row: ProductRow): ProductVariant[] {
  const sizes = row["Variant Sizes"]?.split("|").map((v) => v.trim()) || [];

  const colors = row["Variant Colors"]?.split("|").map((v) => v.trim()) || [];

  const prices = row["Variant Prices"]?.split("|").map((v) => v.trim()) || [];

  const markdowns =
    row["Variant Markdowns"]?.split("|").map((v) => v.trim()) || [];

  const stocks = row["Variant Stocks"]?.split("|").map((v) => v.trim()) || [];

  const skus = row["Variant SKUs"]?.split("|").map((v) => v.trim()) || [];

  const maxLength = Math.max(
    sizes.length,
    colors.length,
    prices.length,
    markdowns.length,
    stocks.length,
    skus.length,
  );

  return Array.from({ length: maxLength }, (_, index) => ({
    id: crypto.randomUUID(),

    size: sizes[index] || "",
    color: colors[index] || "",

    sku: skus[index] || row.SKU,

    basePrice: prices[index] || row["Base Price"] || "",

    markdownPrice: markdowns[index] || row["Mark down Price"] || "",

    stock: stocks[index] || row["Total Inventory"] || "0",
  }));
}
