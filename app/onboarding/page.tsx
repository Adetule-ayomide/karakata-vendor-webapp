"use client";

import * as z from "zod";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import type { VendorFormData } from "@/types/vendor-onboarding";
import type { VendorOnboardPayload } from "@/types/api";
import { useOnboardingDraftStore } from "@/store/useOnboardingDraftStore";
import { Button } from "@/components/Button";
import { StepOne } from "@/components/onboarding/StepOne";
import { StepTwo } from "@/components/onboarding/StepTwo";
import StepThree from "@/components/onboarding/StepThree";
import StepFour from "@/components/onboarding/StepFour";
import { ReviewApp } from "@/components/ReviewApp";
import {
  getCitiesAction,
  getCountriesAction,
  getVendorCategoriesAction,
  onboardVendorAction,
} from "@/lib/actions/vendor";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "@phosphor-icons/react/dist/ssr";

const vendorSchema = z.object({
  // Step 1
  legalBusinessName: z.string().min(2, "Business name is required"),
  operatingName: z
    .string()
    .min(2, "Operating name or business name is required"),
  businessCategory: z.string().min(1, "Select a category"),
  country: z.string().min(1, "Country is required"),
  cities: z.array(z.string()).min(1, "Add at least one city"),
  businessNumber: z
    .string()
    .min(9, "Invalid business number")
    .regex(/^[A-Za-z]{0,2}\d{9}$/, "Invalid business number"),
  gstHstRegistrationStatus: z.string().min(1, "Select registration status"),
  incorporationNumber: z.string().min(1, "Incorporation number is required"),

  // Step 2
  physicalStores: z.string().min(1, "Select number of stores"),
  locations: z.array(
    z.object({
      address: z.string().min(5, "Address is too short"),
      city: z.string().min(1, "City is required"),
    }),
  ),

  // Step 3
  fullName: z.string().min(2, "Full name is required"),
  email: z.email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number"),

  // Step 4
  reason: z.string().min(20, "Please provide a bit more detail"),
  // Sent to the backend's `website_url`, which is validated as a real URL —
  // catch a bad value here instead of a submit-time 422.
  website: z
    .string()
    .optional()
    .refine((val) => !val || z.url().safeParse(val).success, {
      message: "Enter a full URL, e.g. https://example.com",
    }),
});

// Fallback option lists used when the live lookups (still being built out on
// the backend as of 2026-06-25) are unavailable. No safe fallback exists for
// categories, countries, or cities — the API keys all three by numeric id
// (vendor_category_id / country_id / city_id), and there's no way to guess a
// valid id. These placeholder `value`s keep the selects usable, but
// submission will be rejected by the backend if the live lookups never load.
const FALLBACK_COUNTRIES = [
  { label: "United States", value: "United States" },
  { label: "Canada", value: "Canada" },
  { label: "United Kingdom", value: "United Kingdom" },
];

const FALLBACK_CITIES = [
  "Toronto",
  "Montreal",
  "Vancouver",
  "Calgary",
  "Edmonton",
  "Ottawa",
  "Winnipeg",
  "Quebec City",
  "Hamilton",
  "Halifax",
].map((city) => ({ label: city, value: city }));

// snake_case API field -> form field, for mapping 422 errors back onto the form.
const FIELD_MAP: Partial<Record<string, keyof VendorFormData>> = {
  legal_business_name: "legalBusinessName",
  operating_name: "operatingName",
  vendor_category_id: "businessCategory",
  country_id: "country",
  business_number: "businessNumber",
  gst_hst_registration_status: "gstHstRegistrationStatus",
  gst_hst_registration_number: "incorporationNumber",
  physical_store_range: "physicalStores",
  contact_full_name: "fullName",
  contact_email: "email",
  contact_phone: "phone",
  reason_for_joining: "reason",
};

const FIELD_TO_STEP: Partial<Record<string, number>> = {
  legalBusinessName: 1,
  operatingName: 1,
  businessCategory: 1,
  country: 1,
  cities: 1,
  businessNumber: 1,
  gstHstRegistrationStatus: 1,
  incorporationNumber: 1,
  physicalStores: 2,
  locations: 2,
  fullName: 3,
  email: 3,
  phone: 3,
  reason: 4,
  website: 4,
};

export default function VendorOnboarding() {
  const router = useRouter();

  const step = useOnboardingDraftStore((s) => s.step);
  const setStep = useOnboardingDraftStore((s) => s.setStep);
  const draftValues = useOnboardingDraftStore((s) => s.values);
  const saveDraft = useOnboardingDraftStore((s) => s.saveDraft);
  const clearDraft = useOnboardingDraftStore((s) => s.clearDraft);
  const hasRestoredDraftRef = useRef(false);
  const totalSteps = 4;
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmittingOnboard, setIsSubmittingOnboard] = useState(false);
  const [isValidatingStep, setIsValidatingStep] = useState(false);

  const [categories, setCategories] = useState<
    { label: string; value: string }[]
  >([]);
  const [categoriesUnavailable, setCategoriesUnavailable] = useState(false);
  const [countries, setCountries] = useState(FALLBACK_COUNTRIES);
  const [cities, setCities] = useState(FALLBACK_CITIES);

  useEffect(() => {
    getVendorCategoriesAction().then((list) => {
      if (list.length === 0) {
        setCategoriesUnavailable(true);
        return;
      }
      setCategories(list.map((c) => ({ label: c.name, value: String(c.id) })));
    });

    getCountriesAction().then((list) => {
      if (list.length > 0) {
        setCountries(list.map((c) => ({ label: c.name, value: String(c.id) })));
      }
    });
  }, []);

  const headings = [
    {
      title: "Tell us about your business",
      subTitle: "This helps us understand your store",
    },
    {
      title: "Where do you operate from?",
      subTitle:
        "Tell us where your store is located so we can schedule pickups accurately.",
    },
    {
      title: "How can we reach you?",
      subTitle:
        "Let us know how to contact you for updates on your application.",
    },
    { title: "Final step", subTitle: "A few quick details before you submit." },
    {
      title: "Review your application",
      subTitle: "Make sure everything looks corrrect before submiting. ",
    },
  ];

  const {
    register,
    control,
    handleSubmit,
    trigger,
    watch,
    setValue,
    setError,
    reset,
    formState: { errors },
  } = useForm<VendorFormData>({
    resolver: zodResolver(vendorSchema),
    defaultValues: {
      // Step 1
      legalBusinessName: "",
      operatingName: "",
      businessCategory: "",
      country: "",
      cities: [],
      businessNumber: "",
      gstHstRegistrationStatus: "",
      incorporationNumber: "",
      // Step 2
      physicalStores: "",
      locations: [{ address: "", city: "" }],
      // Step 3
      fullName: "",
      email: "",
      phone: "",
      // Step 4
      reason: "",
      website: "",
    },
  });

  const reviewData = useWatch({ control }) as Partial<VendorFormData>;
  const selectedCountry = useWatch({ control, name: "country" });

  useEffect(() => {
    if (!selectedCountry) return;
    getCitiesAction(Number(selectedCountry)).then((list) => {
      if (list.length > 0) {
        setCities(list.map((c) => ({ label: c.name, value: String(c.id) })));
      }
    });
  }, [selectedCountry]);

  // Restore an in-progress draft (if any), once, right after the store
  // rehydrates from localStorage. `step` itself lives in the store and
  // restores on its own via StoreHydrator — this only needs to apply the
  // saved field values onto the form.
  useEffect(() => {
    if (hasRestoredDraftRef.current) return;
    if (!draftValues || Object.keys(draftValues).length === 0) return;
    hasRestoredDraftRef.current = true;
    reset(draftValues as VendorFormData);
  }, [draftValues, reset]);

  // Save the draft (debounced) so an accidental reload/close doesn't lose progress.
  useEffect(() => {
    const id = setTimeout(() => {
      saveDraft(step, reviewData);
    }, 400);
    return () => clearTimeout(id);
  }, [step, reviewData, saveDraft]);

  const nextStep = async () => {
    // Validate only the fields in the current step before moving forward
    setIsValidatingStep(true);
    const fields = getFieldsForStep(step);
    const isValid = await trigger(fields);
    setIsValidatingStep(false);
    if (isValid) setStep((s) => Math.min(s + 1, 5));
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleEdit = (step: number) => {
    setStep(step);
  };

  const onSubmit = async (data: VendorFormData) => {
    setServerError(null);
    setIsSubmittingOnboard(true);

    const payload: VendorOnboardPayload = {
      legal_business_name: data.legalBusinessName,
      operating_name: data.operatingName || undefined,
      vendor_category_id: Number(data.businessCategory),
      country_id: data.country,
      physical_store_range: data.physicalStores as "1" | "2-5" | "5+",
      contact_full_name: data.fullName,
      contact_email: data.email,
      contact_phone: data.phone,
      reason_for_joining: data.reason,
      locations: data.locations.map((loc, index) => ({
        country_id: data.country,
        city_id: loc.city,
        address: loc.address,
        is_primary: index === 0,
      })),
      operating_cities: data.cities.map((city) => ({
        country_id: data.country,
        city_id: city,
      })),
      website_url: data.website || undefined,
      business_number: data.businessNumber || undefined,
      gst_hst_registration_status: data.gstHstRegistrationStatus || undefined,
      gst_hst_registration_number: data.incorporationNumber || undefined,
    };

    const result = await onboardVendorAction(payload);
    setIsSubmittingOnboard(false);

    if (!result.ok) {
      if (result.errors) {
        let earliestStep = 5;
        const unmapped: string[] = [];
        for (const [field, messages] of Object.entries(result.errors)) {
          const formField = FIELD_MAP[field];
          if (formField) {
            setError(formField, { message: messages[0] });
            earliestStep = Math.min(
              earliestStep,
              FIELD_TO_STEP[formField] ?? 5,
            );
          } else {
            unmapped.push(messages[0]);
          }
        }
        setStep(earliestStep);
        setServerError(unmapped.join(" ") || result.message);
      } else {
        setServerError(result.message);
      }
      return;
    }

    clearDraft();
    router.push("/app-submitted");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center p-8 sm:p-6">
      {/* Progress Bar */}
      {step <= totalSteps && (
        <div className="w-full max-w-4xl mb-12">
          <div className="flex justify-between text-xs font-medium text-gray-400 mb-2">
            <span>
              Step {Math.min(step, totalSteps)} of {totalSteps}
            </span>
            <span>{(Math.min(step, totalSteps) / totalSteps) * 100}%</span>
          </div>
          <div className="w-full h-1.5 bg-gray-200 rounded-full">
            <div
              className="h-full bg-kk-green transition-all duration-500 rounded-full"
              style={{
                width: `${(Math.min(step, totalSteps) / totalSteps) * 100}%`,
              }}
            />
          </div>
        </div>
      )}

      <div className={`w-full max-w-2xl mb-4 ${step === 5 ? "mt-8" : ""}`}>
        <div className="space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-[40px] font-bold">
            {headings[step - 1].title}
          </h2>
          <p className="text-gray-500">{headings[step - 1].subTitle}</p>
        </div>
      </div>

      <div
        style={{ scrollbarWidth: "none" }}
        className="rounded-2xl shadow-sm shadow-[#CCCCCC40]/25 border border-gray-100 w-full max-w-2xl px-6 sm:px-14 py-5 sm:py-10 overflow-auto"
      >
        <form onSubmit={(e) => e.preventDefault()}>
          {serverError && (
            <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-md p-2.5 mb-6">
              {serverError}
            </p>
          )}
          {step === 1 && (
            <StepOne
              register={register}
              errors={errors}
              watch={watch}
              control={control}
              setValue={setValue}
              categories={categories}
              categoriesUnavailable={categoriesUnavailable}
              countries={countries}
              cities={cities}
            />
          )}
          {step === 2 && (
            <StepTwo
              register={register}
              watch={watch}
              errors={errors}
              control={control}
              cities={cities}
            />
          )}
          {step === 3 && <StepThree register={register} errors={errors} />}
          {step === 4 && <StepFour register={register} errors={errors} />}

          {step === 5 && (
            <ReviewApp
              data={reviewData}
              onEdit={handleEdit}
              categories={categories}
              countries={countries}
              cities={cities}
            />
          )}

          <div className="mt-10 flex justify-between items-center">
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={step === 1}
              className={`w-32 flex items-center gap-2 border-none`}
            >
              <ArrowLeftIcon size={20} /> Back
            </Button>

            {step < 5 ? (
              <Button
                type="button"
                onClick={nextStep}
                isLoading={isValidatingStep}
                disabled={isValidatingStep}
                className="w-32"
              >
                Continue <ArrowRightIcon className="ml-2" weight="bold" />
              </Button>
            ) : (
              <Button
                type="button"
                variant="primary"
                isLoading={isSubmittingOnboard}
                onClick={handleSubmit(onSubmit)}
                className="w-32"
              >
                Submit <ArrowUpRightIcon className="ml-2" weight="bold" />
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

// Helper to determine which fields to validate per step
function getFieldsForStep(step: number): Array<keyof VendorFormData> {
  if (step === 1)
    return [
      "legalBusinessName",
      "operatingName",
      "businessCategory",
      "country",
      "cities",
      "businessNumber",
      "gstHstRegistrationStatus",
      "incorporationNumber",
    ];
  if (step === 2) return ["physicalStores", "locations"];
  if (step === 3) return ["fullName", "email", "phone"];
  return ["reason", "website"];
}
