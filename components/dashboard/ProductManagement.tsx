"use client";
import { useVendorStore } from "@/store/useVendorStore";
import {
  BellIcon,
  MagnifyingGlassIcon,
  PencilSimpleIcon,
  PlusIcon,
  TrashIcon,
} from "@phosphor-icons/react/dist/ssr";
import DashboardHeader from "./Header";
import { useState } from "react";
import ConfirmModal from "./ConfirmModal";
import { Product } from "@/types/vendorStore";
import { Button } from "../Button";
import { AddProductModal } from "./AddProductModal";
import { StockAlertModal } from "./StockAlertModal";
import { BulkUploadModal } from "./BulkUpload/BulkUploadModal";

export default function ProductsManagement() {
  const { products, deleteProduct } = useVendorStore();
  const [searchInput, setSearchInput] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [addProductModal, setAddProductModal] = useState(false);
  const [stockAlertModal, setStockAlertModal] = useState(false);
  const [bulkUploadModal, setBulkUploadModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchInput.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchInput.toLowerCase()),
  );

  return (
    <div className="bg-[#F9FAFB] w-full min-h-screen space-y-8 animate-in fade-in duration-500">
      <DashboardHeader
        title="Products Management"
        subtitle="Manage and track all your store products"
      />

      <div className="pt-2 pb-8 px-8 space-y-8">
        <div className="bg-white flex gap-4 p-6 rounded-md items-center">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search by product name or SKU..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full bg-gray-50/50 border-none rounded-xl py-4 pl-12 pr-4 text-sm outline-none focus:ring-1 focus:ring-kk-green"
            />
          </div>
          <div className="flex gap-3">
            <Button
              size="lg"
              leftIcon={<PlusIcon size={20} weight="bold" />}
              onClick={() => {
                setIsEditing(false);
                setAddProductModal(true);
              }}
            >
              Add Product
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-kk-green"
              onClick={() => setBulkUploadModal(true)}
            >
              Bulk Upload
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-md border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-8 py-5 text-sm font-medium text-[#171717]">
                  Product Name
                </th>
                <th className="px-6 py-5 text-sm font-medium text-[#171717]">
                  SKU
                </th>
                <th className="px-6 py-5 text-sm font-medium text-[#171717]">
                  Price
                </th>
                <th className="px-6 py-5 text-sm font-medium text-[#171717]">
                  Variants
                </th>
                <th className="px-6 py-5 text-sm font-medium text-[#171717]">
                  Status of Product
                </th>
                <th className="px-6 py-5 text-sm font-medium text-[#171717]">
                  Total Inventory
                </th>
                <th className="px-6 py-5 text-sm font-medium text-[#171717]">
                  Status of Stock
                </th>
                <th className="px-8 py-5 text-sm font-medium text-[#171717]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-gray-100/30 transition-colors"
                >
                  <td className="px-8 py-6">
                    <div className="space-y-0.5">
                      <p className="text-sm text-black">{product.name}</p>
                      <p className="text-sm text-[#A1A1A1]">
                        {product.description}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-6 text-sm text-[#171717]">
                    {product.sku}
                  </td>
                  <td className="px-6 py-6 text-sm text-[#171717]">
                    {product.price}
                  </td>
                  <td className="px-6 py-6 text-sm text-[#171717] font-medium">
                    {product.variants}
                  </td>
                  <td className="px-6 py-6 text-sm text-[#171717] font-medium flex items-center">
                    <p
                      className={`${product.productStatus === "Active" ? "bg-[#E9FFEF] text-[#409261]" : product.productStatus === "Pending" ? "bg-kk-gold/50" : "bg-kk-text"} w-2/4 p-1 rounded-2xl text-center`}
                    >
                      {product.productStatus}
                    </p>
                  </td>
                  <td className="px-6 py-6 text-sm text-[#171717] font-medium">
                    {product.inventory}
                  </td>
                  <td className="px-6 py-6 text-sm text-[#171717] font-medium flex items-center">
                    <p
                      className={`${product.stockStatus === "High" ? "bg-[#E9FFEF] text-[#409261]" : product.stockStatus === "Low" ? "bg-kk-gold/50" : product.stockStatus === "Unavailable" ? "bg-kk-text/50" : "bg-[#FF383C1F] text-[#FF383C]"} px-4 p-1 rounded-2xl text-center`}
                    >
                      {product.stockStatus === "High"
                        ? "High stock"
                        : product.stockStatus === "Low"
                          ? "Low Stock"
                          : product.stockStatus === "Out"
                            ? "Out of Stock"
                            : "Unavailable"}
                    </p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => {
                          setIsEditing(true);
                          setAddProductModal(true);
                        }}
                        className="text-gray-400 hover:text-gray-900"
                      >
                        <PencilSimpleIcon size={20} weight="bold" />
                      </button>
                      <button
                        className="text-gray-400 hover:text-gray-900"
                        onClick={() => setStockAlertModal(true)}
                      >
                        <BellIcon size={20} weight="bold" />
                      </button>
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="text-[#EC221F] hover:text-red-600"
                      >
                        <TrashIcon size={20} weight="bold" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        type="delete"
        title="Delete Product"
        subtitle="Are you sure you want to delete this product?"
        confirmText="Yes, Delete"
        onClose={() => setSelectedProduct(null)}
        onConfirm={() => {
          if (selectedProduct) {
            deleteProduct(selectedProduct.id);
            setSelectedProduct(null);
          }
        }}
        isOpen={!!selectedProduct}
      />

      <AddProductModal
        isOpen={addProductModal}
        onClose={() => setAddProductModal(false)}
        isEdit={isEditing}
      />
      <StockAlertModal
        isOpen={stockAlertModal}
        onClose={() => setStockAlertModal(false)}
      />
      <BulkUploadModal
        isOpen={bulkUploadModal}
        onClose={() => setBulkUploadModal(false)}
      />
    </div>
  );
}
