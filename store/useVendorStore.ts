import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  Order,
  Product,
  PayoutDetails,
  PayoutHistoryItem,
  OrderStatus,
} from "@/types/vendorStore";

interface VendorStoreState {
  // Orders State & Actions
  orders: Order[];
  updateOrderStatus: (orderId: string, action: OrderStatus) => void;

  // Products State & Actions
  products: Product[];
  addProduct: (product: Omit<Product, "id">) => void;
  deleteProduct: (productId: number) => void;

  // Payouts State & Actions
  payoutDetails: PayoutDetails;
  updatePayoutDetails: (details: Partial<PayoutDetails>) => void;
  payoutHistory: PayoutHistoryItem[];

  // Computed Dashboard Selectors
  getDashboardMetrics: () => {
    activeOrdersCount: number;
    totalSalesAmount: string;
    lowInventoryItems: Array<{ name: string; sku: string; count: string }>;
    stats: Array<{
      title: string;
      value: string;
      change?: string;
      iconType: string;
      color?: string;
    }>;
  };
}

export const useVendorStore = create<VendorStoreState>()(
  persist(
    (set, get) => ({
      // --- Initial Seed Data ---
      orders: [
        {
          id: "Ord-001",
          customer: "John Doe",
          customerPhone: "+1 (555) 123-4567",
          status: "Ready for pickup",
          date: "2026-04-17",
          time: "2:00 PM",
          total: "$124.99",
          pickupInstruction: "Leave package at the front desk.",
          hasAction: "Mark Completed",
          items: [
            { name: "Grilled Salmon Bowl", quantity: 1, price: "$49.99" },
          ],
        },
        {
          id: "Ord-002",
          customer: "Sarah Johnson",
          customerPhone: "+1 (555) 987-6543",
          status: "Pending",
          date: "2026-04-17",
          time: "2:00 PM",
          total: "$124.99",
          pickupInstruction: "Ring the bell.",
          hasAction: "Mark Ready",
          items: [
            { name: "Spicy Chicken Burger", quantity: 1, price: "$34.99" },
          ],
        },
        {
          id: "Ord-003",
          customer: "Adams Joy",
          customerPhone: "+1 (555) 227-6543",
          status: "Pending",
          date: "2026-04-17",
          time: "2:00 PM",
          total: "$124.99",
          pickupInstruction: "Ring the bell.",
          hasAction: "Mark Ready",
          items: [
            { name: "Spicy Chicken Burger", quantity: 1, price: "$34.99" },
          ],
        },
        {
          id: "Ord-004",
          customer: "Peter Peace",
          customerPhone: "+1 (555) 987-6345",
          status: "Pending",
          date: "2026-04-17",
          time: "2:00 PM",
          total: "$124.99",
          pickupInstruction: "Ring the bell.",
          hasAction: "Mark Ready",
          items: [
            { name: "Spicy Chicken Burger", quantity: 1, price: "$34.99" },
          ],
        },
      ],
      products: [
        {
          id: 1,
          name: "African Classic Suit",
          description: "Full body suit",
          sku: "SKU-001",
          price: "$124.99",
          variants: 3,
          productStatus: "Active",
          inventory: 3,
          stockStatus: "Low",
        },
        {
          id: 2,
          name: "Stripe Jumper",
          description: "Print stripe jumper",
          sku: "SKU-002",
          price: "$300.00",
          variants: 1,
          productStatus: "Active",
          inventory: 13,
          stockStatus: "High",
        },
        {
          id: 3,
          name: "Classic Suit",
          description: "Full body suit",
          sku: "SKU-003",
          price: "$150.00",
          variants: 2,
          productStatus: "Pending",
          inventory: 6,
          stockStatus: "Unavailable",
        },
        {
          id: 4,
          name: "Herries Shoe",
          description: "Comfy luxury shoe",
          sku: "SKU-004",
          price: "$250.00",
          variants: 2,
          productStatus: "Active",
          inventory: 0,
          stockStatus: "Out",
        },
      ],
      payoutDetails: {
        accountHolderName: "John Doe",
        accountNumber: "****4567",
        routingNumber: "****1234",
        schedule: "monthly",
      },
      payoutHistory: [
        {
          id: "Pay-001",
          amount: "$3,240.50",
          status: "Processing",
          transactionId: "TXN-ABC123XYZ",
          date: "2026-04-15",
          method: "Bank Account ****4567",
        },
        {
          id: "Pay-002",
          amount: "$2,156.75",
          status: "Completed",
          transactionId: "TXN-DEF456UVW",
          date: "2026-04-15",
          method: "Bank Account ****4567",
        },
        {
          id: "Pay-003",
          amount: "$3,156.75",
          status: "Completed",
          transactionId: "TXN-REF-456UVW",
          date: "2026-04-10",
          method: "Bank Account ****4567",
        },
        {
          id: "Pay-004",
          amount: "$1,156.75",
          status: "Pending",
          transactionId: "TXN-REV-456UVW",
          date: "2026-04-15",
          method: "Bank Account ****4567",
        },
      ],

      // --- Core Mutators ---
      updateOrderStatus: (orderId, action) =>
        set((state) => ({
          orders: state.orders.map((order) => {
            if (order.id !== orderId) return order;
            if (action === ("Mark Ready" as OrderStatus)) {
              return {
                ...order,
                status: "Ready for pickup",
                hasAction: "Mark Completed",
              };
            }
            return { ...order, status: "Completed", hasAction: undefined };
          }),
        })),

      addProduct: (newProd) =>
        set((state) => ({
          products: [...state.products, { ...newProd, id: Date.now() }],
        })),

      deleteProduct: (productId) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== productId),
        })),

      updatePayoutDetails: (details) =>
        set((state) => ({
          payoutDetails: { ...state.payoutDetails, ...details },
        })),

      // --- Computed Value Selector engine ---
      getDashboardMetrics: () => {
        const { orders, products, payoutHistory } = get();

        const activeOrdersCount = orders.filter(
          (o) => o.status !== "Completed",
        ).length;
        const totalInventoryCount = products.length;

        const lowInventoryItems = products
          .filter((p) => p.inventory <= 5)
          .map((p) => ({
            name: p.name,
            sku: p.sku,
            count: `${p.inventory} left`,
          }));

        return {
          activeOrdersCount,
          totalSalesAmount: "$12,540.78", // Replace with real summation helper if desired
          lowInventoryItems,
          stats: [
            {
              title: "Active Orders",
              value: String(activeOrdersCount),
              change: "+3%",
              iconType: "shoppingCart",
            },
            {
              title: "Total Sales",
              value: "$12,540.78",
              change: "+10%",
              iconType: "trendUp",
            },
            {
              title: "Revenue Payout",
              value: "$6,240",
              iconType: "currency",
              color: "text-kk-green",
            },
            {
              title: "Product Inventory",
              value: String(totalInventoryCount),
              iconType: "package",
              color: "text-kk-green",
            },
          ],
        };
      },
    }),
    { name: "vendor-operational-storage", skipHydration: true },
  ),
);
