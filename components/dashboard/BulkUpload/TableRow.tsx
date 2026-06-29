import {
  EyeIcon,
  PencilSimpleIcon,
  TrashIcon,
} from "@phosphor-icons/react/dist/ssr";

interface TableRowProps {
  row: string;
  img: string;
  noImg?: boolean;
  name: string;
  sku: string;
  status: "error" | "warning" | "valid";
  issue: string;
  onClickFix?: () => void;
}

export function TableRow({
  row,
  img,
  noImg,
  name,
  sku,
  status,
  issue,
  onClickFix,
}: TableRowProps) {
  return (
    <tr className="hover:bg-gray-50/50 transition-colors group">
      <td className="py-3 px-6 text-gray-500">{row}</td>
      <td className="py-3 px-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gray-100 border border-gray-200 overflow-hidden flex items-center justify-center shrink-0">
            {noImg ? (
              <EyeIcon size={18} className="text-gray-400" />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={img} alt="" className="w-full h-full object-cover" />
            )}
          </div>
          <div>
            <div className="font-bold text-[13px] leading-tight">{name}</div>
            <div className="text-[11px] text-gray-400 font-semibold">{sku}</div>
          </div>
        </div>
      </td>
      <td className="py-3 px-6">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold
          ${status === "error" ? "bg-[#FEF3F2] text-[#B42318]" : ""}
          ${status === "warning" ? "bg-[#FFFAEB] text-[#B54708]" : ""}
          ${status === "valid" ? "bg-[#ECFDF3] text-[#027A48]" : ""}
        `}
        >
          <div
            className={`w-1.5 h-1.5 rounded-full 
            ${status === "error" ? "bg-[#F04438]" : ""}
            ${status === "warning" ? "bg-[#F79009]" : ""}
            ${status === "valid" ? "bg-[#12B76A]" : ""}
          `}
          />
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </td>
      <td className="py-3 px-6 text-gray-500 max-w-50 truncate">{issue}</td>
      <td className="py-3 px-6">
        <div className="flex items-center gap-2 transition-colors">
          {onClickFix && (
            <button
              onClick={onClickFix}
              className="p-1.5 text-gray-500 hover:text-black hover:bg-gray-100 rounded-md transition-colors"
            >
              <PencilSimpleIcon size={16} weight="bold" />
            </button>
          )}
          <button className="p-1.5 text-gray-500 hover:text-[#F04438] hover:bg-[#FEF3F2] rounded-md transition-colors">
            <TrashIcon size={16} weight="bold" />
          </button>
        </div>
      </td>
    </tr>
  );
}
