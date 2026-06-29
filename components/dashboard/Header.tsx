import { ArrowUpRightIcon, BellIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

function DashboardHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <header className="bg-white flex justify-between items-center p-8">
      <div>
        <h1 className="text-[32px] font-bold text-black tracking-tight">
          {title}
        </h1>
        <p className="text-[#525252] text-sm lg:text-[18px] mt-1">{subtitle}</p>
      </div>
      <div className="flex items-center gap-5">
        <button className="flex items-center gap-2 px-5 py-2.5 border border-kk-green rounded-md text-kk-green font-bold text-sm hover:bg-kk-green/5 transition-all">
          Export <ArrowUpRightIcon size={18} weight="bold" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm">
            <Image
              src="/icons/profile_img.png"
              alt="Avatar"
              width={40}
              height={40}
            />
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-gray-900 leading-none">
              Dave R.
            </p>
            <p className="text-[10px] text-gray-400 font-medium mt-1">
              Super Admin
            </p>
          </div>
        </div>
        <div>
          <BellIcon size={20} weight="bold" />
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
