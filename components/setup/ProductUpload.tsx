"use client";
import { useEffect, useState } from "react";
import { useSetupStore } from "@/store/useSetupStore";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { CustomSelect } from "../CustomSelect";
import { UploadBox } from "./UploadBox";
import { Button } from "../Button";
import { PreviewProductModal } from "./PreviewProductModal";
import VariantOptions from "./VariantOptions";
import VariantOverview from "./VariantOverview";
import { useRouter } from "next/navigation";
import {
  getVendorCategoriesAction,
  submitPickupAvailabilityAction,
  submitProductAction,
  submitStoreProfileAction,
  submitVendorVerificationAction,
} from "@/lib/actions/vendor";
import type { SetupState } from "@/types/setup";
import { dataUrlToFile } from "@/lib/dataUrl";
import { buildProductFormData, flattenVariantGroups } from "@/lib/productFormData";

type SectionKey = "profile" | "verification" | "pickup" | "products";

const SECTION_LABELS: Record<SectionKey, string> = {
  profile: "Business Profile",
  verification: "Verification",
  pickup: "Pickup",
  products: "Products",
};

// UploadBox stores uploads as base64 data URLs, but the backend validates
// these fields as real uploaded files (image/mime/size rules) — confirmed
// for verification's government_id_document and products' images via 422s.
// Skips silently if the value isn't a data URL (e.g. still empty).
function appendFileIfPresent(
  formData: FormData,
  field: string,
  value: string | string[] | null,
  filename: string,
) {
  if (typeof value !== "string" || !value.startsWith("data:")) return;
  formData.append(field, dataUrlToFile(value, filename));
}

// Laravel parses arrays-of-objects from multipart bodies via bracket
// notation (field[0][key]=value), not a JSON-stringified blob — confirmed
// by the images.0/images.1 indexing Laravel used in its own 422s. `null`
// entries are omitted entirely (multipart has no literal null).
function appendIndexedObjects(
  formData: FormData,
  field: string,
  items: Record<string, string | number | boolean | null>[],
) {
  items.forEach((item, i) => {
    Object.entries(item).forEach(([key, value]) => {
      if (value === null || value === undefined) return;
      formData.append(`${field}[${i}][${key}]`, String(value));
    });
  });
}

// Pickup.tsx's notice-time <CustomSelect> stores raw minutes ("30"/"60"/
// "120"), but the backend wants the human label ("30 minutes"/"1 hour"/
// "2 hours") — this reproduces those exact labels from the minute count.
function formatNoticeHours(minutes: string): string {
  const n = Number(minutes);
  if (!n) return "";
  if (n % 60 === 0) {
    const hours = n / 60;
    return `${hours} hour${hours === 1 ? "" : "s"}`;
  }
  return `${n} minutes`;
}

// Pickup.tsx's day toggles use short codes; the backend wants full,
// lowercase names (confirmed 2026-07-03: "Monday" 422'd as invalid, but
// business-profile's operating_hours.day already uses lowercase — same
// convention here).
const DAY_NAMES: Record<string, string> = {
  Mon: "monday",
  Tue: "tuesday",
  Wed: "wednesday",
  Thur: "thursday",
  Fri: "friday",
  Sat: "saturday",
  Sun: "sunday",
};

// One submit call per section, since the backend doesn't offer a single
// combined "submit setup" endpoint.
function submitSection(key: SectionKey, snapshot: SetupState) {
  switch (key) {
    case "profile": {
      const fd = new FormData();
      // logo/banner field names are still an unconfirmed guess.
      appendFileIfPresent(fd, "logo", snapshot.profile.logoUrl, "logo");
      appendFileIfPresent(fd, "banner", snapshot.profile.bannerUrl, "banner");
      // Sending both: the validator wants "description" (confirmed), but a
      // "Undefined array key store_description" crash afterward shows the
      // controller's DB-row-building code still reads the old key name —
      // a backend bug (incomplete rename), not something we can fix here.
      fd.append("description", snapshot.profile.description);
      fd.append("store_description", snapshot.profile.description);
      appendIndexedObjects(
        fd,
        "store_policies",
        snapshot.profile.policies.trim()
          ? [{ content: snapshot.profile.policies }]
          : [],
      );
      appendIndexedObjects(
        fd,
        "operating_hours",
        snapshot.profile.operatingHours.map((h) => ({
          day: h.day.toLowerCase(),
          is_open: h.isOpen ? "1" : "0",
          opening_time: h.isOpen ? h.start : null,
          closing_time: h.isOpen ? h.end : null,
        })),
      );
      appendIndexedObjects(
        fd,
        "locations",
        snapshot.profile.additionalLocations
          .filter((loc) => loc.cityId)
          .map((loc) => ({
            country_id: Number(snapshot.profile.vendorCountryId),
            city_id: Number(loc.cityId),
            address: loc.address,
            postal_code: loc.postalCode,
            is_primary: "0",
          })),
      );
      return submitStoreProfileAction(fd);
    }
    case "verification": {
      const fd = new FormData();
      fd.append(
        "verification_document_type_id",
        snapshot.verification.idType,
      );
      appendFileIfPresent(
        fd,
        "government_id_document",
        snapshot.verification.idFileUrl,
        "government-id",
      );
      appendFileIfPresent(
        fd,
        "business_document",
        snapshot.verification.businessDocUrl,
        "business-registration",
      );
      fd.append(
        "country_tax_classification",
        snapshot.verification.taxClassification,
      );
      fd.append(
        "provincial_tax_registration_number",
        snapshot.verification.provincialTaxRegNumber,
      );
      return submitVendorVerificationAction(fd);
    }
    case "pickup":
      return submitPickupAvailabilityAction({
        minimum_notice_hours: formatNoticeHours(snapshot.pickup.noticeTime),
        same_day_pickup: snapshot.pickup.isSameDay,
        earliest_pickup_time: snapshot.pickup.earliestTime,
        latest_pickup_time: snapshot.pickup.latestTime,
        pickup_days: snapshot.pickup.selectedDays.map(
          (day) => DAY_NAMES[day] ?? day,
        ),
        notes: snapshot.pickup.specialInstructions,
      });
    case "products": {
      const fd = buildProductFormData({
        name: snapshot.products.name,
        description: snapshot.products.description,
        categoryId: snapshot.products.category,
        inventory: snapshot.products.inventory,
        price: snapshot.products.price,
        taxable: snapshot.products.taxability === "taxable",
        commissionType: snapshot.products.commissionType,
        commissionValue: snapshot.products.commissionValue,
        images: snapshot.products.images,
        variants: flattenVariantGroups(
          snapshot.products.selectedVariants,
          snapshot.products.variantValues,
          snapshot.products.variantDetails,
        ),
      });
      return submitProductAction(fd);
    }
  }
}

export default function ProductUpload() {
  const router = useRouter();
  const { products, updateProducts, setActiveTab, getCompletionMetrics } =
    useSetupStore();
  const metrics = getCompletionMetrics();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [variantInputByVariant, setVariantInputByVariant] = useState<
    Record<string, string>
  >({});
  const [productCategory, setProductCategory] = useState<
    { label: string; value: string }[]
  >([]);
  const [categoriesUnavailable, setCategoriesUnavailable] = useState(false);
  const [submitBlockedMessage, setSubmitBlockedMessage] = useState<
    string | null
  >(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sectionErrors, setSectionErrors] = useState<
    Partial<Record<SectionKey, string>>
  >({});
  const [submittedSections, setSubmittedSections] = useState<
    Partial<Record<SectionKey, true>>
  >({});

  useEffect(() => {
    getVendorCategoriesAction().then((list) => {
      if (list.length === 0) {
        setCategoriesUnavailable(true);
        return;
      }
      setProductCategory(
        list.map((c) => ({ label: c.name, value: String(c.id) })),
      );
    });
  }, []);

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (metrics.products / 100) * circumference;

  const updateVariantType = (index: number, newVariant: string) => {
    const updated = [...products.selectedVariants];
    const oldVariant = updated[index];
    updated[index] = newVariant;

    const nextValues = { ...products.variantValues };
    if (oldVariant && oldVariant !== newVariant) delete nextValues[oldVariant];

    const nextDetails = { ...products.variantDetails };
    if (oldVariant && oldVariant !== newVariant) delete nextDetails[oldVariant];
    if (newVariant && !(newVariant in nextDetails))
      nextDetails[newVariant] = {};

    updateProducts({
      selectedVariants: updated,
      variantValues: nextValues,
      variantDetails: nextDetails,
    });
  };

  // Submits each setup section to its own backend endpoint in parallel.
  // Sections that already succeeded on a prior attempt are skipped on
  // retry, since re-POSTing them risks creating duplicate records.
  const handleSubmitForAdminReview = async () => {
    const snapshot = useSetupStore.getState();
    const { overallPercentage } = snapshot.getCompletionMetrics();

    if (overallPercentage < 100) {
      setSubmitBlockedMessage(
        "Complete all setup steps (Business Profile, Verification, Pickup, and Products) before submitting for review.",
      );
      return;
    }
    setSubmitBlockedMessage(null);

    const pendingKeys = (
      Object.keys(SECTION_LABELS) as SectionKey[]
    ).filter((key) => !submittedSections[key]);

    setIsSubmitting(true);
    const results = await Promise.allSettled(
      pendingKeys.map((key) => submitSection(key, snapshot)),
    );
    setIsSubmitting(false);

    const nextSucceeded = { ...submittedSections };
    const nextErrors = { ...sectionErrors };

    results.forEach((result, i) => {
      const key = pendingKeys[i];
      if (result.status !== "fulfilled") {
        nextErrors[key] = "Something went wrong. Please try again.";
        return;
      }
      if (result.value.ok) {
        nextSucceeded[key] = true;
        delete nextErrors[key];
      } else {
        // Laravel's top-level message truncates to "...(and N more errors)"
        // — the `errors` map has every field, so prefer that when present.
        const { message, errors } = result.value;
        nextErrors[key] = errors
          ? Object.entries(errors)
              .map(([field, msgs]) => `${field}: ${msgs.join(" ")}`)
              .join("; ")
          : message;
      }
    });

    setSubmittedSections(nextSucceeded);
    setSectionErrors(nextErrors);

    const allSucceeded = (Object.keys(SECTION_LABELS) as SectionKey[]).every(
      (key) => nextSucceeded[key],
    );
    if (allSucceeded) {
      router.replace("../../app-submitted");
    }
  };

  return (
    <div className="bg-[#F9FAFB] animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white flex justify-between items-start px-12 pt-12 pb-6">
        <div>
          <button
            onClick={() => setActiveTab("home")}
            className="flex items-center gap-2 text-xs font-bold text-kk-text hover:text-gray-600 transition-colors mb-4 tracking-tight"
          >
            <ArrowLeftIcon size={14} weight="bold" /> Back to setup
          </button>
          <h1 className="text-[40px] font-bold text-black mb-2 tracking-tight">
            Add your first product
          </h1>
          <p className="text-black text-lg">
            Add at least one product to start receiving orders.
          </p>
        </div>

        <div className="relative w-24 h-24 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="46"
              cy="46"
              r={radius}
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              className="text-gray-100"
            />
            <circle
              cx="46"
              cy="46"
              r={radius}
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="text-kk-green transition-all duration-500"
            />
          </svg>
          <span className="absolute inset-0 flex flex-col items-center justify-center text-[12px] font-black text-center">
            {metrics.products}%
            <span className="text-[8px] text-gray-400">completed</span>
          </span>
        </div>
      </div>

      <div className="bg-[#F9FAFB] space-y-10 px-12 pt-6 pb-12 max-w-7xl">
        <section className="space-y-6">
          <h3 className="text-[20px] font-semibold text-black">
            Product Details
          </h3>
          <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-6">
            <div className="space-y-2">
              <label className="text-[13px] text-kk-text tracking-tight">
                Product Name
              </label>
              <input
                type="text"
                value={products.name}
                onChange={(e) => updateProducts({ name: e.target.value })}
                placeholder="Enter product name"
                className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-kk-green outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[13px] text-kk-text tracking-tight">
                  Price
                </label>
                <input
                  type="text"
                  value={products.price}
                  onChange={(e) => updateProducts({ price: e.target.value })}
                  placeholder="$ 0.00"
                  className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-kk-green outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[13px] text-kk-text tracking-tight">
                  Category
                </label>
                <CustomSelect
                  options={productCategory}
                  value={products.category}
                  onChange={(value) => updateProducts({ category: value })}
                  placeholder={
                    categoriesUnavailable
                      ? "Categories unavailable — try again later"
                      : "Select an option"
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[13px] text-kk-text tracking-tight">
                Inventory
              </label>
              <input
                type="text"
                value={products.inventory}
                onChange={(e) => updateProducts({ inventory: e.target.value })}
                placeholder="Available quantity"
                className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-kk-green outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[13px] text-kk-text tracking-tight">
                Product Description
              </label>
              <textarea
                rows={6}
                value={products.description}
                onChange={(e) =>
                  updateProducts({ description: e.target.value })
                }
                placeholder="Describe your product"
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-2xl p-5 text-sm focus:ring-1 focus:ring-kk-green outline-none"
              />
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h3 className="text-[18px] font-bold text-black">Product Images</h3>
          <div className="bg-white rounded-3xl border border-gray-100 p-8">
            <UploadBox
              label=""
              subtext=""
              allowMultiple
              value={products.images}
              onChange={(base64Str) => updateProducts({ images: base64Str })}
            />
            <VariantOptions
              setVariantDetails={(val) =>
                updateProducts({
                  variantDetails:
                    typeof val === "function"
                      ? val(products.variantDetails)
                      : val,
                })
              }
              setSelectedVariants={(val) =>
                updateProducts({
                  selectedVariants:
                    typeof val === "function"
                      ? val(products.selectedVariants)
                      : val,
                })
              }
              selectedVariants={products.selectedVariants}
              setVariantInputByVariant={setVariantInputByVariant}
              variantInputByVariant={variantInputByVariant}
              updateVariantType={updateVariantType}
              variantValues={products.variantValues}
              setVariantValues={(val) =>
                updateProducts({
                  variantValues:
                    typeof val === "function"
                      ? val(products.variantValues)
                      : val,
                })
              }
            />
          </div>
        </section>

        <section>
          <VariantOverview
            selectedVariants={products.selectedVariants}
            variantValues={products.variantValues}
            variantDetails={products.variantDetails}
            setVariantDetails={(val) =>
              updateProducts({
                variantDetails:
                  typeof val === "function"
                    ? val(products.variantDetails)
                    : val,
              })
            }
            setVariantValues={(val) =>
              updateProducts({
                variantValues:
                  typeof val === "function" ? val(products.variantValues) : val,
              })
            }
          />
        </section>

        <section className="bg-white rounded-3xl p-6 space-y-6">
          {/* <div className="space-y-4">
            <h3 className="text-[15px] text-[#171717] font-medium border-b pb-2">
              Taxability
            </h3>
            <div className="flex gap-4">
              <label>
                <input
                  type="radio"
                  checked={products.taxability === "taxable"}
                  onChange={() => updateProducts({ taxability: "taxable" })}
                />{" "}
                Taxable
              </label>
              <label>
                <input
                  type="radio"
                  checked={products.taxability === "non-taxable"}
                  onChange={() => updateProducts({ taxability: "non-taxable" })}
                />{" "}
                Non-Taxable
              </label>
            </div>
          </div> */}

          <div className="space-y-6">
            <h3 className="text-[15px] text-[#171717] font-medium border-b-[0.5px] border-b-kk-border/80 pb-2">
              Taxability
            </h3>

            <div className="flex items-center gap-6 pt-1">
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="taxability"
                  value="taxable"
                  checked={products.taxability === "taxable"}
                  onChange={() => updateProducts({ taxability: "taxable" })}
                  className="w-4 h-4 accent-kk-green cursor-pointer"
                />
                <span className="text-sm text-black font-medium group-hover:text-gray-600">
                  Taxable
                </span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="taxability"
                  value="non-taxable"
                  checked={products.taxability === "non-taxable"}
                  onChange={() => updateProducts({ taxability: "non-taxable" })}
                  className="w-4 h-4 accent-kk-green cursor-pointer"
                />
                <span className="text-sm text-black font-medium group-hover:text-gray-600">
                  Non-taxable
                </span>
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-[15px] text-[#171717] font-medium border-y-[0.5px] border-y-kk-border/80 py-6">
              Commission
            </h3>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="commission"
                  value="percentage"
                  checked={products.commissionType === "percentage"}
                  onChange={() =>
                    updateProducts({ commissionType: "percentage" })
                  }
                  className="w-4 h-4 accent-kk-green cursor-pointer"
                />
                <span className="text-sm text-black font-medium group-hover:text-gray-600">
                  Percentage
                </span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="commission"
                  value="fixed"
                  checked={products.commissionType === "fixed"}
                  onChange={() => updateProducts({ commissionType: "fixed" })}
                  className="w-4 h-4 accent-kk-green cursor-pointer"
                />
                <span className="text-sm text-black font-medium group-hover:text-gray-600">
                  Fixed Amount
                </span>
              </label>
            </div>

            <div className="w-full mt-4">
              <input
                type="text"
                value={products.commissionValue}
                onChange={(e) =>
                  updateProducts({ commissionValue: e.target.value })
                }
                placeholder="Enter value"
                className="w-full bg-[#FAFAFA] rounded-lg py-2.5 px-4 outline-none focus:ring focus:ring-kk-green"
              />
            </div>
          </div>
        </section>

        <div className="space-y-3 pt-4">
          <div className="flex items-center gap-6">
            <Button
              onClick={handleSubmitForAdminReview}
              disabled={metrics.overallPercentage < 100 || isSubmitting}
              isLoading={isSubmitting}
              className="w-[2/4} md:w-50"
            >
              {Object.keys(sectionErrors).length > 0
                ? "Retry submission"
                : "Submit for review"}
            </Button>
            <Button
              variant="outline"
              className="w-[2/4] md:w-50 text-kk-green"
              onClick={() => setPreviewOpen(true)}
            >
              Preview Product
            </Button>
          </div>
          {metrics.overallPercentage < 100 && (
            <p className="text-xs text-amber-600">
              {submitBlockedMessage ??
                `Complete all setup steps to submit for review (${metrics.overallPercentage}% done).`}
            </p>
          )}
          {(Object.keys(sectionErrors) as SectionKey[]).length > 0 && (
            <div className="text-xs text-red-500 space-y-1">
              <p className="font-semibold">
                Some sections failed to submit — the rest were saved, retry
                to resend just these:
              </p>
              {(Object.keys(sectionErrors) as SectionKey[]).map((key) => (
                <p key={key}>
                  {SECTION_LABELS[key]}: {sectionErrors[key]}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>

      {previewOpen && (
        <PreviewProductModal
          isOpen={previewOpen}
          onClose={() => setPreviewOpen(false)}
        />
      )}
    </div>
  );
}
