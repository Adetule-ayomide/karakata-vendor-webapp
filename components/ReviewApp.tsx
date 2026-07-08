"use client";

import { PencilSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/Button";

import type { VendorFormData } from "@/types/vendor-onboarding";

type Option = { label: string; value: string };

interface ReviewAppProps {
  data: Partial<VendorFormData>;
  onEdit: (step: number) => void;
  categories: Option[];
  countries: Option[];
  cities: Option[];
}

export function ReviewApp({
  data,
  onEdit,
  categories,
  countries,
  cities,
}: ReviewAppProps) {
  const getCategoryLabel = (value: string) =>
    categories.find((c) => c.value === value)?.label || value;

  const getCountryLabel = (value: string) =>
    countries.find((c) => c.value === value)?.label || value;

  const getCityLabel = (value: string) =>
    cities.find((c) => c.value === value)?.label || value;

  return (
    <div className="space-y-8">
      {/* Business - Step 1 */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-black">Business</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onEdit(1)}
            className="text-kk-green"
            leftIcon={<PencilSimpleIcon size={16} color="#9BD511" />}
          >
            Edit
          </Button>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <div className="border-b-[0.5px] border-b-[#E5E5E5] py-2">
            <label className="text-[15px] font-medium text-black capitalize">
              Business Name
            </label>
            <p className="text-[15px] text-kk-text mt-2">
              {data.legalBusinessName || "—"}
            </p>
          </div>

          <div className="border-b-[0.5px] border-b-[#E5E5E5] py-2">
            <label className="text-[15px] font-medium text-black capitalize">
              Operating Name
            </label>
            <p className="text-[15px] text-kk-text mt-2">
              {data.operatingName || data.legalBusinessName || "—"}
            </p>
          </div>

          <div className="border-b-[0.5px] border-b-[#E5E5E5] py-2">
            <label className="text-[15px] font-medium text-black capitalize">
              Business Category
            </label>
            <p className="text-[15px] text-kk-text mt-0.5">
              {data.businessCategory
                ? getCategoryLabel(data.businessCategory)
                : "—"}
            </p>
          </div>

          <div className="border-b-[0.5px] border-b-[#E5E5E5] py-2">
            <label className="text-[15px] font-medium text-black capitalize">
              Country of Operation
            </label>
            <p className="text-[15px] text-kk-text mt-0.5">
              {data.country ? getCountryLabel(data.country) : "—"}
            </p>
          </div>

          <div>
            <label className="text-[15px] font-medium text-black capitalize">
              Cities
            </label>
            <div className="flex flex-wrap mt-1">
              {data.cities && data.cities.length > 0 ? (
                data.cities.map((city, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-1 py-1 text-kk-text text-sm font-medium"
                  >
                    {getCityLabel(city)}
                  </span>
                ))
              ) : (
                <p className="text-sm text-kk-text">—</p>
              )}
            </div>
          </div>

          <div className="border-b-[0.5px] border-b-[#E5E5E5] py-2">
            <label className="text-[15px] font-medium text-black capitalize">
              Business number
            </label>
            <p className="text-[15px] text-kk-text mt-2">
              {data.businessNumber || "—"}
            </p>
          </div>

          <div className="border-b-[0.5px] border-b-[#E5E5E5] py-2">
            <label className="text-[15px] font-medium text-black capitalize">
              GST HST Registration status
            </label>
            <p className="text-[15px] text-kk-text mt-2">
              {data.gstHstRegistrationStatus || "—"}
            </p>
          </div>

          <div className="border-b-[0.5px] border-b-[#E5E5E5] py-2">
            <label className="text-[15px] font-medium text-black capitalize">
              Incorporation or Registration Number
            </label>
            <p className="text-[15px] text-kk-text mt-2">
              {data.incorporationNumber || "—"}
            </p>
          </div>
        </div>
      </section>

      {/* Operation - Step 2 */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-black">Operation</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onEdit(2)}
            className="text-kk-green"
            leftIcon={<PencilSimpleIcon size={16} color="#9BD511" />}
          >
            Edit
          </Button>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <div className="border-b-[0.5px] border-b-[#E5E5E5] py-2">
            <label className="text-[15px] font-medium text-black capitalize">
              Number of Physical Stores
            </label>
            <p className="text-[15px] text-kk-text mt-0.5">
              {data.physicalStores || "—"}
            </p>
          </div>

          <div className="border-b-[0.5px] border-b-[#E5E5E5] py-2">
            <label className="text-[15px] font-medium text-black capitalize">
              Store Locations
            </label>
            <div className="space-y-2 mt-1">
              {data.locations &&
              data.locations.length > 0 &&
              data.locations[0].address ? (
                data.locations.map((location, index) => (
                  <p key={index} className="text-[15px] text-kk-text">
                    {location.city ? `${getCityLabel(location.city)} — ` : ""}
                    {location.address}
                  </p>
                ))
              ) : (
                <p className="text-[15px] text-kk-text">—</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact - Step 3 */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-black">Contact</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onEdit(3)}
            className="text-kk-green"
            leftIcon={<PencilSimpleIcon size={16} color="#9BD511" />}
          >
            Edit
          </Button>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <div className="border-b-[0.5px] border-b-[#E5E5E5] py-2">
            <label className="text-[15px] font-medium text-black capitalize">
              Full Name
            </label>
            <p className="text-[15px] text-kk-text mt-0.5">
              {data.fullName || "—"}
            </p>
          </div>

          <div className="border-b-[0.5px] border-b-[#E5E5E5] py-2">
            <label className="text-[15px] font-medium text-black capitalize">
              Email
            </label>
            <p className="text-[15px] text-kk-text mt-0.5">
              {data.email || "—"}
            </p>
          </div>

          <div className="border-b-[0.5px] border-b-[#E5E5E5] py-2">
            <label className="text-[15px] font-medium text-black capitalize">
              Phone Number
            </label>
            <p className="text-[15px] text-kk-text mt-0.5">
              {data.phone || "—"}
            </p>
          </div>
        </div>
      </section>

      {/* Motivation - Step 4 */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-black">Motivation</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onEdit(4)}
            className="text-kk-green"
            leftIcon={<PencilSimpleIcon size={16} color="#9BD511" />}
          >
            Edit
          </Button>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
          <div className="border-b-[0.5px] border-b-[#E5E5E5] py-2">
            <label className="text-[15px] font-medium text-black">
              Why do you want to join Kara-Kata?
            </label>
            <p className="text-[15px] text-kk-text mt-1">
              {data.reason || "—"}
            </p>
          </div>

          <div>
            <label className="text-[15px] font-medium text-black capitalize">
              Website
            </label>
            <p className="text-[15px] text-kk-text mt-0.5">
              {data.website || "—"}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ReviewApp;
