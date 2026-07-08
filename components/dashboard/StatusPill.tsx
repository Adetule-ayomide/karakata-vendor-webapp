"use client";

interface StatusStyle {
  bg: string;
  text: string;
  dot: string;
}

// Keyed lowercase so both the mock data's "Pending"/"Completed" and the
// real API's lowercase statuses ("pending", "accepted", ...) match. Only
// "pending"/"paid" have been confirmed live so far — the rest are
// reasonable guesses for an order lifecycle and fall back to a neutral
// style if wrong/unseen, so nothing ever renders broken.
const STATUS_STYLES: Record<string, StatusStyle> = {
  pending: { bg: "bg-[#FFF2DD]", text: "text-[#D98634]", dot: "bg-[#D98634]" },
  processing: {
    bg: "bg-[#FFF2DD]",
    text: "text-[#D98634]",
    dot: "bg-[#D98634]",
  },
  accepted: { bg: "bg-[#E4E4E4]", text: "text-[#3F3748]", dot: "bg-[#3F3748]" },
  ready: { bg: "bg-[#E4E4E4]", text: "text-[#3F3748]", dot: "bg-[#3F3748]" },
  "ready for pickup": {
    bg: "bg-[#E4E4E4]",
    text: "text-[#3F3748]",
    dot: "bg-[#3F3748]",
  },
  completed: { bg: "bg-[#E9FFEF]", text: "text-[#409261]", dot: "bg-[#409261]" },
  paid: { bg: "bg-[#E9FFEF]", text: "text-[#409261]", dot: "bg-[#409261]" },
  rejected: { bg: "bg-[#FFE9E9]", text: "text-[#D93434]", dot: "bg-[#D93434]" },
  cancelled: {
    bg: "bg-[#FFE9E9]",
    text: "text-[#D93434]",
    dot: "bg-[#D93434]",
  },
  cancel: { bg: "bg-[#FFE9E9]", text: "text-[#D93434]", dot: "bg-[#D93434]" },
};

const DEFAULT_STYLE: StatusStyle = {
  bg: "bg-[#F0F0F0]",
  text: "text-[#525252]",
  dot: "bg-[#A1A1A1]",
};

export const StatusPill = ({ status }: { status: string }) => {
  const style = STATUS_STYLES[status.toLowerCase()] ?? DEFAULT_STYLE;
  const label = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span
      className={`px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1.5 ${style.bg} ${style.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {label}
    </span>
  );
};
