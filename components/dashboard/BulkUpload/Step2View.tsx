import {
  DownloadSimpleIcon,
  CheckCircleIcon,
  XCircleIcon,
  WarningIcon,
  TableIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  MagnifyingGlassIcon,
  CaretLeftIcon,
  CaretRightIcon,
} from "@phosphor-icons/react/dist/ssr";
import { StatCard } from "./StatCard";
import { Tab } from "./Tab";
import { TableRow } from "./TableRow";
import { FixErrorModal } from "./FixErrorModal";
import { useState } from "react";
import { ProductRow, Step } from "@/types/order";

type ValidationState = "success" | "warning" | "error" | null;

export function Step2View({
  validationState,
  setCurrentStep,
  onBack,
  parsedData,
  setParsedData,
  setHasErrors,
}: {
  validationState: ValidationState;
  setCurrentStep: React.Dispatch<React.SetStateAction<Step>>;
  onBack: () => void;
  parsedData?: ProductRow[];
  hasErrors: boolean;
  setParsedData: React.Dispatch<React.SetStateAction<ProductRow[]>>;
  setHasErrors: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [isFixErrorModalOpen, setIsFixErrorModalOpen] = useState(false);
  const [selectedErrorIndex, setSelectedErrorIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<
    "all" | "error" | "warning" | "valid"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [prevSearchQuery, setPrevSearchQuery] = useState(searchQuery);
  const [prevActiveTab, setPrevActiveTab] = useState(activeTab);

  const rows = parsedData || [];
  const errorRows = rows.filter((row) => (row._errors?.length ?? 0) > 0);
  const validRows = rows.filter(
    (row) =>
      (row._errors?.length ?? 0) === 0 && (row._warnings?.length ?? 0) === 0,
  );
  const warningRows = rows.filter(
    (row) =>
      (row._errors?.length ?? 0) === 0 && (row._warnings?.length ?? 0) > 0,
  );
  const selectedErrorRow = errorRows[selectedErrorIndex] ?? null;

  // useEffect(() => {
  //   setPage(1);
  // }, [searchQuery, activeTab]);

  if (prevSearchQuery !== searchQuery || prevActiveTab !== activeTab) {
    setPrevSearchQuery(searchQuery);
    setPrevActiveTab(activeTab);
    setPage(1);
  }

  // useEffect(() => {
  //   if (selectedErrorIndex >= errorRows.length) {
  //     setSelectedErrorIndex(Math.max(0, errorRows.length - 1));
  //   }
  // }, [errorRows.length, selectedErrorIndex]);

  const [prevErrorCount, setPrevErrorCount] = useState(errorRows.length);

  if (prevErrorCount !== errorRows.length) {
    setPrevErrorCount(errorRows.length);
    if (selectedErrorIndex >= errorRows.length) {
      setSelectedErrorIndex(Math.max(0, errorRows.length - 1));
    }
  }

  const validateRow = (row: ProductRow) => {
    const errors: string[] = [];
    const warnings: string[] = [];

    const basePrice = row["Base Price"] || "";
    if (
      basePrice.includes("$") ||
      isNaN(Number(basePrice.replace(/[^0-9.-]+/g, "")))
    ) {
      errors.push("Base Price must be a numeric value");
    }

    const imageUrl = row["Image URLs"] || "";
    if (!imageUrl.trim()) {
      errors.push("Image URL is required");
    } else if (
      !imageUrl.startsWith("http://") &&
      !imageUrl.startsWith("https://")
    ) {
      errors.push("Image URL must start with http:// or https://");
    }

    if (!row["Product Description"] || !row["Product Description"].trim()) {
      warnings.push("No product description provided");
    }

    const inventory = Number(row["Total Inventory"] || 0);
    if (inventory < 5) {
      warnings.push("Low inventory stock");
    }

    if (!row["Mark down Price"] || row["Mark down Price"].trim() === "") {
      warnings.push("No markdown/sale price provided");
    }

    return {
      ...row,
      _errors: errors,
      _warnings: warnings,
    };
  };

  const handleSaveRow = (updatedRow: ProductRow, moveToNext = false) => {
    const validatedRow = validateRow(updatedRow);
    const newRows = rows.map((row) =>
      row === selectedErrorRow ? validatedRow : row,
    );
    const newErrorRows = newRows.filter(
      (row) => (row._errors?.length ?? 0) > 0,
    );
    setParsedData(newRows);
    setHasErrors(newErrorRows.length > 0);
    if (newErrorRows.length === 0) {
      setSelectedErrorIndex(0);
      if (moveToNext) {
        setIsFixErrorModalOpen(false);
      }
      return;
    }
    if (moveToNext) {
      setSelectedErrorIndex((current) =>
        Math.min(current, newErrorRows.length - 1),
      );
    }
  };

  const openFixErrorModal = (row?: ProductRow) => {
    if (!row) {
      setSelectedErrorIndex(0);
      setIsFixErrorModalOpen(true);
      return;
    }

    const nextIndex = errorRows.findIndex(
      (item) =>
        item.SKU === row.SKU && item["Product Name"] === row["Product Name"],
    );

    if (nextIndex >= 0) {
      setSelectedErrorIndex(nextIndex);
      setIsFixErrorModalOpen(true);
    }
  };
  const closeFixErrorModal = () => {
    setIsFixErrorModalOpen(false);
  };
  const totalRows = rows.length;
  const isSuccess = validationState === "success";
  const isWarningState = validationState === "warning";
  const warningCount = warningRows.length;

  // Filter rows based on active tab
  let displayRows: ProductRow[] = [];
  if (activeTab === "all") {
    displayRows = rows;
  } else if (activeTab === "error") {
    displayRows = errorRows;
  } else if (activeTab === "warning") {
    displayRows = warningRows;
  } else if (activeTab === "valid") {
    displayRows = validRows;
  }

  const filteredRows = displayRows.filter((row) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      row["Product Name"]?.toLowerCase().includes(query) ||
      row.SKU?.toLowerCase().includes(query)
    );
  });

  const pageSize = 5;
  const pageCount = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const pagedRows = filteredRows.slice(startIndex, endIndex);

  const buildImageUrl = (row: ProductRow) => {
    const urls = row["Image URLs"]
      ?.split("|")
      .map((url) => url.trim())
      .filter(Boolean);
    return urls?.[0] || "";
  };

  // Export error rows as CSV
  const exportErrorFile = () => {
    if (errorRows.length === 0) {
      alert("No errors to export");
      return;
    }

    const headers = [
      ...Object.keys(errorRows[0]).filter((key) => !key.startsWith("_")),
      "Errors",
    ];
    const csv = [
      headers.join(","),
      ...errorRows.map((row) => {
        const rowValues = headers.map((header) => {
          if (header === "Errors") {
            const errorText = (row._errors || []).join("; ");
            return `"${errorText.replace(/"/g, '""')}"`;
          }
          const value = (row as Record<string, unknown>)[header];
          return typeof value === "string" &&
            (value.includes(",") || value.includes('"'))
            ? `"${value.replace(/"/g, '""')}"`
            : value;
        });
        return rowValues.join(",");
      }),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `error-products-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  };
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      {/* Alert Banner */}
      {isSuccess ? (
        <div className="bg-[#F0FDF4] border border-[#BCECC8] p-5 flex items-start gap-4">
          <div className="bg-[#12B76A] text-white rounded-full p-1 mt-0.5 shrink-0">
            <CheckCircleIcon size={20} weight="fill" />
          </div>
          <div>
            <h3 className="text-[15px] font-bold text-[#027A48] mb-1">
              All good!
            </h3>
            <p className="text-[13px] text-[#027A48]/80 font-medium">
              We validated all {totalRows} rows in your file, no error found.
              <br />
              You can continue to preview your products.
            </p>
          </div>
        </div>
      ) : isWarningState ? (
        <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <WarningIcon
              size={24}
              weight="fill"
              className="text-[#D97706] shrink-0 mt-0.5"
            />
            <div>
              <h3 className="text-[15px] font-bold text-[#92400E] mb-1">
                Warnings detected
              </h3>
              <p className="text-[13px] text-[#92400E]/80 font-medium">
                Some rows contain warnings but no blocking errors. <br />
                You can continue with valid products or review the warnings.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0 ml-10 md:ml-0">
            <button
              onClick={() => setCurrentStep(3)}
              className="bg-white border border-gray-200 text-black hover:bg-gray-50 px-4 py-2.5 rounded-[10px] font-bold text-[13px] transition-colors shadow-sm"
            >
              Continue with valid products
            </button>
            <button
              onClick={() => openFixErrorModal()}
              className="bg-[#A4D62E] hover:bg-[#96C920] text-black px-4 py-2.5 rounded-[10px] font-bold text-[13px] transition-colors"
            >
              Review warnings
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-[#FFFAEB] border border-[#FDEB82] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <WarningIcon
              size={24}
              weight="fill"
              className="text-[#F79009] shrink-0 mt-0.5"
            />
            <div>
              <h3 className="text-[15px] font-bold text-[#B54708] mb-1">
                Some rows need your attention
              </h3>
              <p className="text-[13px] text-[#B54708]/80 font-medium">
                Please fix the errors below to continue. <br />
                You can continue with the valid products
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0 ml-10 md:ml-0">
            <button
              onClick={() => setCurrentStep(3)}
              className="bg-white border border-gray-200 text-black hover:bg-gray-50 px-4 py-2.5 rounded-[10px] font-bold text-[13px] transition-colors shadow-sm"
            >
              Continue with valid products
            </button>
            <button
              onClick={() => openFixErrorModal()}
              className="bg-[#A4D62E] hover:bg-[#96C920] text-black px-4 py-2.5 rounded-[10px] font-bold text-[13px] transition-colors"
            >
              Fix errors
            </button>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div>
        <h3 className="text-[14px] font-bold text-black mb-3">
          Check your data
        </h3>
        <p className="text-[12px] text-gray-500 mb-4 font-medium">
          Review and fix any issues before importing
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            title="Valid Products"
            value={`${validRows.length}`}
            icon={<CheckCircleIcon size={24} className="text-[#12B76A]" />}
          />
          <StatCard
            title="Error Found"
            value={`${errorRows.length}`}
            icon={<XCircleIcon size={24} className="text-[#F04438]" />}
          />
          <StatCard
            title="Warnings"
            value={`${warningCount}`}
            icon={<WarningIcon size={24} className="text-[#F79009]" />}
          />
          <StatCard
            title="Total Rows"
            value={`${totalRows}`}
            icon={<TableIcon size={24} className="text-[#A4D62E]" />}
          />
        </div>
      </div>

      {/* Dynamic Content (Summary vs Table) */}
      <div className="bg-[#FAFAFA] border border-gray-100 rounded-[20px] p-6 overflow-hidden">
        {isSuccess ? (
          <div className="space-y-4">
            <h3 className="text-[14px] font-bold text-black mb-4">
              Validation Summary
            </h3>
            <ul className="space-y-5">
              {[
                "All required fields are filled",
                "Image URLs are valid and accessible",
                "Prices are valid",
                "Stock values are valid",
                "Category and variants are valid",
                "No duplicate SKUs",
              ].map((text, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between text-[13px] font-medium text-gray-600"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircleIcon
                      size={18}
                      weight="fill"
                      className="text-[#12B76A]"
                    />
                    {text}
                  </div>
                  <span className="text-gray-400">{totalRows} rows</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="-mx-6 -mt-6">
            {/* Tabs */}
            <div className="flex gap-6 px-6 pt-5 border-b border-gray-200">
              <Tab
                active={activeTab === "all"}
                label={`All (${totalRows} rows)`}
                onClick={() => setActiveTab("all")}
              />
              <Tab
                active={activeTab === "error"}
                label={`Error (${errorRows.length} rows)`}
                onClick={() => setActiveTab("error")}
              />
              <Tab
                active={activeTab === "warning"}
                label={`Warning (${warningCount} rows)`}
                onClick={() => setActiveTab("warning")}
              />
              <Tab
                active={activeTab === "valid"}
                label={`Valid (${validRows.length} rows)`}
                onClick={() => setActiveTab("valid")}
              />
            </div>

            {/* Toolbar */}
            <div className="p-4 px-6 flex items-center justify-between gap-4 border-b border-gray-100">
              <span className="text-[14px] font-bold text-black">
                Validation Details
              </span>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <MagnifyingGlassIcon
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by product name or SKU..."
                    className="bg-white border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-[13px] outline-none focus:ring-1 focus:ring-[#A4D62E] w-65"
                  />
                </div>
                <button
                  onClick={exportErrorFile}
                  disabled={errorRows.length === 0}
                  className="flex items-center gap-2 text-[#A4D62E] font-bold text-[13px] px-3 py-2 border border-[#E5F5C3] rounded-lg bg-[#FCFDF9] hover:bg-[#F4FBE4] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <DownloadSimpleIcon size={16} weight="bold" /> Download error
                  file
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 font-semibold">
                  <tr>
                    <th className="py-3 px-6 font-medium">Row</th>
                    <th className="py-3 px-6 font-medium">Product Name</th>
                    <th className="py-3 px-6 font-medium">Status</th>
                    <th className="py-3 px-6 font-medium">Issue</th>
                    <th className="py-3 px-6 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-black font-medium">
                  {pagedRows.length > 0 ? (
                    pagedRows.map((row, index) => {
                      const rowNumber = startIndex + index + 1;
                      const hasErrors = (row._errors?.length ?? 0) > 0;
                      const hasWarnings = (row._warnings?.length ?? 0) > 0;
                      const status = hasErrors
                        ? "error"
                        : hasWarnings
                          ? "warning"
                          : "valid";
                      const issue = hasErrors
                        ? row._errors?.join(" | ") || "--"
                        : hasWarnings
                          ? row._warnings?.join(" | ") || "--"
                          : "--";
                      return (
                        <TableRow
                          key={`${row.SKU}-${startIndex + index}`}
                          row={`${rowNumber}`}
                          img={buildImageUrl(row)}
                          noImg={!buildImageUrl(row)}
                          name={row["Product Name"]}
                          sku={row.SKU}
                          status={status}
                          issue={issue}
                          onClickFix={
                            hasErrors ? () => openFixErrorModal(row) : undefined
                          }
                        />
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-8 px-6 text-center text-gray-400"
                      >
                        No products in this category
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 text-[13px]">
              <span className="text-gray-500 font-medium">
                Show {startIndex + 1} to{" "}
                {Math.min(endIndex, filteredRows.length)} of{" "}
                {filteredRows.length} rows
              </span>
              <div className="flex items-center gap-1 text-gray-600 font-medium">
                <button
                  onClick={() => setPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
                <button
                  onClick={() => setPage(Math.min(pageCount, currentPage + 1))}
                  disabled={currentPage === pageCount}
                  className="w-7 h-7 flex items-center justify-center rounded hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <CaretRightIcon size={14} weight="bold" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Step 2 Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[14px] font-bold text-gray-600 hover:text-black transition-colors"
        >
          <ArrowLeftIcon size={16} weight="bold" /> Back
        </button>
        <button
          onClick={() => setCurrentStep(3)}
          disabled={validationState === "error"}
          className={`bg-[#A4D62E] hover:bg-[#96C920] text-black px-6 py-3.5 rounded-xl font-bold text-[14px] flex items-center gap-2 transition-colors ${
            validationState === "error"
              ? "opacity-50 cursor-not-allowed hover:bg-[#A4D62E]"
              : ""
          }`}
        >
          Continue to preview <ArrowRightIcon size={16} weight="bold" />
        </button>
      </div>

      <FixErrorModal
        isOpen={isFixErrorModalOpen}
        onClose={closeFixErrorModal}
        selectedRow={selectedErrorRow}
        // selectedErrorIndex={selectedErrorIndex}
        // errorCount={errorRows.length}
        onSave={handleSaveRow}
      />
    </div>
  );
}
