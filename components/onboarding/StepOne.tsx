import { CustomSelect } from "../CustomSelect";
import { MultiSelect } from "../MultiSelect";
import { Controller } from "react-hook-form";
import type {
  Control,
  FieldErrors,
  UseFormRegister,
  UseFormWatch,
  UseFormSetValue,
} from "react-hook-form";
import type { VendorFormData } from "@/types/vendor-onboarding";

type Option = { label: string; value: string };

type StepOneProps = {
  register: UseFormRegister<VendorFormData>;
  errors: FieldErrors<VendorFormData>;
  watch: UseFormWatch<VendorFormData>;
  setValue: UseFormSetValue<VendorFormData>;
  control: Control<VendorFormData>;
  categories: Option[];
  categoriesUnavailable: boolean;
  countries: Option[];
  cities: Option[];
};

export function StepOne({
  register,
  errors,
  control,
  categories,
  categoriesUnavailable,
  countries,
  cities,
}: StepOneProps) {
  const registrationStatuses = [
    { label: "Registered", value: "registered" },
    { label: "Not Registered", value: "not-registered" },
  ];

  return (
    <div className="space-y-8 ">
      <div className="space-y-5">
        <div>
          <label className="text-sm font-medium text-kk-text capitalize">
            Legal Business Name
          </label>
          <input
            {...register("legalBusinessName")}
            placeholder="Enter your business name"
            autoCorrect="off"
            className="w-full p-2.5 bg-gray-50 rounded-lg mt-1 outline-none border border-transparent focus:border-kk-green placeholder:text-sm"
          />
          {errors.legalBusinessName?.message && (
            <p className="text-xs text-red-500 mt-1">
              {errors.legalBusinessName.message as string}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-kk-text capitalize">
            Operating Name (if different from legal business name)
          </label>
          <input
            {...register("operatingName")}
            placeholder="Enter your operating name or your legal business name if they are the same"
            autoCorrect="off"
            className="w-full p-2.5 bg-gray-50 rounded-lg mt-1 outline-none border border-transparent focus:border-kk-green placeholder:text-xs sm:placeholder:text-sm"
          />
          {errors.operatingName?.message && (
            <p className="text-xs text-red-500 mt-1">
              {errors.operatingName.message as string}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-kk-text capitalize">
            Business Category
          </label>
          <div className="relative">
            <Controller
              name="businessCategory"
              control={control}
              render={({ field, fieldState }) => (
                <CustomSelect
                  options={categories}
                  {...field}
                  placeholder={
                    categoriesUnavailable
                      ? "Categories unavailable — try again later"
                      : "Select a category"
                  }
                  error={fieldState.error?.message}
                />
              )}
            />
          </div>
          {categoriesUnavailable && (
            <p className="text-xs text-amber-600 mt-1">
              We couldn&apos;t load business categories. Please check back
              shortly — you won&apos;t be able to submit until this loads.
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-kk-text capitalize">
            Country of Operation
          </label>
          <div className="relative">
            <Controller
              name="country"
              control={control}
              render={({ field, fieldState }) => (
                <CustomSelect
                  options={countries}
                  {...field}
                  placeholder="Select a country"
                  error={fieldState.error?.message}
                />
              )}
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-kk-text capitalize">
            Cities of Operation
          </label>
          <div className="relative">
            <Controller
              name="cities"
              control={control}
              render={({ field, fieldState }) => (
                <MultiSelect
                  options={cities}
                  {...field}
                  placeholder="Select cities"
                  error={fieldState.error?.message}
                />
              )}
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-kk-text capitalize">
            Business Number (BN)
          </label>
          <input
            {...register("businessNumber")}
            placeholder="Enter your 9 digit business number plus RT"
            className="w-full p-2.5 bg-gray-50 rounded-lg mt-1 outline-none border border-transparent focus:border-kk-green placeholder:text-sm"
          />
          {errors.businessNumber?.message && (
            <p className="text-xs text-red-500 mt-1">
              {errors.businessNumber.message as string}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-kk-text capitalize">
            GST HST Registration status
          </label>
          <div className="relative">
            <Controller
              name="gstHstRegistrationStatus"
              control={control}
              render={({ field, fieldState }) => (
                <CustomSelect
                  options={registrationStatuses}
                  {...field}
                  placeholder="Select registration status"
                  error={fieldState.error?.message}
                />
              )}
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-kk-text capitalize">
            Incorporation or registration number if applicable (Type
            &quot;Nill&quot; if not applicable)
          </label>
          <input
            {...register("incorporationNumber")}
            placeholder="Enter your incorporation or registration number"
            className="w-full p-2.5 bg-gray-50 rounded-lg mt-1 outline-none border border-transparent focus:border-kk-green placeholder:text-sm"
          />
          {errors.incorporationNumber?.message && (
            <p className="text-xs text-red-500 mt-1">
              {errors.incorporationNumber.message as string}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
