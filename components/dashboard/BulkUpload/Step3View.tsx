"use client";
import { useState } from "react";
import {
  MagnifyingGlassIcon,
  DownloadSimpleIcon,
  CaretLeftIcon,
  CaretRightIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ProductRow } from "@/types/order";
import { PreviewProductRow } from "./PreviewProductRow";
import { CustomSelect } from "@/components/CustomSelect";

export function Step3View({
  onBack,
  onImport,
  validRows,
  onUpdateRow,
  onDeleteRow,
}: {
  onBack: () => void;
  onImport: () => void;
  validRows?: ProductRow[];
  onUpdateRow: (originalKey: string, updatedRow: ProductRow) => void;
  onDeleteRow: (originalKey: string) => void;
}) {
  const rows = validRows || [];
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filteredRows = rows.filter((row) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      row["Product Name"]?.toLowerCase().includes(query) ||
      row.SKU?.toLowerCase().includes(query)
    );
  });

  const pageCount = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const pagedRows = filteredRows.slice(startIndex, endIndex);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      {/* Top Controls */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative w-45 bg-white border border-gray-200 rounded-lg text-[13px] text-black font-medium outline-none appearance-none cursor-pointer">
            <CustomSelect
              options={[{ value: "all", label: "All Products" }]}
              value="all"
              onChange={() => {}}
              className="bg-white"
            />
          </div>

          <div className="relative flex-1 max-w-[320px]">
            <MagnifyingGlassIcon
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search by product name or SKU..."
              className="w-full bg-white border border-gray-200 rounded-lg pl-9 pr-4 py-2.5 text-[13px] outline-none focus:border-[#A4D62E] placeholder:text-gray-400"
            />
          </div>
        </div>

        <button className="flex items-center gap-2 text-[#A4D62E] font-bold text-[13px] px-4 py-2.5 border border-[#E5F5C3] rounded-lg bg-[#FCFDF9] hover:bg-[#F4FBE4] transition-colors shrink-0">
          <DownloadSimpleIcon size={16} weight="bold" /> Export Preview
        </button>
      </div>

      {/* Accordion List Container */}
      <div className="border border-gray-100 rounded-[20px] bg-white overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
        <div className="p-5 border-b border-gray-100">
          <h3 className="text-[14px] font-bold text-black">Preview Products</h3>
          <p className="text-[12px] text-gray-500 font-medium">
            Review your products before importing
          </p>
        </div>

        <div className="divide-y divide-gray-100">
          {pagedRows.length > 0 ? (
            pagedRows.map((row, index) => {
              const originalKey = `${row.SKU}-${row["Product Name"]}`;
              return (
                <PreviewProductRow
                  key={`${originalKey}-${startIndex + index}`}
                  row={row}
                  defaultExpanded={index === 0}
                  onSave={(key, updatedRow) => onUpdateRow(key, updatedRow)}
                  onDelete={(key) => onDeleteRow(key)}
                />
              );
            })
          ) : (
            <div className="p-10 text-center text-gray-500">
              No products available for preview. Upload a CSV file first.
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#FAFAFA] text-[13px]">
          <span className="text-gray-500 font-medium">
            Show {startIndex + 1} to {Math.min(endIndex, filteredRows.length)}{" "}
            of {filteredRows.length} rows
          </span>
          <div className="flex items-center gap-1 text-gray-600 font-medium">
            <button
              onClick={() => setPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CaretLeftIcon size={14} weight="bold" />
            </button>
            {Array.from({ length: pageCount }, (_, idx) => (
              <button
                key={idx}
                onClick={() => setPage(idx + 1)}
                className={`w-7 h-7 flex items-center justify-center rounded transition-colors ${
                  currentPage === idx + 1
                    ? "border border-[#A4D62E] text-[#A4D62E] font-bold bg-[#FAFCF3]"
                    : "hover:bg-gray-200"
                }`}
              >
                {idx + 1}
              </button>
            ))}
            <button
              onClick={() => setPage(Math.min(pageCount, currentPage + 1))}
              disabled={currentPage === pageCount}
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CaretRightIcon size={14} weight="bold" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[14px] font-bold text-gray-600 hover:text-black transition-colors"
        >
          <ArrowLeftIcon size={16} weight="bold" /> Back
        </button>
        <button
          onClick={onImport}
          className="bg-[#A4D62E] hover:bg-[#96C920] text-black px-6 py-3.5 rounded-xl font-bold text-[14px] flex items-center gap-2 transition-colors shadow-md"
        >
          Import products <ArrowRightIcon size={16} weight="bold" />
        </button>
      </div>
    </div>
  );
}
