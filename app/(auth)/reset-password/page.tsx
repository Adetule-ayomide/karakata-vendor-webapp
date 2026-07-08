"use client";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CaretLeftIcon } from "@phosphor-icons/react";
import { Button } from "@/components/Button";
import { PasswordInput } from "@/components/PasswordInput";
import Image from "next/image";
import { InfoIcon, StarIcon } from "@phosphor-icons/react/dist/ssr";
import { resetPasswordAction } from "@/lib/actions/auth";

// Schema for validation
const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[a-z]/, "Password must include a lowercase letter")
      .regex(/[A-Z]/, "Password must include an uppercase letter")
      .regex(/[0-9]/, "Password must include a number")
      .regex(/[^a-zA-Z0-9]/, "Password must include a special character"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ResetPasswordData = z.infer<typeof resetPasswordSchema>;

function ResetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const resetToken = searchParams.get("token") ?? "";
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const password = useWatch({ control, name: "password" });
  const confirmPassword = useWatch({ control, name: "confirmPassword" });

  const passwordsMatch =
    password && confirmPassword && password === confirmPassword;

  const onSubmit = async (data: ResetPasswordData) => {
    setServerError(null);
    const result = await resetPasswordAction({
      email,
      reset_token: resetToken,
      password: data.password,
      password_confirmation: data.confirmPassword,
    });
    if (!result.ok) {
      if (result.errors?.password) {
        setError("password", { message: result.errors.password[0] });
      } else if (result.errors?.reset_token) {
        setServerError(result.errors.reset_token[0]);
      } else {
        setServerError(result.message);
      }
      return;
    }
    router.push("/sign-in?reset=1");
  };

  return (
    <div className="w-full min-h-screen bg-white flex flex-col p-8">
      {/* Top Navigation */}
      <nav className="flex items-center">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1 text-gray-600 hover:text-black transition-colors group"
        >
          <CaretLeftIcon
            size={24}
            weight="bold"
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="font-medium">Back</span>
        </button>
      </nav>

      {/* Centered Content */}
      <div className="flex-1 flex justify-center items-center">
        <div className="w-full max-w-md flex flex-col space-y-6 text-center">
          {/* Header */}
          <div className="space-y-2">
            <div className="relative mx-auto w-40 h-12 flex items-center justify-center mb-6">
              <Image
                src={"/icons/kk-logo.png"}
                alt="Logo"
                fill
                sizes="160px 48px"
                priority
                className="object-contain"
              />
            </div>
            <h1 className="text-2xl font-semibold text-black">
              Create a New Passsword
            </h1>
            <p className="text-[#A1A1A1] text-[16px] font-medium]">
              Enter a new password you would like to associate with your account
              below
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 text-left mt-4"
          >
            {serverError && (
              <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-md p-2.5">
                {serverError}
              </p>
            )}
            <div className="flex flex-col space-y-1.5">
              <label className="flex gap-x-2 items-center text-sm font-medium text-gray-700">
                <span>New Password</span>
                <StarIcon
                  weight="fill"
                  className="text-amber-500 inline-block mb-0.5"
                  size={10}
                />
              </label>
              <PasswordInput
                {...register("password")}
                placeholder="At least 8 characters"
                className={`p-3 rounded-md border ${
                  errors.password
                    ? "border-red-500"
                    : "border-[#D4D4D4] focus:ring focus:ring-kk-green"
                } focus:outline-none`}
              />
              <p className="text-xs text-gray-400">
                Must include an uppercase letter, a lowercase letter, a
                number, and a special character.
              </p>
              {errors.password && (
                <span className="text-xs text-red-500">
                  {errors.password.message}
                </span>
              )}
            </div>

            <div className="flex flex-col space-y-1.5">
              <label className="flex gap-x-2 items-center text-sm font-medium text-gray-700">
                <span>Confirm Password</span>
                <StarIcon
                  weight="fill"
                  className="text-amber-500 inline-block mb-0.5"
                  size={10}
                />
              </label>
              <PasswordInput
                {...register("confirmPassword")}
                className={`p-3 rounded-md border ${
                  errors.confirmPassword
                    ? "border-red-500"
                    : "border-[#D4D4D4] focus:ring focus:ring-kk-green"
                } focus:outline-none`}
              />
              {errors.confirmPassword && (
                <span className="text-xs text-red-500">
                  {errors.confirmPassword.message}
                </span>
              )}

              {password && (
                <div className="flex items-center gap-2 text-[12px] text-[#F41E22] mt-1">
                  <InfoIcon size={16} color={"#F41E22"} />
                  <span>
                    Please don&apos;t use a password you have used before
                  </span>
                </div>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isSubmitting}
              className="mt-5 w-full"
            >
              {passwordsMatch ? "Save changes and Sign-in" : "Submit"}
            </Button>
          </form>

          {/* Back to Login Footer */}
          <button
            onClick={() => router.push("/sign-in")}
            className="text-sm font-semibold text-black hover:text-kk-green transition-colors"
          >
            Back to Sign In
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPassword />
    </Suspense>
  );
}
