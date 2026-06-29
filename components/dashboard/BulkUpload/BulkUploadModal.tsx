"use client";
import { useState } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr";
import { Step1View } from "./Step1View";
import { Step2View } from "./Step2View";
import { Step3View } from "./Step3View";
import { Step4View } from "./Step4View";
import { ProductRow, Step } from "@/types/order";

interface BulkUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ValidationState = "success" | "error" | "warning" | null;

export function BulkUploadModal({ isOpen, onClose }: BulkUploadModalProps) {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [hasErrors, setHasErrors] = useState(false);
  const [parsedData, setParsedData] = useState<ProductRow[]>([]);

  // derive validation state from parsed data / errors
  const hasWarnings = parsedData.some(
    (row) =>
      (row._errors?.length ?? 0) === 0 &&
      (row._warnings?.length ?? 0) > 0,
  );

  const validationState: ValidationState = hasErrors
    ? "error"
    : hasWarnings
      ? "warning"
      : parsedData.length > 0
        ? "success"
        : null;

  const validRows = parsedData.filter(
    (row) =>
      (row._errors?.length ?? 0) === 0 &&
      (row._warnings?.length ?? 0) === 0,
  );

  const errorRows = parsedData.filter((row) => (row._errors?.length ?? 0) > 0);

  const updateParsedRow = (originalKey: string, updatedRow: ProductRow) => {
    setParsedData((prev) =>
      prev.map((row) =>
        `${row.SKU}-${row["Product Name"]}` === originalKey ? updatedRow : row,
      ),
    );
  };

  const deleteParsedRow = (originalKey: string) => {
    setParsedData((prev) =>
      prev.filter((row) => `${row.SKU}-${row["Product Name"]}` !== originalKey),
    );
  };

  const uploadMoreProducts = () => {
    setCurrentStep(1);
    setParsedData([]);
    setHasErrors(false);
  };

  if (!isOpen) return null;

  const handleSimulateUpload = (state: "success" | "error") => {
    const fakeData: ProductRow[] = [
      {
        "Product Name": "Sample 1",
        "Product Description": "An example product.",
        Category: "Fashion & Apparel",
        SKU: "SAMPLE-001",
        "Base Price": "10.00",
        "Mark down Price": "8.00",
        "Total Inventory": "5",
        "Image URLs":
          "https://images.unsplash.com/photo-1542272604-787c3835535d",
        "Variant Sizes": "S|M|L",
        "Variant Colors": "Black|White",
      },
      {
        "Product Name": "Sample 2",
        "Product Description": "Another sample product.",
        Category: "Fashion & Apparel",
        SKU: "SAMPLE-002",
        "Base Price": "20.00",
        "Mark down Price": "18.00",
        "Total Inventory": "10",
        "Image URLs":
          "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6",
        "Variant Sizes": "M|L",
        "Variant Colors": "Blue|Green",
      },
    ] as ProductRow[];

    if (state === "success") {
      setParsedData(fakeData);
      setHasErrors(false);
    } else {
      setParsedData(
        fakeData.map((row, index) => ({
          ...row,
          _errors:
            index === 0
              ? ["Invalid image URL"]
              : ["Base Price must be a numeric value"],
        })),
      );
      setHasErrors(true);
    }

    setCurrentStep(2);
  };

  const steps = [
    { num: 1, label: "Upload file" },
    { num: 2, label: "Validate Data" },
    { num: 3, label: "Preview Products" },
    { num: 4, label: "Import Complete" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 animate-in fade-in duration-200">
      {/* Modal Container */}
      <div className="bg-[#F6F7F9] sm:bg-transparent sm:pointer-events-none w-full max-w-212.5 max-h-[95vh] flex flex-col justify-center items-center">
        <div className="bg-white rounded-3xl w-full max-h-full flex flex-col shadow-2xl overflow-hidden pointer-events-auto animate-in zoom-in-95 duration-300">
          {/* Header */}
          <div className="px-8 pt-8 pb-6 shrink-0 relative border-b border-gray-100">
            <div className="pr-8 space-y-1.5">
              <h2 className="text-[20px] font-bold text-black tracking-tight">
                Upload your products in bulk
              </h2>
              <p className="text-[13px] text-gray-500 font-medium">
                Import multiple products at once using our CSV template
              </p>
            </div>
            <button
              onClick={onClose}
              className="absolute top-8 right-8 text-gray-400 hover:text-black transition-colors rounded-full p-1 hover:bg-gray-100"
            >
              <XIcon size={20} weight="bold" />
            </button>

            {/* Stepper */}
            <div className="flex items-center justify-between w-full max-w-150 mt-8 mx-auto relative">
              {/* Connecting Lines */}
              <div className="absolute top-4 left-[10%] right-[10%] h-px bg-gray-200 -z-10">
                <div
                  className="h-full bg-[#A4D62E] transition-all duration-300"
                  style={{
                    width:
                      currentStep === 1
                        ? "0%"
                        : currentStep === 2
                          ? "33%"
                          : currentStep === 3
                            ? "66%"
                            : "100%",
                  }}
                ></div>
              </div>

              {steps.map((step) => {
                const isActive = currentStep === step.num;
                const isCompleted = currentStep > step.num;
                return (
                  <div
                    key={step.num}
                    className="flex flex-col items-center gap-2 bg-white px-2"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold transition-colors ${
                        isActive || isCompleted
                          ? "bg-[#A4D62E] text-black"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {step.num}
                    </div>
                    <span
                      className={`text-[12px] font-medium ${
                        isActive ? "text-black font-bold" : "text-gray-400"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
            {currentStep === 1 && (
              <Step1View
                setStep={setCurrentStep}
                onSimulateUpload={handleSimulateUpload}
                setHasErrors={setHasErrors}
                setParsedData={setParsedData}
              />
            )}
            {currentStep === 2 && (
              <Step2View
                validationState={validationState}
                onBack={() => setCurrentStep(1)}
                setCurrentStep={setCurrentStep}
                parsedData={parsedData}
                hasErrors={hasErrors}
                setParsedData={setParsedData}
                setHasErrors={setHasErrors}
              />
            )}
            {currentStep === 3 && (
              <Step3View
                onBack={() => setCurrentStep(2)}
                onImport={() => setCurrentStep(4)}
                validRows={validRows}
                onUpdateRow={updateParsedRow}
                onDeleteRow={deleteParsedRow}
              />
            )}

            {currentStep === 4 && (
              <Step4View
                submittedCount={validRows.length}
                errorCount={errorRows.length}
                onUploadMore={uploadMoreProducts}
                onClose={onClose}
              />
            )}
          </div>

          {/* Footer Context */}
          <div className="px-8 pb-6 pt-2 shrink-0 bg-white">
            <p className="text-[13px] text-gray-400 font-medium">
              Need help? Check out our{" "}
              <a href="#" className="text-[#A4D62E] hover:underline">
                documentation
              </a>{" "}
              or{" "}
              <a href="#" className="text-[#A4D62E] hover:underline">
                contact support
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
