import { OperatingHourProps } from "@/types/setup";
import { TimeRow } from "../setup/TimeRow";
import { useSetupStore } from "@/store/useSetupStore";

function OperatingHour() {
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  // Tie into your Zustand setup store
  const { profile, updateProfile } = useSetupStore();

  //  Fall back to a default configuration if store doesn't have it initialized yet
  const rows: OperatingHourProps[] =
    (profile?.operatingHours.length > 0 && profile?.operatingHours) ||
    days.map((day, i) => ({
      day,
      isOpen: i == 5,
      start: "09:00",
      end: "17:00",
    }));

  // Helper function to dispatch state changes back to the store
  const saveHours = (updatedRows: OperatingHourProps[]) => {
    updateProfile({
      operatingHours: updatedRows,
    });
  };

  const updateRow = (
    dayName: string,
    patch: Partial<{ isOpen: boolean; start: string; end: string }>,
  ) => {
    const updated = rows.map((r) =>
      r.day === dayName ? { ...r, ...patch } : r,
    );
    saveHours(updated);
  };

  const applyMondayToAll = () => {
    const monday = rows[0];
    if (!monday) return;

    const updated = rows.map((row) => ({
      ...row,
      isOpen: monday.isOpen,
      start: monday.start,
      end: monday.end,
    }));
    saveHours(updated);
  };

  return (
    <section>
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-[20px] font-bold text-black">Store Hours</h3>
        <button
          type="button"
          onClick={applyMondayToAll}
          className="text-sm font-medium text-kk-green hover:underline"
        >
          Apply Monday&apos;s hours to all days
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 p-6">
        <div className="space-y-2">
          <p className="text-[18px] font-medium text-black tracking-widest">
            Operating Schedule
          </p>

          <p className="text-[14px] text-[#404040]">
            Let customers know when your store is open and available for orders
            or pickups.
          </p>
          <div className="divide-y divide-gray-50 mt-4">
            {rows.map((r) => (
              <TimeRow
                key={r.day}
                day={r.day}
                isOpen={r.isOpen}
                startTime={r.start}
                endTime={r.end}
                onToggle={(open) => updateRow(r.day, { isOpen: open })}
                onChangeStart={(s) => updateRow(r.day, { start: s })}
                onChangeEnd={(e) => updateRow(r.day, { end: e })}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OperatingHour;
