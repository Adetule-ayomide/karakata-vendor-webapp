"use client";

interface StatusStyles {
  [key: string]: string;
}

export const StatusPill = ({ status }: { status: string }) => {
  const styles: StatusStyles = {
    "Ready for pickup": "bg-[#E4E4E4] text-[#3F3748]",
    Pending: "bg-[#FFF2DD] text-[#D98634]",
    Completed: "bg-[#E9FFEF] text-[#409261]",
    Processing: "bg-[#FFF2DD] text-[#D98634]",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1.5 ${styles[status]}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          status === "Pending"
            ? "bg-[#D98634]"
            : status === "Completed"
              ? "bg-[#409261]"
              : status === "Processing"
                ? "bg-[#D98634]"
                : "bg-[#3F3748]"
        }`}
      />
      {status}
    </span>
  );
};
