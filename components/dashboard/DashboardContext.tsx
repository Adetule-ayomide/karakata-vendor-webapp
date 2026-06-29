"use client";
import { createContext, useContext, useState, ReactNode } from "react";

const DashboardContext = createContext({
  activeTab: "dashboard",
  setActiveTab: (_: string) => {},
});

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <DashboardContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </DashboardContext.Provider>
  );
}

// Custom hook to use the dashboard state anywhere
export const useDashboard = () => useContext(DashboardContext);
