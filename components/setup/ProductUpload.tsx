"use client";
import { useState } from "react";
import { useSetupStore } from "@/store/useSetupStore";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import { CustomSelect } from "../CustomSelect";
import { UploadBox } from "./UploadBox";
import { Button } from "../Button";
import { PreviewProductModal } from "./PreviewProductModal";
import VariantOptions from "./VariantOptions";
import VariantOverview from "./VariantOverview";
import { useRouter } from "next/navigation";

export default function ProductUpload() {
  const router = useRouter();
  const { products, updateProducts, setActiveTab, getCompletionMetrics } =
    useSetupStore();
  const metrics = getCompletionMetrics();
  const [previewOpen, setPreviewOpen] = useState(false);

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (metrics.products / 100) * circumference;

  const productCategory = [
    { label: "Grocery", value: "grocery" },
    { label: "Fashion & Apparel", value: "fashion" },
    { label: "Home and Lifestyle", value: "home-lifestyle" },
    { label: "Beauty and Wellness", value: "beauty" },
    { label: "Culture", value: "culture" },
    { label: "Deals and Gifts", value: "deals" },
  ];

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

  // Submission handler to package the multi-screen payload for review
  const handleSubmitForAdminReview = () => {
    const completeSnapshot = useSetupStore.getState();

    console.log("=========================================");
    console.log("SUBMITTING COMPLETE VENDOR PROFILE TO ADMIN");
    console.log("=========================================");
    console.log("Business Profile Context Data:", completeSnapshot.profile);
    console.log(
      "Identity & Tax Document Verification:",
      completeSnapshot.verification,
    );
    console.log(
      "Logistics & Pickup Availability Settings:",
      completeSnapshot.pickup,
    );
    console.log(
      "First Injected Catalog Product Item:",
      completeSnapshot.products,
    );
    console.log(
      "Metrics Evaluation Checkboard:",
      completeSnapshot.getCompletionMetrics(),
    );

    router.replace("../../app-submitted");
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
              setVariantInputByVariant={() => {}}
              variantInputByVariant={{}}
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

        <div className="flex items-center gap-6 pt-4">
          <Button
            onClick={handleSubmitForAdminReview}
            className="w-[2/4} md:w-50"
          >
            Submit for review
          </Button>
          <Button
            variant="outline"
            className="w-[2/4] md:w-50 text-kk-green"
            onClick={() => setPreviewOpen(true)}
          >
            Preview Product
          </Button>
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
