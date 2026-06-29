"use client";
import dynamic from "next/dynamic";
import { useSetupStore } from "@/store/useSetupStore";
import BusinessProfile from "@/components/setup/BusinessProfile";
import Verification from "@/components/setup/Verification";
import PickupSettings from "@/components/setup/Pickup";
import ProductUpload from "@/components/setup/ProductUpload";

const SetupHome = dynamic(() => import("@/components/setup/SetupHome"), {
  ssr: false,
});

export default function VendorSetupPage() {
  const { activeTab, setActiveTab } = useSetupStore();

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <SetupHome onNavigate={(id: string) => setActiveTab(id)} />;

      case "profile":
        return <BusinessProfile />;

      case "verification":
        return <Verification />;

      case "pickup":
        return <PickupSettings />;

      case "products":
        return <ProductUpload />;

      default:
        return <SetupHome onNavigate={(id: string) => setActiveTab(id)} />;
    }
  };

  return <>{renderContent()}</>;
}
