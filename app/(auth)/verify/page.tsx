"use client";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CaretLeftIcon } from "@phosphor-icons/react";
import { Button } from "@/components/Button";
import Image from "next/image";
import Link from "next/link";
import { forgotPasswordAction, verifyOtpAction } from "@/lib/actions/auth";

// Schema for validation
const verifySchema = z.object({
  code: z.string().length(6, "Please enter a valid 6-digit code"),
});

type VerifyData = z.infer<typeof verifySchema>;

function Verify() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const [serverError, setServerError] = useState<string | null>(null);
  const [resendMessage, setResendMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<VerifyData>({
    resolver: zodResolver(verifySchema),
  });

  const onSubmit = async (data: VerifyData) => {
    setServerError(null);
    const result = await verifyOtpAction({ email, otp: data.code });
    if (!result.ok) {
      if (result.errors?.otp) {
        setError("code", { message: result.errors.otp[0] });
      } else {
        setServerError(result.message);
      }
      return;
    }
    router.push(
      `/reset-password?email=${encodeURIComponent(email)}&token=${encodeURIComponent(result.data.resetToken)}`,
    );
  };

  const handleResend = async () => {
    setResendMessage(null);
    const result = await forgotPasswordAction({ email });
    setResendMessage(
      result.ok ? "A new code has been sent." : result.message,
    );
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
                sizes="160px 48px"
                fill
                priority
                className="object-contain"
              />
            </div>
            <h1 className="text-2xl font-semibold text-black">
              Enter Verification Code
            </h1>
            <p className="text-[#A1A1A1] text-[16px] font-medium]">
              For your security, we&apos;ve sent the code to your email{" "}
              {email}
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
            <div className="flex flex-col space-y-3 mt-6">
              <input
                {...register("code")}
                type="text"
                className={`p-3 rounded-md border ${
                  errors.code
                    ? "border-red-500"
                    : "border-[#D4D4D4] focus:ring focus:ring-kk-green"
                } focus:outline-none`}
              />
              {errors.code && (
                <span className="text-xs text-red-500">
                  {errors.code.message}
                </span>
              )}

              <span
                onClick={handleResend}
                className="text-sm font-semibold text-[#8A7CC8] hover:text-kk-green/80 transition-colors cursor-pointer"
              >
                Resend code
              </span>
              {resendMessage && (
                <span className="text-xs text-gray-500">{resendMessage}</span>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isSubmitting}
              className="w-full"
            >
              Submit code
            </Button>
          </form>

          <div className="w-[70%] flex flex-col items-start mt-3">
            <h3 className="text-black font-semibold text-[12px] pb-1">
              Need help?
            </h3>
            <span className="text-[12px] text-[#A1A1A1] text-left font-medium">
              If you can&apos;t receive the code, or if you changed your email
              or phone number,{" "}
              <Link href="/" className="text-[#0070E0] hover:underline">
                try a different way
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={null}>
      <Verify />
    </Suspense>
  );
}
