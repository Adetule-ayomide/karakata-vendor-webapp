"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CaretLeftIcon } from "@phosphor-icons/react";
import { Button } from "@/components/Button";
import Image from "next/image";
import { StarIcon } from "@phosphor-icons/react/dist/ssr";
import { forgotPasswordAction } from "@/lib/actions/auth";

// Schema for validation
const forgotPasswordSchema = z.object({
  email: z.email("Please enter a valid email address"),
});

type ForgotPasswordData = z.infer<typeof forgotPasswordSchema>;

function ForgotPassword() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordData) => {
    setServerError(null);
    const result = await forgotPasswordAction({ email: data.email });
    if (!result.ok) {
      if (result.errors?.email) {
        setError("email", { message: result.errors.email[0] });
      } else {
        setServerError(result.message);
      }
      return;
    }
    router.push(`/verify?email=${encodeURIComponent(data.email)}`);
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
              Forgot Password
            </h1>
            <p className="text-[#A1A1A1] text-[16px] font-medium]">
              Enter your email address below, and we&apos;ll send you a 6-digit
              password reset code
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 text-left"
          >
            {serverError && (
              <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-md p-2.5">
                {serverError}
              </p>
            )}
            <div className="flex flex-col space-y-1.5">
              <label className="flex gap-x-2 items-center text-sm font-medium text-gray-700">
                <span>Email Address</span>
                <StarIcon
                  weight="fill"
                  className="text-amber-500 inline-block mb-0.5"
                  size={10}
                />
              </label>
              <input
                {...register("email")}
                type="email"
                className={`p-3 rounded-md border ${
                  errors.email
                    ? "border-red-500"
                    : "border-[#D4D4D4] focus:ring ring-kk-green"
                } focus:outline-none`}
              />
              {errors.email && (
                <span className="text-xs text-red-500">
                  {errors.email.message}
                </span>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isSubmitting}
              className="mt-5 w-full"
            >
              Submit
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

export default ForgotPassword;
