"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SignOutIcon } from "@phosphor-icons/react/dist/ssr";
import { logoutAction } from "@/lib/actions/auth";

interface LogoutButtonProps {
  className?: string;
}

export function LogoutButton({ className = "" }: LogoutButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    await logoutAction();
    router.push("/sign-in");
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className={`flex items-center gap-1.5 text-sm font-medium text-gray-400 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full hover:text-red-500 transition-colors disabled:opacity-50 ${className}`}
    >
      <SignOutIcon size={16} weight="bold" className="rotate-180" />
      {loading ? "Logging out…" : "Log Out"}
    </button>
  );
}
