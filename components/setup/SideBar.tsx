"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { NavItem } from "../SidebarNav";
import {
  ClockIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SignOutIcon,
  SquaresFourIcon,
  StorefrontIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useSetupStore } from "@/store/useSetupStore";
import { logoutAction } from "@/lib/actions/auth";

function SideBar() {
  const { activeTab, setActiveTab } = useSetupStore();
  const router = useRouter();

  const handleLogout = async () => {
    await logoutAction();
    router.push("/sign-in");
  };

  const menuItems = [
    { id: "home", label: "Setup home", icon: SquaresFourIcon },
    { id: "profile", label: "Business Profile", icon: StorefrontIcon },
    { id: "verification", label: "Verification", icon: ShieldCheckIcon },
    { id: "pickup", label: "Pickup", icon: ClockIcon },
    { id: "products", label: "Products Upload", icon: ShoppingBagIcon },
  ];

  return (
    <>
      <div className="p-8">
        <div className="relative w-32 h-12 flex items-center gap-y-2 mb-4">
          <Image
            src="/icons/kk-logo.png"
            alt="Logo"
            fill
            priority
            sizes="160px 48px"
            className="object-contain"
          />
        </div>
        <p className="text-[15px] font-medium text-[#A1A1A1] tracking-widest">
          Vendor Setup
        </p>
      </div>

      <nav className="flex-1">
        {menuItems.map((item) => (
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

      <div className="p-8 border-t border-gray-50">
        <p className="text-xs text-gray-400">
          Need help?{" "}
          <a href="#" className="text-kk-green font-medium">
            contact support
          </a>
        </p>
      </div>

      <div className="px-4 pb-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-6 py-4 text-[#B3261E] font-bold hover:bg-red-50 rounded-xl transition-all"
        >
          <SignOutIcon size={24} weight="bold" className="rotate-180" />
          Log Out
        </button>
      </div>
    </>
  );
}

export default SideBar;
