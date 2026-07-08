import { PlusIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { Controller, useFieldArray } from "react-hook-form";
import type {
  Control,
  FieldErrors,
  UseFormRegister,
  UseFormWatch,
} from "react-hook-form";
import type { VendorFormData } from "@/types/vendor-onboarding";
import { CustomSelect } from "../CustomSelect";

type Option = { label: string; value: string };

type StepTwoProps = {
  register: UseFormRegister<VendorFormData>;
  control: Control<VendorFormData>;
  watch: UseFormWatch<VendorFormData>;
  errors: FieldErrors<VendorFormData>;
  cities: Option[];
};

export function StepTwo({
  register,
  control,
  watch,
  errors,
  cities,
}: StepTwoProps) {
  const { fields, append, remove } = useFieldArray<VendorFormData, "locations">(
    {
      control,
      name: "locations",
    },
  );

  const locationValues = watch("locations");

  // Show the "Add" button only if at least one input has text
  const canAddMore = locationValues?.some(
    (loc: { address: string }) => loc.address && loc.address.trim().length > 0,
  );

  const storeCategories = [
    { value: "1", label: "1 Store" },
    { value: "2-5", label: "2-5 Stores" },
    { value: "5+", label: "5+ Stores" },
  ];

  return (
    <div className="space-y-6 my-4">
      <div>
        <label className="text-sm font-medium text-kk-text capitalize">
          Number of Physical Stores
        </label>
        <div className="relative">
          <Controller
            name="physicalStores"
            control={control}
            render={({ field, fieldState }) => (
              <CustomSelect
                options={storeCategories}
                {...field}
                placeholder="Select number of stores"
                error={fieldState.error?.message}
              />
            )}
          />
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-sm font-medium text-kk-text capitalize">
          Store Locations
        </label>

        {fields.map((field: { id: string }, index: number) => {
          return (
            <div key={field.id} className="flex flex-col space-y-1">
              <div className="flex gap-2 items-center">
                <div className="w-[35%]">
                  <Controller
                    name={`locations.${index}.city`}
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        options={cities}
                        {...field}
                        placeholder="City"
                      />
                    )}
                  />
                </div>
                <input
                  {...register(`locations.${index}.address`)}
                  className={`${fields.length > 1 ? "flex-1" : "flex-1"} p-2.5 bg-gray-50 rounded-lg outline-none border placeholder:text-sm transition-all focus:ring-2 focus:ring-kk-green/20 ${
                    errors.locations?.[index]?.address
                      ? "border-red-500"
                      : "border-transparent"
                  }`}
                  placeholder="Enter store address"
                  autoCorrect="off"
                />

                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className=" p-2.5 border border-gray-200 rounded-lg text-gray-400 hover:text-red-500 hover:border-red-200 transition-colors"
                  >
                    <XIcon size={20} />
                  </button>
                )}
              </div>
              {(() => {
                const locationError = errors.locations?.[index] as
                  | { address?: { message?: string }; city?: { message?: string } }
                  | undefined;
                const message =
                  locationError?.address?.message || locationError?.city?.message;
                return message ? (
                  <span className="text-xs text-red-500 ml-1">{message}</span>
                ) : null;
              })()}
            </div>
          );
        })}

        {canAddMore && (
          <button
            type="button"
            onClick={() => append({ address: "", city: "" })}
            className="w-full p-3 border border-dashed border-gray-300 rounded-lg flex items-center justify-center gap-2 text-kk-text font-medium hover:bg-gray-50 transition-all animate-in fade-in slide-in-from-top-2"
          >
            <PlusIcon size={20} /> Add another location
          </button>
        )}
      </div>
    </div>
  );
}
