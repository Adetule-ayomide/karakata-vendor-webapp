"use client";
import { useState } from "react";
import {
  ArrowLeftIcon,
  ListIcon,
  CaretRightIcon,
  CheckCircleIcon,
  MapPinIcon,
  AirplaneTiltIcon,
  StarIcon,
  MinusIcon,
  PlusIcon,
  ShoppingCartIcon,
} from "@phosphor-icons/react/dist/ssr";
import { CustomSelect } from "../CustomSelect";

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PreviewProductModal({ isOpen, onClose }: PreviewModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedArea, setSelectedArea] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 sm:p-6 animate-in fade-in duration-200">
      {/* Modal Container */}
      <div className="bg-white rounded-4xl w-full max-w-275 max-h-[95vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="px-10 pt-10 pb-6 shrink-0">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-[13px] font-bold text-gray-500 hover:text-black mb-6 transition-colors tracking-tight"
          >
            <ArrowLeftIcon size={14} weight="bold" /> Back to Add Product
          </button>
          <h2 className="text-[36px] font-bold text-black mb-2 tracking-tight">
            Your Product, Buyer&apos;s View
          </h2>
          <p className="text-gray-600 text-[17px]">
            See your product exactly as buyers will. Make sure everything looks
            right before you submit for review.
          </p>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-10 pb-10">
          {/* Breadcrumb Row */}
          <div className="flex items-center gap-4 mb-6">
            <button className="bg-kk-green hover:bg-[#7bc22b] transition-colors text-black px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold">
              <ListIcon size={16} weight="bold" /> All
            </button>
            <div className="flex items-center gap-2 text-[13px] text-gray-400 font-medium tracking-tight">
              <span>Fashion Clothes</span>
              <CaretRightIcon size={12} weight="bold" />
              <span>Dresses</span>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Column (Product Preview) */}
            <div className="flex-1 space-y-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-[45%] aspect-4/5 bg-[#F2F2F2] rounded-3xl overflow-hidden relative border border-gray-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?q=80&w=800&auto=format&fit=crop"
                    alt="Product preview"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="w-full md:w-[55%] bg-white border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] rounded-3xl p-6 flex flex-col">
                  {/* Vendor Info */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-[#FAFFE6] text-kk-green flex items-center justify-center text-sm font-bold">
                      NT
                    </div>
                    <div>
                      <h4 className="text-[14px] font-bold text-black flex items-center gap-1.5">
                        Nova Tech Worldwide
                        <CheckCircleIcon
                          size={16}
                          weight="fill"
                          className="text-kk-green"
                        />
                      </h4>
                      <p className="text-[12px] text-gray-400 font-medium">
                        Verified Vendor
                      </p>
                    </div>
                  </div>

                  {/* Delivery Stats */}
                  <div className="space-y-3 mb-6 border-b border-gray-100 pb-6">
                    <div className="flex items-center gap-2 text-[13px] font-medium text-kk-green">
                      <MapPinIcon size={16} weight="fill" />
                      Delivery to Lagos in stock
                    </div>
                    <div className="flex items-center gap-2 text-[13px] font-medium text-black">
                      <AirplaneTiltIcon size={16} weight="fill" />
                      Shipping Delivery for $2.00 to LEKKI/AJAH
                    </div>
                  </div>

                  {/* Price & Rating */}
                  <div className="mb-6">
                    <h3 className="text-[40px] font-bold text-black leading-none mb-2">
                      $120
                    </h3>
                    <div className="flex items-center gap-1.5">
                      <div className="flex text-[#FFB800]">
                        {[...Array(5)].map((_, i) => (
                          <StarIcon key={i} size={14} weight="fill" />
                        ))}
                      </div>
                      <span className="text-[13px] text-gray-500 font-medium ml-1">
                        <strong className="text-black">4.5</strong> (120
                        reviews)
                      </span>
                    </div>
                  </div>

                  <div className="flex-1"></div>

                  {/* Quantity */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center gap-4 border border-gray-200 rounded-full px-4 py-2">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="text-kk-green hover:opacity-70 transition-opacity"
                      >
                        <MinusIcon size={14} weight="bold" />
                      </button>
                      <span className="text-[15px] font-bold text-black min-w-5 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="text-kk-green hover:opacity-70 transition-opacity"
                      >
                        <PlusIcon size={14} weight="bold" />
                      </button>
                    </div>
                    <span className="text-[13px] font-semibold text-black tracking-tight">
                      {quantity} item(s) added!
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center gap-3">
                    <button className="flex-1 bg-kk-green hover:bg-[#7bc22b] transition-colors text-black rounded-xl py-3.5 flex items-center justify-center gap-2 font-bold text-[14px]">
                      <ShoppingCartIcon size={18} weight="bold" />
                      Add To Cart
                    </button>
                    <button className="flex-1 bg-white border border-kk-green text-kk-green hover:bg-kk-green/5 transition-colors rounded-xl py-3.5 flex items-center justify-center gap-2 font-bold text-[14px]">
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>

              {/* Description Card */}
              <div className="bg-[#FAFAFA] rounded-3xl p-8 border border-gray-100">
                <h3 className="text-[18px] font-bold text-black mb-3">
                  Description
                </h3>
                <p className="text-[14px] text-gray-500 leading-relaxed">
                  A bold, structured blazer dress that blends sharp tailoring
                  with effortless elegance. Perfect for making a statement at
                  work or after-hours events. Crafted from a premium wool-blend
                  fabric, it features a classic double-breasted button front,
                  sharp lapels, and a tailored silhouette that flatters every
                  figure.
                </p>
              </div>
            </div>

            {/* Right Column (Location & Specs) */}
            <div className="w-full lg:w-[320px] shrink-0 space-y-6">
              {/* Location & Delivery Card */}
              <div className="bg-white border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] rounded-3xl p-6">
                <h3 className="text-[16px] font-bold text-black mb-5">
                  Location & Delivery
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="relative">
                    <CustomSelect
                      options={[
                        { value: "lagos", label: "Lagos" },
                        { value: "abuja", label: "Abuja" },
                      ]}
                      value={selectedLocation}
                      onChange={setSelectedLocation}
                      className="bg-white"
                    />
                  </div>

                  <div className="relative">
                    <CustomSelect
                      options={[
                        {
                          value: "lekki-ajah",
                          label: "Lekki-Ajah (Sangotedo)",
                        },
                        { value: "ikeja", label: "Ikeja" },
                      ]}
                      value={selectedArea}
                      onChange={setSelectedArea}
                      className="bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3 text-[13px] text-black font-medium">
                      <div className="text-kk-green">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="1" y="3" width="15" height="13"></rect>
                          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                          <circle cx="5.5" cy="18.5" r="2.5"></circle>
                          <circle cx="18.5" cy="18.5" r="2.5"></circle>
                        </svg>
                      </div>
                      Delivery Time
                    </div>
                    <button className="text-[12px] font-bold text-kk-green flex items-center gap-1 hover:underline">
                      View Details <CaretRightIcon size={12} weight="bold" />
                    </button>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3 text-[13px] text-black font-medium">
                      <MapPinIcon size={20} className="text-kk-green" />
                      Shipping Delivery
                    </div>
                    <span className="text-[12px] font-semibold text-black text-right">
                      to LEKKI-AJAH
                    </span>
                  </div>
                </div>
              </div>

              {/* Specification Card */}
              <div className="bg-[#FAFAFA] border border-gray-100 rounded-3xl p-6">
                <h3 className="text-[16px] font-bold text-black mb-5">
                  Specification
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[13px]">
                    <span className="text-gray-500">Color</span>
                    <span className="text-black font-semibold">Red</span>
                  </div>
                  <div className="flex justify-between items-center text-[13px]">
                    <span className="text-gray-500">Weight</span>
                    <span className="text-black font-semibold">1kg</span>
                  </div>
                  <div className="flex justify-between items-center text-[13px]">
                    <span className="text-gray-500">SKU</span>
                    <span className="text-black font-semibold uppercase">
                      SKU-001
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-10 pt-6 border-t border-gray-100 flex items-center gap-4">
            <button className="bg-kk-green hover:bg-[#7bc22b] transition-colors text-black px-8 py-3.5 rounded-xl font-bold text-[14px]">
              Submit for Review
            </button>
            <button
              onClick={onClose}
              className="text-black hover:text-gray-600 px-4 py-3.5 rounded-xl font-bold text-[14px] transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
