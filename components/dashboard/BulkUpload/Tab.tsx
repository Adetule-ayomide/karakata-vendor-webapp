export function Tab({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`pb-3 text-[13px] font-bold border-b-2 transition-colors ${
        active
          ? "border-[#A4D62E] text-black"
          : "border-transparent text-gray-400 hover:text-gray-600"
      }`}
    >
      {label}
    </button>
  );
}

