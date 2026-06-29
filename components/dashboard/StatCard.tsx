import type { IconProps } from "@phosphor-icons/react";
import type { ComponentType } from "react";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  icon: ComponentType<IconProps>;
  color?: string;
}

export const StatCard = ({
  title,
  value,
  change,
  icon: Icon,
  color,
}: StatCardProps) => (
  <div className="bg-white p-6 rounded-lg border border-[#E5E5E5] flex flex-col justify-between h-40">
    <div className="flex justify-between items-center">
      <span className="text-xs font-semibold text-[#A1A1A1]">{title}</span>
      <div className={`p-2 rounded-lg ${color || "text-[#14AE5C]"}`}>
        <Icon size={24} weight="regular" />
      </div>
    </div>
    <div>
      <h2 className="text-3xl font-bold text-[#363636]">{value}</h2>
    </div>

    <div>
      {change && (
        <p className="text-[12px] font-medium text-[#14AE5C]">
          {change} <span className="font-normal">vs {`{Yesterday}`}</span>
        </p>
      )}
    </div>
  </div>
);
