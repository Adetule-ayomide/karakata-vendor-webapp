"use client";
import { useState } from "react";
import DashboardHeader from "../Header";
import OperatingHour from "../OperatingHour";
import DashboardProfile from "./DashboardProfile";
import DeliveryPreference from "./DeliveryPreference";

export default function StoreSettings() {
  const [activeTab, setActiveTab] = useState("Business Profile");
  const tabs = ["Business Profile", "Store Hours", "Delivery Preferences"];

  return (
    <div className="bg-[#F9FAFB] space-y-8 animate-in fade-in duration-500 pb-20">
      <DashboardHeader
        title="Store Settings"
        subtitle="Manage your store profile and preferences"
      />

      <div className="px-8 space-y-8">
        <div className="flex bg-white border border-kk-green rounded-sm w-fit">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-sm text-sm font-bold transition-all cursor-pointer ${
                activeTab === tab
                  ? "bg-[#B2E12F] text-white"
                  : "text-kk-green hover:text-gray-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Business Profile" && <DashboardProfile />}
        <div className="w-full max-w-7xl">
          {activeTab === "Store Hours" && <OperatingHour />}
        </div>
        {activeTab === "Delivery Preferences" && <DeliveryPreference />}
      </div>
    </div>
  );
}
