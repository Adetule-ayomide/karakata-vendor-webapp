export interface Order {
  id: string;
  customer: string;
  customerPhone: string;
  status: string;
  date: string;
  time: string;
  total: string;
  pickupInstruction: string;
  hasAction?: string;
  items: { name: string; quantity: number; price: string }[];
}

export interface Product {
  id: number;
  name: string;
  description: string;
  sku: string;
  price: string;
  variants: number;
  inventory: number;
}

export type ProductVariant = {
  id: string;
  size: string;
  color: string;
  sku: string;
  basePrice: string;
  markdownPrice: string;
  stock: string;
};

export type ProductRow = {
  "Product Name": string;
  "Product Description": string;
  Category: string;
  SKU: string;
  "Base Price": string;
  "Mark down Price": string;
  "Total Inventory": string;
  "Image URLs": string;

  // CSV raw values
  "Variant Sizes"?: string;
  "Variant Colors"?: string;
  "Variant Prices"?: string;
  "Variant Markdowns"?: string;
  "Variant Stocks"?: string;
  "Variant SKUs"?: string;

  _variants?: ProductVariant[];

  _errors?: string[];
  _warnings?: string[];
};

export type Step = 1 | 2 | 3 | 4;

export type VariantRowItem = {
  id: string;
  size: string;
  color: string;
  sku: string;
  basePrice: string;
  markdownPrice: string;
  stock: string;
};
