export interface OrderItem {
  name: string;
  quantity: number;
  price: string;
}

export type OrderStatus =
  | "Pending"
  | "Ready for pickup"
  | "Completed"
  | "Cancel";

export interface Order {
  id: string;
  customer: string;
  customerPhone: string;
  status: OrderStatus;
  date: string;
  time: string;
  total: string;
  pickupInstruction: string;
  hasAction?: string;
  items: OrderItem[];
}
export type productStatus = "Active" | "Pending" | "Unapproved";
export type stockStatus = "High" | "Low" | "Unavailable" | "Out";

export interface Product {
  id: number;
  name: string;
  description: string;
  sku: string;
  price: string;
  variants: number;
  productStatus: productStatus;
  inventory: number;
  stockStatus: stockStatus;
}

export interface PayoutDetails {
  accountHolderName: string;
  accountNumber: string;
  routingNumber: string;
  schedule: string;
}

export interface PayoutHistoryItem {
  id: string;
  amount: string;
  status: "Pending" | "Processing" | "Completed";
  transactionId: string;
  date: string;
  method: string;
}
