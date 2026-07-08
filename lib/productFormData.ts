import { dataUrlToFile } from "./dataUrl";

export interface ProductVariantField {
  name: string;
  price: string;
  stock: string;
  sku: string;
}

export interface ProductFormFields {
  name: string;
  description: string;
  categoryId: string;
  inventory: string;
  price: string;
  markdownPrice?: string;
  taxable: boolean;
  commissionType: string;
  commissionValue: string;
  images: string | string[] | null;
  variants: ProductVariantField[];
}

// Builds the FormData for POST /products (vendor setup) and, going forward,
// the dashboard's "Add Product". Confirmed against /products 2026-07-03:
// - image fields are validated as real uploads, not base64 JSON strings.
// - commission is split-brain on the backend: the validator wants nested
//   commission[type]/commission[value], but the DB-insert code reads flat
//   commission_type/commission_value — sending both keeps each layer happy.
// markdown_price wasn't collected by the setup UI when this was first
// wired, so it was never confirmed live — included here since AddProductModal
// has a real input for it, but treat it as unconfirmed until proven.
export function buildProductFormData(fields: ProductFormFields): FormData {
  const fd = new FormData();
  fd.append("name", fields.name);
  fd.append("base_price", fields.price);
  if (fields.markdownPrice) {
    fd.append("markdown_price", fields.markdownPrice);
  }
  fd.append("product_category_id", fields.categoryId);
  fd.append("inventory", fields.inventory);
  fd.append("description", fields.description);
  fd.append("is_taxable", fields.taxable ? "1" : "0");
  fd.append("commission[type]", fields.commissionType);
  fd.append("commission[value]", fields.commissionValue);
  fd.append("commission_type", fields.commissionType);
  fd.append("commission_value", fields.commissionValue);

  const images = Array.isArray(fields.images)
    ? fields.images
    : fields.images
      ? [fields.images]
      : [];
  images.forEach((item, i) => {
    if (typeof item !== "string" || !item.startsWith("data:")) return;
    fd.append("images[]", dataUrlToFile(item, `product-image-${i}`));
  });

  fields.variants.forEach((variant, i) => {
    fd.append(`variants[${i}][name]`, variant.name);
    fd.append(`variants[${i}][price]`, variant.price);
    fd.append(`variants[${i}][stock]`, variant.stock);
    fd.append(`variants[${i}][sku]`, variant.sku);
  });

  return fd;
}

// Flattens the setup store's per-variant-type grouping (e.g. "Size" ->
// ["250g", "500g"]) into the flat {name, price, stock, sku}[] the backend
// expects. Shared so AddProductModal and setup's ProductUpload build
// variants identically.
export function flattenVariantGroups(
  selectedVariants: string[],
  variantValues: Record<string, string[]>,
  variantDetails: Record<
    string,
    Record<string, { price: string; stock: string; sku: string }>
  >,
): ProductVariantField[] {
  return selectedVariants.flatMap((type) =>
    (variantValues[type] ?? []).map((value) => {
      const detail = variantDetails[type]?.[value];
      return {
        name: value,
        price: detail?.price ?? "",
        stock: detail?.stock ?? "",
        sku: detail?.sku ?? "",
      };
    }),
  );
}
