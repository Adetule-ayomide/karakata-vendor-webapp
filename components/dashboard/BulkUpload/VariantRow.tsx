import { VariantRowItem } from "@/types/order";
import { TrashIcon } from "@phosphor-icons/react/dist/ssr";

type VariantErrors = {
  size?: boolean;
  color?: boolean;
  sku?: boolean;
  basePrice?: boolean;
  markdownPrice?: boolean;
  stock?: boolean;
};

export function VariantRow({
  row,
  onChange,
  onRemove,
  hasErrors,
}: {
  row: VariantRowItem;
  onChange: (field: keyof VariantRowItem, value: string) => void;
  onRemove: () => void;
  hasErrors?: VariantErrors; // optional object, not a function
}) {
  const err = (field: keyof VariantErrors) =>
    hasErrors?.[field]
      ? "border-[#FDA29B] bg-[#FEF3F2]"
      : "border-gray-200 bg-[#FAFAFA]";

  console.log("VariantRow render", { row, hasErrors });
  return (
    <tr className="hover:bg-gray-50/40 transition-colors">
      <td className="py-2.5 px-4">
        <input
          type="text"
          value={row.size}
          onChange={(e) => onChange("size", e.target.value)}
          className={`w-full rounded-lg border px-2 py-1 text-[12px] text-gray-700 outline-none focus:bg-white focus:border-gray-300 ${err("size")}`}
        />
      </td>
      <td className="py-2.5 px-4">
        <input
          type="text"
          value={row.color}
          onChange={(e) => onChange("color", e.target.value)}
          className={`w-full rounded-lg border px-2 py-1 text-[12px] text-gray-700 outline-none focus:bg-white focus:border-gray-300 ${err("color")}`}
        />
      </td>
      <td className="py-2.5 px-4">
        <input
          type="text"
          value={row.sku}
          onChange={(e) => onChange("sku", e.target.value)}
          className={`w-full rounded-lg border px-2 py-1 text-[12px] text-gray-700 outline-none focus:bg-white focus:border-gray-300 ${err("sku")}`}
        />
      </td>
      <td className="py-2.5 px-4">
        <input
          type="text"
          value={row.basePrice}
          onChange={(e) => onChange("basePrice", e.target.value)}
          className={`w-23 rounded-lg border px-2 py-1 text-center text-[12px] text-gray-700 outline-none focus:bg-white focus:border-gray-300 ${err("basePrice")}`}
        />
      </td>
      <td className="py-2.5 px-4">
        <input
          type="text"
          value={row.markdownPrice}
          onChange={(e) => onChange("markdownPrice", e.target.value)}
          className={`w-23 rounded-lg border px-2 py-1 text-center text-[12px] text-gray-700 outline-none focus:bg-white focus:border-gray-300 ${err("markdownPrice")}`}
        />
      </td>
      <td className="py-2.5 px-4">
        <input
          type="text"
          value={row.stock}
          onChange={(e) => onChange("stock", e.target.value)}
          className={`w-18 rounded-lg border px-2 py-1 text-center text-[12px] text-gray-700 outline-none focus:bg-white focus:border-gray-300 ${err("stock")}`}
        />
      </td>
      <td className="py-2.5 px-4">
        <button
          type="button"
          onClick={onRemove}
          className="text-red-500 font-bold hover:text-red-700"
        >
          <TrashIcon size={20} />
        </button>
      </td>
    </tr>
  );
}
