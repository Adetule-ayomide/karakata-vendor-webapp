import type { ElementType } from "react";

type NavItemProps = {
  id: string;
  icon: ElementType;
  label: string;
  activeTab: string;
  setActiveTab: (id: string) => void;
  completed: boolean;
};

export const NavItem = ({
  id,
  icon: Icon,
  label,
  activeTab,
  setActiveTab,
  completed,
}: NavItemProps) => (
  <button
    onClick={() => setActiveTab(id)}
    className={`w-full flex items-center justify-between px-6 py-4 transition-all ${
      activeTab === id
        ? "bg-[#F5F5F5] border-l-4 border-kk-green"
        : "text-gray-600 hover:bg-gray-50"
    }`}
  >
    <div className="flex items-center gap-3">
      <Icon
        size={20}
        weight={activeTab === id ? "fill" : "regular"}
        className={activeTab === id ? "text-black" : ""}
      />
      <span
        className={`text-sm font-medium ${activeTab === id ? "text-black" : ""}`}
      >
        {label}
      </span>
    </div>
    <div
      className={`w-1.5 h-1.5 rounded-full ${completed ? "bg-kk-green" : "bg-gray-200"}`}
    />
  </button>
);
