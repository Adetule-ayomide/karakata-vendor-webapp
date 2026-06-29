import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { VendorFormData } from "@/types/vendor-onboarding";

type StepThreeProps = {
  register: UseFormRegister<VendorFormData>;
  errors: FieldErrors<VendorFormData>;
};

function StepThree({ register, errors }: StepThreeProps) {
  return (
    <div className="space-y-6 my-4">
      <div>
        <label className="text-sm font-medium text-kk-text capitalize">
          Full name
        </label>
        <input
          {...register("fullName")}
          placeholder="Enter your full name"
          className="w-full p-2.5 bg-gray-50 rounded-lg mt-1 outline-none border border-transparent focus:border-kk-green placeholder:text-sm"
        />
        {errors.fullName?.message && (
          <p className="text-xs text-red-500 mt-1">
            {errors.fullName.message as string}
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium text-kk-text capitalize">
          Email
        </label>
        <input
          {...register("email")}
          placeholder="Your email@example.com"
          className="w-full p-2.5 bg-gray-50 rounded-lg mt-1 outline-none border border-transparent focus:border-kk-green placeholder:text-sm"
        />
        {errors.email?.message && (
          <p className="text-xs text-red-500 mt-1">
            {errors.email.message as string}
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium text-kk-text capitalize">
          Phone Number
        </label>
        <input
          {...register("phone")}
          placeholder="+234 XXX XXX XXXX"
          className="w-full p-2.5 bg-gray-50 rounded-lg mt-1 outline-none border border-transparent focus:border-kk-green placeholder:text-sm"
        />
        {errors.phone?.message && (
          <p className="text-xs text-red-500 mt-1">
            {errors.phone.message as string}
          </p>
        )}
      </div>
    </div>
  );
}

export default StepThree;
