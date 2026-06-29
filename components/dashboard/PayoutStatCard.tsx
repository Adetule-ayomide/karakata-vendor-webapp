import type { IconProps } from "@phosphor-icons/react";
import type { ComponentType } from "react";

interface PayoutStatCardProps {
  title: string;
  value: string;
  subtext: string;
  icon: ComponentType<IconProps>;
  iconColor: string;
}

export const PayoutStatCard = ({
  title,
  value,
  subtext,
  icon: Icon,
  iconColor,
}: PayoutStatCardProps) => (
  <div className="bg-white p-8 rounded-md border border-[#E5E5E5] flex flex-col justify-between h-40">
    <div className="flex justify-between items-center">
      <span className="text-xs font-semibold text-[#A1A1A1] tracking-tight">
        {title}
      </span>
      <div className={`${iconColor}`}>
        <Icon size={24} weight="regular" />
      </div>
    </div>
    <div className="space-y-2">
      <h2 className="text-[28px] font-bold text-[#363636] tracking-tight">
        {value}
      </h2>
      <p className="text-[11px] font-bold text-[#14AE5C]">{subtext}</p>
    </div>
  </div>
);
