"use client";

import { useDashboard } from "@/components/dashboard/DashboardContext";
import { VendorDashboard } from "@/components/dashboard/Dashboard";
import OrdersManagement from "@/components/dashboard/OrdersPage";
import ProductsManagement from "@/components/dashboard/ProductManagement";
import PayoutsManagement from "@/components/dashboard/PayoutsManagement";
import StoreSettings from "@/components/dashboard/settings/Settings";

export default function VendorSetupPage() {
  const { activeTab, setActiveTab } = useDashboard();

  // "Switchboard"
  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <VendorDashboard onNavigate={setActiveTab} />;

      case "orders":
        return <OrdersManagement />;

      case "products":
        return <ProductsManagement />;

      case "payouts":
        return <PayoutsManagement />;

      case "settings":
        return <StoreSettings />;

      default:
        return <VendorDashboard onNavigate={setActiveTab} />;
    }
  };

  return <>{renderContent()}</>;
}
