"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/Button";
import { PasswordInput } from "@/components/PasswordInput";
import { GoogleIcon, AppleIcon } from "@/components/AuthIcons";
import { StarIcon } from "@phosphor-icons/react";
import { registerAction } from "@/lib/actions/auth";

// the Schema
const signUpSchema = z
  .object({
    firstName: z.string().min(2, "First name is too short"),
    lastName: z.string().min(2, "Last name is too short"),
    email: z.string().email("Invalid email address"),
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
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type SignUpFormData = z.infer<typeof signUpSchema>;

const FIELD_MAP: Record<string, keyof SignUpFormData> = {
  email: "email",
  password: "password",
  password_confirmation: "confirmPassword",
  first_name: "firstName",
  last_name: "lastName",
};

function SignUp() {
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
    const result = await registerAction({
      email: data.email,
      password: data.password,
      password_confirmation: data.confirmPassword,
      first_name: data.firstName,
      last_name: data.lastName,
    });
    if (!result.ok) {
      if (result.errors) {
        for (const [field, messages] of Object.entries(result.errors)) {
          const formField = FIELD_MAP[field];
          if (formField) setError(formField, { message: messages[0] });
        }
      } else {
        setServerError(result.message);
      }
      return;
    }
    router.push(result.data.next);
  };

  return (
    <div className="w-full min-h-screen bg-white grid grid-cols-1 lg:grid-cols-2 py-4 md:p-8 space-x-4 items-start">
      <div className="hidden min-h-[92vh] lg:block relative">
        <Image
          src={"/images/auth-img.png"}
          alt="vendor welcome image"
          fill
          sizes="100% 100%"
          priority
          loading="eager"
          className="object-cover rounded-lg"
        />
      </div>

      <div className="flex justify-center items-center">
        <div className="w-4/5 sm:w-5/6 md:w-4/6 lg:w-3/4 flex flex-col justify-center py-4">
          <div className="relative w-39 h-14 mb-5">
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

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {serverError && (
              <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-md p-2.5">
                {serverError}
              </p>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1.5">
                <label className="text-black text-sm font-medium">
                  First Name{" "}
                  <StarIcon
                    weight="fill"
                    className="text-amber-500 inline-block mb-0.5"
                    size={10}
                  />
                </label>
                <input
                  {...register("firstName")}
                  className={`p-2.5 text-black rounded-md border ${errors.firstName ? "border-red-500" : "border-gray-300 focus:ring focus:ring-kk-green"} focus:outline-none`}
                />
                {errors.firstName && (
                  <span className="text-xs text-red-500">
                    {errors.firstName.message}
                  </span>
                )}
              </div>

              <div className="flex flex-col space-y-1.5">
                <label className="text-black text-sm font-medium">
                  Last Name{" "}
                  <StarIcon
                    weight="fill"
                    className="text-amber-500 inline-block mb-0.5"
                    size={10}
                  />
                </label>
                <input
                  {...register("lastName")}
                  className={`p-2.5 text-black rounded-md border ${errors.lastName ? "border-red-500" : "border-gray-300 focus:ring focus:ring-kk-green"} focus:outline-none`}
                />
                {errors.lastName && (
                  <span className="text-xs text-red-500">
                    {errors.lastName.message}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col space-y-1.5">
              <label className="text-black text-sm font-medium">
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
                className={`p-2.5 text-black rounded-md border ${errors.email ? "border-red-500" : "border-gray-300 focus:ring focus:ring-kk-green"} focus:outline-none`}
              />
              {errors.email && (
                <span className="text-xs text-red-500">
                  {errors.email.message}
                </span>
              )}
            </div>

            <div className="flex flex-col space-y-1.5">
              <label className="text-black text-sm font-medium">
                Password{" "}
                <StarIcon
                  weight="fill"
                  className="text-amber-500 inline-block mb-0.5"
                  size={10}
                />
              </label>
              <PasswordInput
                {...register("password")}
                placeholder="At least 8 characters"
                className={`p-2.5 text-black rounded-md border ${errors.password ? "border-red-500" : "border-gray-300 focus:ring focus:ring-kk-green"} focus:outline-none`}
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
              <label className="text-black text-sm font-medium">
                Confirm Password{" "}
                <StarIcon
                  weight="fill"
                  className="text-amber-500 inline-block mb-0.5"
                  size={10}
                />
              </label>
              <PasswordInput
                {...register("confirmPassword")}
                className={`p-2.5 text-black rounded-md border ${errors.confirmPassword ? "border-red-500" : "border-gray-300 focus:ring focus:ring-kk-green"} focus:outline-none`}
              />
              {errors.confirmPassword && (
                <span className="text-xs text-red-500">
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>

            <div className="pt-4">
              <Button
                type="submit"
                isLoading={isSubmitting}
                variant="primary"
                size="lg"
                className="w-full"
              >
                Sign Up
              </Button>
            </div>
          </form>

          <div className="mt-3 text-center space-y-6">
            <p className="text-sm text-[#A1A1A1]">
              Already have an account?{" "}
              <Link
                href="/sign-in"
                className="text-kk-green font-bold hover:underline"
              >
                Sign in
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

export default SignUp;
