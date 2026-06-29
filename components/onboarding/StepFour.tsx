import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { VendorFormData } from "@/types/vendor-onboarding";

type StepFourProps = {
  register: UseFormRegister<VendorFormData>;
  errors: FieldErrors<VendorFormData>;
};

function StepFour({ register, errors }: StepFourProps) {
  return (
    <div className="space-y-8">
      <div>
        <label className="text-sm font-medium text-kk-text">
          Why do you want to join Kara-Kata
        </label>

        <textarea
          {...register("reason")}
          rows={6}
          autoComplete="on"
          placeholder="Tell us what motivate you to join our platform..."
          className="w-full p-3 bg-gray-50 rounded-lg mt-1 outline-none border border-[#E5E5E5] focus:border-kk-green placeholder-[#A4A5A9] placeholder:text-sm"
        />
        <p className="text-sm text-[#A1A1A1] mt-1">A few words is enough</p>

        {errors.reason?.message && (
          <p className="text-xs text-red-500 mt-1">
            {errors.reason.message as string}
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium text-kk-text capitalize">
          Website/Social links (optional)
        </label>
        <input
          {...register("website")}
          placeholder="https://example.com or @username"
          className="w-full p-2.5 bg-gray-50 rounded-lg mt-1 outline-none border border-transparent focus:border-kk-green placeholder:text-sm"
          autoCorrect="off"
        />

        {errors.website?.message && (
          <p className="text-xs text-red-500 mt-1">
            {errors.website.message as string}
          </p>
        )}
      </div>
    </div>
  );
}

export default StepFour;
