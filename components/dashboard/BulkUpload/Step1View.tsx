import {
  FileCsvIcon,
  DownloadSimpleIcon,
  InfoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { UploadBox } from "../../setup/UploadBox";
import { ProductRow, Step } from "@/types/order";
import Papa from "papaparse";
import { buildVariants } from "@/app/utils/variant";

export function Step1View({
  setStep,
  setHasErrors,
  onSimulateUpload,
  setParsedData,
}: {
  setStep: React.Dispatch<React.SetStateAction<Step>>;
  setHasErrors: React.Dispatch<React.SetStateAction<boolean>>;
  onSimulateUpload: (state: "success" | "error") => void;
  setParsedData?: React.Dispatch<React.SetStateAction<ProductRow[]>>;
}) {
  const validateData = (data: ProductRow[]): ProductRow[] => {
    let errorFound = false;

    const validatedData = data.map((row) => {
      const errors: string[] = [];
      const warnings: string[] = [];

      // Price Validation (Check for currency symbols instead of raw numbers)
      const basePrice = String(row["Base Price"] || "");
      if (
        basePrice.includes("$") ||
        isNaN(Number(basePrice.replace(/[^0-9.-]+/g, "")))
      ) {
        errors.push("Base Price must be a numeric value");
      }

      // Image URL Validation (Must exist and have proper protocol)
      const imageUrl = String(row["Image URLs"] || "");
      if (!imageUrl.trim()) {
        errors.push("Image URL is required");
      } else if (
        !imageUrl.startsWith("http://") &&
        !imageUrl.startsWith("https://")
      ) {
        errors.push("Image URL must start with http:// or https://");
      }

      // Warning: Missing description
      const desc = String(row["Product Description"] || "");
      if (!desc.trim()) {
        warnings.push("No product description provided");
      }

      // Warning: Low inventory
      const inventory = Number(row["Total Inventory"] || 0);
      if (inventory < 5) {
        warnings.push("Low inventory stock");
      }

      // Warning: Missing markdown price
      const markdownPrice = String(row["Mark down Price"] || "");
      if (!markdownPrice.trim()) {
        warnings.push("No markdown/sale price provided");
      }

      if (errors.length > 0) errorFound = true;

      return {
        ...row,
        _errors: errors,
        _warnings: warnings,
      } as unknown as ProductRow;
    });

    setHasErrors(errorFound);
    return validatedData;
  };

  // CSV Parser
  const handleFileUpload = (file: File) => {
    if (!file || file.type !== "text/csv") {
      alert("Please upload a valid CSV file.");
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,

      complete: (results) => {
        // variant combinations build
        const normalizedRows = (results.data as Record<string, string>[]).map(
          (row) => {
            const variants = buildVariants(row as unknown as ProductRow);

            return {
              ...row,

              // Save generated variants
              _variants: variants,

              // Rebuild variant columns from combinations
              "Variant Prices": variants.map((v) => v.basePrice).join("|"),

              "Variant Markdowns": variants
                .map((v) => v.markdownPrice)
                .join("|"),

              "Variant Stocks": variants.map((v) => v.stock).join("|"),

              "Variant SKUs": variants.map((v) => v.sku).join("|"),
            } as unknown as ProductRow;
          },
        );

        // Validate normalized data
        const validated = validateData(normalizedRows);

        if (setParsedData) {
          setParsedData(validated);
        }

        setStep(2);
      },

      error: (error: Error) => {
        console.error("Error parsing CSV:", error);
        alert("Failed to read the file.");
      },
    });
  };
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      {/* Template Download Section */}
      <div className="bg-[#FAFAFA] border border-gray-100 rounded-[20px] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 shrink-0 bg-white shadow-sm border border-gray-100 rounded-full flex items-center justify-center text-[#A4D62E]">
            <FileCsvIcon size={20} weight="fill" />
          </div>
          <div>
            <h3 className="text-[15px] font-bold text-black mb-1">
              Start with our template
            </h3>
            <p className="text-[13px] text-gray-500 font-medium">
              Use our template to format your products correctly. You can open
              it in Excel or Google Sheets.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button className="bg-[#A4D62E] hover:bg-[#96C920] text-black px-4 py-2.5 rounded-[10px] font-bold text-[13px] flex items-center gap-2 transition-colors">
            <DownloadSimpleIcon size={16} weight="bold" /> Download CSV template
          </button>
          <button className="bg-white border border-[#A4D62E] text-[#8ab623] hover:bg-[#f8fced] px-4 py-2.5 rounded-[10px] font-bold text-[13px] transition-colors">
            View Sample file
          </button>
        </div>
      </div>

      {/* Upload Area */}
      <div className="bg-[#FAFAFA] border border-gray-100 rounded-[20px] p-8 flex flex-col items-center justify-center text-center">
        <div className="space-y-2">
          <h3 className="text-[18px] font-bold text-black">Upload File</h3>
          <p className="text-[13px] text-gray-500 font-medium leading-relaxed">
            Support for large inventory files upto 50MB. <br />
            Make sure your file is in .CSV format.
          </p>
        </div>

        <div className="w-full">
          <UploadBox
            label=""
            subtext=""
            allowMultiple={false}
            showHeader={false}
            csvFile={true}
            handleFileUpload={handleFileUpload}
          />
        </div>

        {/* DEMO ACTION BUTTONS - FOR TESTING */}
        <div className="mt-8 flex gap-3 opacity-60 hover:opacity-100 transition-opacity bg-gray-100 p-2 rounded-xl">
          <p className="text-xs font-bold text-gray-500 self-center px-2">
            DEV TEST:
          </p>
          <button
            onClick={() => onSimulateUpload("success")}
            className="text-xs bg-white border px-3 py-1.5 rounded-lg shadow-sm hover:bg-gray-50"
          >
            Upload Clean CSV
          </button>
          <button
            onClick={() => onSimulateUpload("error")}
            className="text-xs bg-white border px-3 py-1.5 rounded-lg shadow-sm hover:bg-gray-50"
          >
            Upload Errored CSV
          </button>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-white border border-gray-100 rounded-[20px] p-6 flex items-start gap-4">
        <InfoIcon size={20} className="text-gray-400 shrink-0 mt-0.5" />
        <div className="space-y-3">
          <h3 className="text-[14px] font-bold text-black">
            Helpful Instructions
          </h3>
          <ul className="list-disc pl-5 space-y-2.5 text-[13px] text-gray-500 font-medium marker:text-gray-300">
            <li>
              Fill product details in the template before uploading to ensure
              all fields are captured
            </li>
            <li>Do not change column headers</li>
            <li>
              Use &quot;|&quot; to separate variant values (e.g., S|M|L for
              sizes)
            </li>
            <li>
              Ensure all required fields are filled: Product Name, Price, Stock
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
