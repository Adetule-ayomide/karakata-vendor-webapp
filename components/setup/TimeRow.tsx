export const TimeRow = ({
  day,
  isOpen = false,
  startTime = "",
  endTime = "",
  onToggle,
  onChangeStart,
  onChangeEnd,
}: {
  day: string;
  isOpen?: boolean;
  startTime?: string;
  endTime?: string;
  onToggle?: (open: boolean) => void;
  onChangeStart?: (value: string) => void;
  onChangeEnd?: (value: string) => void;
}) => (
  <div className="flex items-center gap-6 py-2">
    <div className="flex items-center gap-3 w-32">
      <input
        type="checkbox"
        checked={isOpen}
        onChange={(e) => onToggle && onToggle(e.target.checked)}
        className="w-5 h-5 accent-kk-green rounded border-gray-300"
      />
      <span className="text-sm font-medium text-black">{day}</span>
    </div>
    <div className="flex items-center gap-3 flex-1">
      <input
        type="time"
        value={startTime}
        onChange={(e) => onChangeStart && onChangeStart(e.target.value)}
        className="bg-gray-50 border-none rounded-lg px-4 py-3 text-sm w-32 focus:ring-1 focus:ring-kk-green outline-none"
      />
      <span className="text-xs text-gray-400 font-medium">to</span>
      <input
        type="time"
        value={endTime}
        onChange={(e) => onChangeEnd && onChangeEnd(e.target.value)}
        className="bg-gray-50 border-none rounded-lg px-4 py-3 text-sm w-32 focus:ring-1 focus:ring-kk-green outline-none"
      />
    </div>
  </div>
);
