"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/Button";
import { PasswordInput } from "@/components/PasswordInput";
import { StarIcon } from "@phosphor-icons/react/dist/icons/Star";
import { AppleIcon, GoogleIcon } from "@/components/AuthIcons";
import { useRouter } from "next/navigation";
import { loginAction } from "@/lib/actions/auth";

// the Schema
const signUpSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type SignUpFormData = z.infer<typeof signUpSchema>;

function SignIn() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  // Initialize the Form
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data: SignUpFormData) => {
    setServerError(null);
    const result = await loginAction(data);
    if (!result.ok) {
      if (result.errors) {
        for (const [field, messages] of Object.entries(result.errors)) {
          if (field === "email" || field === "password") {
            setError(field, { message: messages[0] });
          }
        }
      } else {
        setServerError(result.message);
      }
      return;
    }
    router.push(result.data.next);
  };

  return (
    <div className="w-full min-h-screen bg-white grid grid-cols-1 lg:grid-cols-2 py-4 md:p-8 space-x-4">
      <div className="hidden lg:block relative">
        <Image
          src={"/images/auth-img.png"}
          alt="vendor welcome image"
          fill
          sizes="100% 100%"
          priority
          className="object-cover rounded-lg"
        />
      </div>

      <div className="flex justify-center items-center">
        <div className="w-4/5 sm:w-5/6 md:w-2/3 lg:w-3/4 flex flex-col justify-center pb-6">
          <div className="relative w-39 h-14 mb-6">
            <Image
              src="/icons/kk-logo.png"
              alt="Kara-Kata Logo"
              fill
              sizes="160px 48px"
              priority
              className="object-contain"
            />
          </div>
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-black">
              Welcome to Kara-Kata
            </h1>
            <p className="text-[#A1A1A1]">
              Please enter your details to create Vendor account
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {serverError && (
              <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-md p-2.5">
                {serverError}
              </p>
            )}
            <div className="flex flex-col space-y-1.5">
              <label className="text-sm font-medium">
                Email{" "}
                <StarIcon
                  weight="fill"
                  className="text-amber-500 inline-block mb-0.5"
                  size={10}
                />
              </label>
              <input
                {...register("email")}
                type="email"
                className={`p-3 rounded-md border ${errors.email ? "border-red-500" : "border-gray-300 focus:ring focus:ring-kk-green"} focus:outline-none`}
              />
              {errors.email && (
                <span className="text-xs text-red-500">
                  {errors.email.message}
                </span>
              )}
            </div>

            <div className="flex flex-col space-y-1.5">
              <label className="text-sm font-medium">
                Password{" "}
                <StarIcon
                  weight="fill"
                  className="text-amber-500 inline-block mb-0.5"
                  size={10}
                />
              </label>
              <PasswordInput
                {...register("password")}
                placeholder="At least 6 characters"
                className={`p-3 rounded-md border ${errors.password ? "border-red-500" : "border-gray-300 focus:ring focus:ring-kk-green"} focus:outline-none`}
              />
              {errors.password && (
                <span className="text-xs text-red-500">
                  {errors.password.message}
                </span>
              )}

              <div>
                <Link
                  href="/forgot-password"
                  className="text-kk-gold text-[12px]"
                >
                  Forgot Password?
                </Link>
              </div>
            </div>

            <div className="pt-4">
              <Button
                type="submit"
                isLoading={isSubmitting}
                variant="primary"
                size="lg"
                className="w-full"
              >
                Sign In
              </Button>
            </div>
          </form>

          <div className="mt-3 text-center space-y-6">
            <p className="text-sm text-[#A1A1A1]">
              Don&apos;t have an account?{" "}
              <Link
                href="/sign-up"
                className="text-kk-green font-bold hover:underline"
              >
                Sign up
              </Link>
            </p>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-kk-border"></span>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-2 text-[#202E19] font-medium">
                  Or sign up with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button
                type="button"
                variant="outline"
                className="flex gap-2 py-6 border-kk-border"
              >
                <GoogleIcon />
                Google
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex gap-2 py-6 border-kk-border"
              >
                <AppleIcon />
                Apple
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
