export function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
      <div className="flex items-start justify-between mb-3">
        <span className="text-[13px] font-semibold text-gray-500">{title}</span>
        {icon}
      </div>
      <div className="text-[28px] font-bold text-black leading-none">
        {value}
      </div>
    </div>
  );
}
