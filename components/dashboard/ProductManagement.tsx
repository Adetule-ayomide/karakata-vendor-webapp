"use client";
import { useEffect, useState } from "react";
import {
  BellIcon,
  MagnifyingGlassIcon,
  PencilSimpleIcon,
  PlusIcon,
  TrashIcon,
} from "@phosphor-icons/react/dist/ssr";
import DashboardHeader from "./Header";
import ConfirmModal from "./ConfirmModal";
import { Button } from "../Button";
import { AddProductModal } from "./AddProductModal";
import { StockAlertModal } from "./StockAlertModal";
import { BulkUploadModal } from "./BulkUpload/BulkUploadModal";
import {
  deleteVendorProductAction,
  getVendorProductsAction,
} from "@/lib/actions/vendor";
import type { VendorProductListItem } from "@/types/api";

const stockLabel = (inventory: number) => {
  if (inventory <= 0) return { text: "Out of Stock", className: "bg-[#FF383C1F] text-[#FF383C]" };
  if (inventory <= 10) return { text: "Low Stock", className: "bg-kk-gold/50" };
  return { text: "In Stock", className: "bg-[#E9FFEF] text-[#409261]" };
};

const productStatusStyle = (status: string) => {
  const s = status.toLowerCase();
  if (s === "published") return "bg-[#E9FFEF] text-[#409261]";
  if (s === "draft") return "bg-kk-gold/50";
  return "bg-[#F0F0F0] text-[#525252]";
};

export default function ProductsManagement() {
  const [products, setProducts] = useState<VendorProductListItem[]>([]);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState<{
    current_page: number;
    last_page: number;
  } | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [selectedProduct, setSelectedProduct] =
    useState<VendorProductListItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [addProductModal, setAddProductModal] = useState(false);
  const [stockAlertModal, setStockAlertModal] = useState(false);
  const [bulkUploadModal, setBulkUploadModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const loadProducts = () => {
    getVendorProductsAction(page).then((result) => {
      if (!result.ok) {
        setLoadError(result.message);
        return;
      }
      setProducts(result.data.data);
      setMeta(result.data.meta);
    });
  };

  useEffect(loadProducts, [page]);

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchInput.toLowerCase()) ||
      (product.sku ?? "").toLowerCase().includes(searchInput.toLowerCase()),
  );

  const totalPages = meta?.last_page ?? 1;

  return (
    <div className="bg-[#F9FAFB] w-full min-h-screen space-y-8 animate-in fade-in duration-500">
      <DashboardHeader
        title="Products Management"
        subtitle="Manage and track all your store products"
      />

      <div className="pt-2 pb-8 px-8 space-y-8">
        {loadError && (
          <p className="text-xs text-amber-600">
            Couldn&apos;t load products: {loadError}
          </p>
        )}
        {deleteError && (
          <p className="text-xs text-red-500">
            Couldn&apos;t delete product: {deleteError}
          </p>
        )}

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
                  Status
                </th>
                <th className="px-6 py-5 text-sm font-medium text-[#171717]">
                  Inventory
                </th>
                <th className="px-6 py-5 text-sm font-medium text-[#171717]">
                  Stock
                </th>
                <th className="px-8 py-5 text-sm font-medium text-[#171717]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-8 py-10 text-sm text-gray-400 text-center"
                  >
                    No products found.
                  </td>
                </tr>
              )}
              {filteredProducts.map((product) => {
                const stock = stockLabel(product.inventory);
                return (
                  <tr
                    key={product.id}
                    className="hover:bg-gray-100/30 transition-colors"
                  >
                    <td className="px-8 py-6">
                      <p className="text-sm text-black">{product.name}</p>
                    </td>
                    <td className="px-6 py-6 text-sm text-[#171717]">
                      {product.sku ?? "—"}
                    </td>
                    <td className="px-6 py-6 text-sm text-[#171717]">
                      ${product.price}
                    </td>
                    <td className="px-6 py-6 text-sm text-[#171717] font-medium">
                      {product.variants}
                    </td>
                    <td className="px-6 py-6 text-sm text-[#171717] font-medium flex items-center">
                      <p
                        className={`${productStatusStyle(product.status)} px-4 p-1 rounded-2xl text-center capitalize`}
                      >
                        {product.status}
                      </p>
                    </td>
                    <td className="px-6 py-6 text-sm text-[#171717] font-medium">
                      {product.inventory}
                    </td>
                    <td className="px-6 py-6 text-sm text-[#171717] font-medium flex items-center">
                      <p className={`${stock.className} px-4 p-1 rounded-2xl text-center`}>
                        {stock.text}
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
                );
              })}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-sm text-gray-500">
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>

      <ConfirmModal
        type="delete"
        title="Delete Product"
        subtitle="Are you sure you want to delete this product?"
        confirmText={isDeleting ? "Deleting..." : "Yes, Delete"}
        onClose={() => setSelectedProduct(null)}
        onConfirm={async () => {
          if (!selectedProduct) return;
          setIsDeleting(true);
          setDeleteError(null);
          const result = await deleteVendorProductAction(selectedProduct.id);
          setIsDeleting(false);
          if (!result.ok) {
            setDeleteError(result.message);
            return;
          }
          setSelectedProduct(null);
          loadProducts();
        }}
        isOpen={!!selectedProduct}
      />

      <AddProductModal
        isOpen={addProductModal}
        onClose={() => setAddProductModal(false)}
        isEdit={isEditing}
        onSuccess={loadProducts}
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
