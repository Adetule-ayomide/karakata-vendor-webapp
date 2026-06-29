import { ArrowRightIcon, CircleIcon } from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";
import { Button } from "./Button";
import type { ComponentType } from "react";

type SetupCardProps = {
  icon: ComponentType<IconProps>;
  title: string;
  description: string;
  status: string;
  buttonText: string;
  onAction: () => void;
};

export const SetupCard = ({
  icon: Icon,
  title,
  description,
  status,
  buttonText,
  onAction,
}: SetupCardProps) => (
  <div className="bg-white rounded-xl border border-gray-100 p-4 md:p-8">
    <div className="flex justify-between items-start mb-6 border-b-[0.5px] border-b-[#E5E5E5] pb-4">
      <div className="flex gap-4 ">
        <div className="w-10 h-10 bg-[#FAFFE6] border border-[#E4FC9A] rounded-lg flex items-center justify-center text-kk-green">
          <Icon size={24} weight="regular" color="#9BD511" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm md:text-lg font-medium text-black">{title}</h3>
          <p className="text-[12px] md:text-[14px] text-[#404040]">
            {description}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 px-2 md:px-4 py-2 rounded-lg bg-[#F5F5F5] text-[12px] lg:text-[14px] font-medium text-[#525252] border border-[#D4D4D4]">
        <CircleIcon size={18} />
        {status}
      </div>
    </div>
    <Button
      onClick={onAction}
      size="md"
      className="w-32 text-[#171717] font-bold text-sm flex items-center gap-2 transition-all"
    >
      {buttonText} <ArrowRightIcon size={18} weight="bold" />
    </Button>
  </div>
);
