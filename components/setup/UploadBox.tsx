"use client";
import Image from "next/image";
import { useState, useRef } from "react";
import { XIcon, PlusIcon } from "@phosphor-icons/react/dist/ssr";

interface UploadBoxProps {
  label: string;
  subtext: string;
  showHeader?: boolean;
  allowMultiple?: boolean;
  csvFile?: boolean;
  handleFileUpload?: (file: File) => void;
  value?: string | string[] | null;
  onChange?: (value: string | string[] | null) => void;
}

export const UploadBox = ({
  label,
  subtext,
  showHeader = true,
  allowMultiple = false,
  csvFile = false,
  handleFileUpload,
  value,
  onChange,
}: UploadBoxProps) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const itemsPreview: string[] = allowMultiple
    ? Array.isArray(value)
      ? value
      : []
    : typeof value === "string" && value
      ? [value]
      : [];

  const showErrorModal = (message: string) => {
    setModalMessage(message);
    setIsModalOpen(true);
  };

  const validateFile = (file: File) => {
    if (csvFile) {
      const maxSize = 50 * 1024 * 1024;
      if (file.type !== "text/csv" && !file.name.endsWith(".csv")) {
        showErrorModal("Please upload a valid CSV file.");
        return false;
      }
      if (file.size > maxSize) {
        showErrorModal("CSV file must be less than 50MB.");
        return false;
      }
      return true;
    }

    const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];
    const maxSize = 2 * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {
      showErrorModal("Only PNG and JPG files are allowed.");
      return false;
    }
    if (file.size > maxSize) {
      showErrorModal("File size must be less than 2MB.");
      return false;
    }
    return true;
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFiles = async (files: FileList) => {
    const fileArray = Array.from(files);

    if (csvFile && handleFileUpload) {
      const file = fileArray[0];
      if (validateFile(file)) {
        handleFileUpload(file);
      }
      return;
    }

    const validFiles = fileArray.filter(validateFile);
    if (validFiles.length === 0) return;

    try {
      if (allowMultiple) {
        const base64Strings = await Promise.all(
          validFiles.map(convertToBase64),
        );
        if (onChange) {
          onChange([...itemsPreview, ...base64Strings]);
        }
      } else {
        const base64String = await convertToBase64(validFiles[0]);
        if (onChange) {
          onChange(base64String);
        }
      }
    } catch (error) {
      showErrorModal(`Failed to process file strings safely. ${error}`);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFiles(files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFiles(files);
    }
  };

  const removeImage = (indexToRemove: number) => {
    if (!onChange) return;
    if (allowMultiple) {
      const updated = itemsPreview.filter((_, i) => i !== indexToRemove);
      onChange(updated);
    } else {
      onChange(null);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <h4 className="text-[18px] font-medium text-black">{label}</h4>
        <p className="text-[14px] text-black mb-1">{subtext}</p>
      </div>

      <div className="bg-[#FAFAFA] p-6 rounded-3xl">
        {showHeader && (
          <div className="flex flex-col items-center mb-3">
            <p className="text-[20px] font-medium text-[#242424]">
              Upload Your File
            </p>
            <p className="text-[12px] text-[#A4A5A9] mt-1">
              Select the following format
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {csvFile ? "CSV up to 50MB" : "PNG, JPG up to 2MB"}
            </p>
          </div>
        )}

        <div
          className={`border border-dashed rounded-3xl p-7.5 pb-8 flex flex-col items-center justify-center bg-[#F5F5F5] hover:bg-gray-50 transition-colors group ${
            isDragOver ? "border-kk-green bg-kk-green/5" : "border-[#404040]"
          } ${itemsPreview.length === 0 ? "cursor-pointer" : "cursor-default"}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          // Only trigger dialog via outer wrapper if box is completely empty
          onClick={itemsPreview.length === 0 ? openFileDialog : undefined}
        >
          {itemsPreview.length === 0 ? (
            <>
              <div>
                <Image
                  src={"/icons/Folder.png"}
                  alt="Folder"
                  width={40}
                  height={40}
                />
              </div>
              <p className="text-xs text-kk-green mt-2">
                Drag and drop{" "}
                <span className="text-[#A4A5A9]">your file or</span>{" "}
                <span>Browse</span>
              </p>
            </>
          ) : (
            <div
              className="flex flex-wrap gap-4 w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {itemsPreview.map((srcString, index) => (
                <div
                  key={index}
                  className="relative bg-black/5 p-3 rounded-xl border border-gray-200"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={srcString}
                    alt={`Uploaded view ${index + 1}`}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition shadow-sm"
                  >
                    <XIcon size={12} weight="bold" />
                  </button>
                </div>
              ))}

              {/* Add More Box (Only appears for multiple selections) */}
              {allowMultiple && (
                <button
                  type="button"
                  onClick={openFileDialog}
                  className="w-26 h-26 border border-dashed border-kk-green/60 bg-kk-green/5 hover:bg-kk-green/10 rounded-xl flex flex-col items-center justify-center gap-1 transition-all group/btn cursor-pointer"
                >
                  <PlusIcon
                    size={20}
                    className="text-kk-green group-hover/btn:scale-110 transition-transform"
                    weight="bold"
                  />
                  <span className="text-[10px] font-bold text-kk-green">
                    Add Image
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept={csvFile ? ".csv,text/csv" : "image/png,image/jpeg,image/jpg"}
        multiple={allowMultiple}
        onChange={handleFileInputChange}
        className="hidden"
      />

      {/* Error Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-black">
                  Upload error
                </h3>
                <p className="mt-2 text-sm text-[#4B5563]">{modalMessage}</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-500 hover:text-gray-900 rounded-full p-1"
              >
                <XIcon size={20} />
              </button>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-full bg-kk-green px-4 py-2 text-white"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
