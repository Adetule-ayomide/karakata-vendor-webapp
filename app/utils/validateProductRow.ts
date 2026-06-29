import { VariantRowItem } from "@/types/order";

export interface ProductFormFields {
  productName: string;
  description: string;
  sku: string;
  basePrice: string;
  markdownPrice: string;
  stock: string;
  imageUrls: string[];
  variantRows: VariantRowItem[];
}

export function validateProductRow(fields: ProductFormFields): string[] {
  const errors: string[] = [];

  // Basic fields
  if (!fields.productName.trim()) errors.push("Product Name is required");

  if (!fields.description.trim())
    errors.push("Product Description is required");

  if (!fields.sku.trim()) errors.push("SKU is required");

  // Pricing
  const basePrice = parseFloat(fields.basePrice);
  if (!fields.basePrice.trim()) {
    errors.push("Base Price is required and must be a positive number");
  } else if (isNaN(basePrice) || basePrice <= 0) {
    errors.push("Base Price must be a positive number");
  }

  const markdownPrice = parseFloat(fields.markdownPrice);
  if (
    fields.markdownPrice.trim() &&
    !isNaN(markdownPrice) &&
    !isNaN(basePrice) &&
    markdownPrice >= basePrice
  ) {
    errors.push("Mark down Price must be less than Base Price");
  }

  // Inventory
  const inv = parseInt(fields.stock, 10);
  if (fields.stock.trim() && (isNaN(inv) || inv < 1)) {
    errors.push("Total Inventory must be 1 or more");
  }

  // Image URLs
  const validUrls = fields.imageUrls.map((u) => u.trim()).filter(Boolean);
  if (!validUrls.length) {
    errors.push("At least one Image URL is required");
  } else {
    validUrls.forEach((url, i) => {
      try {
        new URL(url);
      } catch {
        errors.push(`Image URL ${i + 1} is not a valid URL ("${url}")`);
      }
    });
  }

  // Variants
  fields.variantRows.forEach((v, i) => {
    const label = `Variant ${i + 1}${v.size || v.color ? ` (${[v.size, v.color].filter(Boolean).join(" / ")})` : ""}`;

    if (!v.sku.trim()) errors.push(`${label}: SKU is required`);

    const variantSize = v.size.trim();
    const variantColor = v.color.trim();
    if (!variantSize) {
      errors.push(`${label}: Size must be provided`);
    }

    if (!variantColor) {
      errors.push(`${label}: Color must be provided`);
    }

    const variantBasePrice = parseFloat(v.basePrice);
    if (!v.basePrice.trim()) {
      errors.push(`${label}: Price is required`);
    } else if (isNaN(variantBasePrice) || variantBasePrice <= 0) {
      errors.push(`${label}: Price must be a positive number`);
    }

    const variantStock = parseInt(v.stock, 10);
    if (v.stock.trim() && (isNaN(variantStock) || variantStock < 1)) {
      errors.push(`${label}: Stock must be 1 or more`);
    }

    const variantMarkdownPrice = parseFloat(v.markdownPrice || "");
    if (
      !isNaN(variantMarkdownPrice) &&
      !isNaN(variantBasePrice) &&
      variantMarkdownPrice >= variantBasePrice
    ) {
      errors.push(`${label}: Markdown price must be less than base price`);
    }
  });

  return errors;
}
