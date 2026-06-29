"use client";

import {
  CurrencyCircleDollarIcon,
  ListBulletsIcon,
  PackageIcon,
  ShoppingCartIcon,
  SignOutIcon,
  SquaresFourIcon,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { NavItem } from "../SidebarNav";
import { useDashboard } from "./DashboardContext";
import { logoutAction } from "@/lib/actions/auth";

export const DashboardSideBar = () => {
  const { activeTab, setActiveTab } = useDashboard();
  const router = useRouter();

  const handleLogout = async () => {
    await logoutAction();
    router.push("/sign-in");
  };

  const menuItem = [
    { id: "dashboard", icon: SquaresFourIcon, label: "Dashboard" },
    { id: "orders", icon: ShoppingCartIcon, label: "Orders" },
    { id: "products", icon: PackageIcon, label: "Products" },
    { id: "payouts", icon: CurrencyCircleDollarIcon, label: "Payouts" },
    { id: "settings", icon: ListBulletsIcon, label: "Store Settings" },
  ];

  return (
    <div className="flex flex-col h-full py-8">
      <div className="relative w-40 h-12 mb-10">
        <Image
          src="/icons/kk-logo.png"
          alt="Logo"
          sizes="160px 48px"
          fill
          priority
          className="object-contain"
        />
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {/* Use your NavItem component from before */}
        {menuItem.map((item) => (
          <NavItem
            key={item.id}
            id={item.id}
            icon={item.icon}
            label={item.label}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            completed
          />
        ))}
      </nav>

      <div className="px-4 mt-auto border-t border-gray-100 pt-8">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-6 py-4 text-[#B3261E] font-bold hover:bg-red-50 rounded-xl transition-all"
        >
          <SignOutIcon size={24} weight="bold" className="rotate-180" />
          Log Out
        </button>
      </div>
    </div>
  );
};
