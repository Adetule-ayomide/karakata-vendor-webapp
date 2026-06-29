"use client";
import { useVendorStore } from "@/store/useVendorStore";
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
import { StatusPill } from "./StatusPill";
import { useState } from "react";
import { AddProductModal } from "./AddProductModal";
import { ComponentType } from "react";
import { IconProps } from "@phosphor-icons/react";

// Map key tags cleanly to avoid passing functions cross-boundary
const iconMap: Record<string, ComponentType<IconProps>> = {
  shoppingCart: ShoppingCartIcon,
  trendUp: TrendUpIcon,
  currency: CurrencyCircleDollarIcon,
  package: PackageIcon,
};

export function VendorDashboard({
  onNavigate,
}: {
  onNavigate: (id: string) => void;
}) {
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const { orders, getDashboardMetrics } = useVendorStore();
  const metrics = getDashboardMetrics();

  return (
    <div className="bg-[#F9FAFB] space-y-8 animate-in fade-in duration-700">
      <DashboardHeader
        title="Dashboard Overview"
        subtitle="Welcome back! Here's what's happening."
      />

      <div className="pt-2 pb-12 px-8 space-y-8">
        {/* Dynamic Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.stats.map((stat, index) => (
            <StatCard
              key={index}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              icon={iconMap[stat.iconType]}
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
              {orders.slice(0, 4).map((order, i) => (
                <div
                  key={order.id}
                  className={`px-8 py-5 flex items-center justify-between ${i % 2 === 0 ? "bg-[#F9FAFB]" : "bg-white"}`}
                >
                  <div>
                    <p className="text-sm font-medium text-[#1B2128]">
                      {order.id}
                    </p>
                    <p className="text-xs text-[#1B2128]">{order.customer}</p>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1.5">
                    <p className="text-sm font-medium text-[#1B2128]">
                      {order.total}
                    </p>
                    <StatusPill status={order.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dynamic Low Inventory Alerts */}
          <div className="bg-white rounded-md border border-[#E5E5E5] p-6 flex flex-col">
            <h3 className="text-lg font-bold text-kk-text mb-6">
              Low Inventory Alerts
            </h3>
            <div className="space-y-4 flex-1">
              {metrics.lowInventoryItems.map((item, i) => (
                <div
                  key={i}
                  className="p-4 bg-[#FF383C0D] rounded-sm flex justify-between items-center"
                >
                  <div>
                    <p className="text-[15px] font-medium text-black">
                      {item.name}
                    </p>
                    <p className="text-[12px] text-[#1B2128] uppercase">
                      {item.sku}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#FF383C]">
                    {item.count}
                  </span>
                </div>
              ))}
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
