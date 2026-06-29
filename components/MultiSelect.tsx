"use client";
import {
  CaretDownIcon,
  CheckIcon,
  XIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useState, useRef, useEffect } from "react";

interface Option {
  label: string;
  value: string;
}

interface MultiSelectProps {
  options: Option[];
  value?: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  label?: string;
  subLabel?: string;
  error?: string;
}

export function MultiSelect({
  options,
  value = [],
  onChange,
  placeholder = "Select options",
  label,
  subLabel,
  error,
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (optionValue: string) => {
    if (value.includes(optionValue)) {
      onChange(value.filter((v) => v !== optionValue));
    } else {
      onChange([...value, optionValue]);
    }
  };

  const removeTag = (optionValue: string) => {
    onChange(value.filter((v) => v !== optionValue));
  };

  const selectedLabels = options
    .filter((opt) => value.includes(opt.value))
    .map((opt) => opt.label);

  return (
    <div className="flex flex-col space-y-1.5 w-full" ref={containerRef}>
      {label && (
        <label className="text-xs font-semibold text-black">{label}</label>
      )}
      {subLabel && <p className="text-xs text-[#404040] mb-2">{subLabel}</p>}

      <div className="relative">
        {/* Trigger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between p-2.5 bg-gray-50 rounded-lg border transition-all text-left min-h-10.5
            ${isOpen ? "border-kk-green ring-2 ring-kk-green/10" : "border-transparent"}
            ${error ? "border-red-500" : ""}
          `}
        >
          <div className="flex flex-wrap gap-1 flex-1">
            {selectedLabels.length > 0 ? (
              selectedLabels.map((label) => (
                <span
                  key={label}
                  className="bg-kk-green text-white px-2 py-0.5 rounded text-xs flex items-center gap-1"
                >
                  {label}
                  <XIcon
                    size={10}
                    className="cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeTag(
                        options.find((opt) => opt.label === label)?.value || "",
                      );
                    }}
                  />
                </span>
              ))
            ) : (
              <span className="text-gray-400">{placeholder}</span>
            )}
          </div>
          <CaretDownIcon
            size={18}
            className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>

        {/* Options Menu */}
        {isOpen && (
          <ul className="absolute z-50 w-full mt-2 bg-[#FAFAFA] border border-gray-100 rounded-xl shadow-xl overflow-hidden py-1 animate-in fade-in zoom-in-95 duration-100 max-h-60 overflow-y-auto">
            {options.map((option) => (
              <li
                key={option.value}
                onClick={() => toggleOption(option.value)}
                className={`px-4 py-3 text-sm cursor-pointer flex items-center justify-between hover:bg-gray-50 transition-colors
                  ${value.includes(option.value) ? "text-kk-green font-semibold bg-kk-green/5" : "text-gray-700"}
                `}
              >
                {option.label}
                {value.includes(option.value) && (
                  <CheckIcon size={16} weight="bold" />
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
