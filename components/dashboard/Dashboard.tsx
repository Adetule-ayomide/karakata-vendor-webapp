"use client";
import { useEffect, useState } from "react";
import { StatCard } from "@/components/dashboard/StatCard";
import {
  ShoppingCartIcon,
  TrendUpIcon,
  CurrencyCircleDollarIcon,
  PackageIcon,
  ShoppingCartSimpleIcon,
  PlusIcon,
} from "@phosphor-icons/react/dist/ssr";
import DashboardHeader from "./Header";
import { Button } from "../Button";
import { AddProductModal } from "./AddProductModal";
import { getVendorDashboardAction } from "@/lib/actions/vendor";
import type { VendorDashboardMetrics } from "@/types/api";

const formatCurrency = (n: number) => `$${n.toLocaleString("en-US")}`;

export function VendorDashboard({
  onNavigate,
}: {
  onNavigate: (id: string) => void;
}) {
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [metrics, setMetrics] = useState<VendorDashboardMetrics | null>(null);
  // Both come back empty in the only response seen so far, so their
  // per-item shape is unconfirmed — kept generic until a populated example
  // is available to wire up real rows (see the note near their rendering).
  const [recentOrders, setRecentOrders] = useState<unknown[]>([]);
  const [lowInventoryProducts, setLowInventoryProducts] = useState<unknown[]>(
    [],
  );
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    getVendorDashboardAction().then((result) => {
      if (!result.ok) {
        setLoadError(result.message);
        return;
      }
      setMetrics(result.data.metrics);
      setRecentOrders(result.data.recent_orders);
      setLowInventoryProducts(result.data.low_inventory_products);
    });
  }, []);

  // Cards always render, even before the fetch resolves or if it fails —
  // just fall back to 0 rather than disappearing entirely.
  const m: VendorDashboardMetrics = metrics ?? {
    active_orders: 0,
    total_sales: 0,
    total_revenue_payout: 0,
    total_inventory: 0,
  };
  const stats = [
    {
      title: "Active Orders",
      value: String(m.active_orders),
      icon: ShoppingCartIcon,
    },
    {
      title: "Total Sales",
      value: formatCurrency(m.total_sales),
      icon: TrendUpIcon,
    },
    {
      title: "Revenue Payout",
      value: formatCurrency(m.total_revenue_payout),
      icon: CurrencyCircleDollarIcon,
      color: "text-kk-green",
    },
    {
      title: "Product Inventory",
      value: String(m.total_inventory),
      icon: PackageIcon,
      color: "text-kk-green",
    },
  ];

  return (
    <div className="bg-[#F9FAFB] space-y-8 animate-in fade-in duration-700">
      <DashboardHeader
        title="Dashboard Overview"
        subtitle="Welcome back! Here's what's happening."
      />

      <div className="pt-2 pb-12 px-8 space-y-8">
        {loadError && (
          <p className="text-xs text-amber-600">
            Couldn&apos;t load dashboard data: {loadError}
          </p>
        )}

        {/* Dynamic Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              color={stat.color}
            />
          ))}
        </div>

        {/* Quick Actions */}
        <section className="bg-white rounded-md p-6 space-y-4">
          <h3 className="text-[24px] font-semibold text-black">
            Quick actions
          </h3>
          <div className="flex gap-4">
            <button
              onClick={() => onNavigate("orders")}
              className="bg-black text-white px-6 py-3.5 rounded-md font-semibold text-sm flex items-center gap-2"
            >
              <ShoppingCartSimpleIcon size={20} weight="bold" /> View Orders
            </button>
            <button
              onClick={() => setIsProductModalOpen(true)}
              className="bg-[#F5F5F5] text-[#404040] px-6 py-3.5 rounded-md font-semibold text-sm flex items-center gap-2"
            >
              <PlusIcon size={20} weight="bold" /> Add Products
            </button>
            <button
              onClick={() => onNavigate("payouts")}
              className="bg-[#F5F5F5] text-[#404040] px-6 py-3.5 rounded-md font-semibold text-sm flex items-center gap-2"
            >
              <CurrencyCircleDollarIcon size={20} weight="bold" /> Manage Payout
            </button>
          </div>
        </section>

        {/* Bottom Grid: Recent Orders & Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-md border border-[#E5E5E5] overflow-hidden">
            <div className="p-6 flex justify-between items-center">
              <h3 className="text-lg font-bold text-kk-text">Recent Orders</h3>
              <Button
                variant="ghost"
                onClick={() => onNavigate("orders")}
                className="text-kk-green text-sm font-bold hover:underline"
              >
                View All
              </Button>
            </div>
            <div>
              {/* recent_orders' per-item shape hasn't been confirmed yet
                  (only ever seen empty) — showing a plain empty state for
                  now rather than guessing field names. */}
              {recentOrders.length === 0 ? (
                <p className="px-8 py-10 text-sm text-gray-400 text-center">
                  No recent orders yet.
                </p>
              ) : (
                <p className="px-8 py-10 text-sm text-gray-400 text-center">
                  {recentOrders.length} recent order
                  {recentOrders.length === 1 ? "" : "s"} — row display pending
                  a confirmed field shape from the backend.
                </p>
              )}
            </div>
          </div>

          {/* Dynamic Low Inventory Alerts */}
          <div className="bg-white rounded-md border border-[#E5E5E5] p-6 flex flex-col">
            <h3 className="text-lg font-bold text-kk-text mb-6">
              Low Inventory Alerts
            </h3>
            <div className="space-y-4 flex-1">
              {/* Same as recent_orders: shape unconfirmed, only seen empty. */}
              {lowInventoryProducts.length === 0 ? (
                <p className="text-sm text-gray-400">
                  No low inventory alerts.
                </p>
              ) : (
                <p className="text-sm text-gray-400">
                  {lowInventoryProducts.length} item
                  {lowInventoryProducts.length === 1 ? "" : "s"} low on stock —
                  row display pending a confirmed field shape.
                </p>
              )}
            </div>
            <button
              onClick={() => onNavigate("products")}
              className="mt-8 w-full py-4 border border-kk-green rounded-xl text-kk-green font-bold text-sm flex items-center justify-center gap-2"
            >
              <PlusIcon size={18} weight="bold" /> Manage Inventory
            </button>
          </div>
        </div>
      </div>

      <AddProductModal
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
      />
    </div>
  );
}
