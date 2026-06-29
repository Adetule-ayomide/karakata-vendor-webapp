import { UploadBox } from "@/components/setup/UploadBox";
import React from "react";

function DashboardProfile() {
  return (
    <div className="w-full max-w-7xl space-y-6">
      {/* Section: Store Information */}
      <div className="bg-white rounded-3xl border border-gray-100 p-8 space-y-6">
        <h3 className="text-lg font-medium text-black">Store Information</h3>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[13px] font-medium text-kk-text">
              Account Holder Name
            </label>
            <input
              type="text"
              defaultValue="Blitz Store"
              className="w-full bg-[#FAFAFA] border-none rounded-xl p-4 text-sm outline-none focus:ring-2 text-black ring-kk-green"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[13px] font-medium text-[]">
              Store Description
            </label>
            <input
              type="text"
              defaultValue="Best African Couture"
              className="w-full bg-[#FAFAFA] border-none rounded-xl p-4 text-sm outline-none focus:ring-2 text-black ring-kk-green"
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-[]">Email</label>
              <input
                type="email"
                defaultValue="Blitz@gmail.com"
                className="w-full bg-[#FAFAFA] border-none rounded-xl p-4 text-sm outline-none focus:ring-2 text-black ring-kk-green"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-[]">Phone</label>
              <input
                type="text"
                defaultValue="234 1234 5678"
                className="w-full bg-[#FAFAFA] border-none rounded-xl p-4 text-sm outline-none focus:ring-2 text-black ring-kk-green"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[13px] font-medium text-[]">Address</label>
            <input
              type="text"
              defaultValue="123 Main Street, Suite 100, San Francisco, CA 94102"
              className="w-full bg-[#FAFAFA] border-none rounded-xl p-4 text-sm outline-none focus:ring-2 text-black ring-kk-green"
            />
          </div>
        </div>
      </div>

      {/* Section: Store Logo Upload */}
      <div className="bg-white rounded-3xl border border-gray-100 p-8 space-y-4">
        <UploadBox
          label="Store Logo"
          subtext="Upload your store's logo to personalize your brand."
        />
      </div>

      {/* Section: Store Banner Upload */}
      <div className="bg-white rounded-3xl border border-gray-100 p-8 space-y-4">
        <UploadBox
          label="Store Banner"
          subtext="Upload your store's banner to showcase your brand."
        />
      </div>

      {/* Section: Store Policies */}
      <div className="bg-white rounded-3xl border border-gray-100 p-8 space-y-6">
        <div>
          <h3 className="text-lg font-medium text-black">Store Policies</h3>
          <p className="text-sm text-[#404040]">
            Let customers know your terms for delivery, pickup times, and
            refunds.
          </p>
        </div>
        <textarea
          rows={4}
          defaultValue="We accept returns within 7 days of purchase with original receipt."
          className="w-full bg-[#FAFAFA] border-none rounded-2xl p-5 text-sm focus:ring-1 focus:ring-kk-green resize-none outline-none"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-8 pt-4">
        <button className="bg-[#B2E12F] hover:bg-[#a1cc2a] text-black px-12 py-4 rounded-xl font-bold text-sm transition-all">
          Save Changes
        </button>
        <button className="text-sm font-bold text-black hover:text-gray-600 transition-colors">
          Cancel
        </button>
      </div>
    </div>
  );
}

export default DashboardProfile;
