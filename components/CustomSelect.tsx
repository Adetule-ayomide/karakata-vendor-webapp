"use client";
import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { useState, useRef, useEffect } from "react";

interface Option {
  label: string;
  value: string;
}

interface CustomSelectProps {
  options: Option[];
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  subLabel?: string;
  error?: string;
  labelStyle?: string;
  className?: string;
}

export function CustomSelect({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  label,
  subLabel,
  error,
  labelStyle,
  className,
}: CustomSelectProps) {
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

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="flex flex-col space-y-1.5 w-full" ref={containerRef}>
      {label && (
        <label
          className={`text-xs font-semibold text-black ${labelStyle || ""}`}
        >
          {label}
        </label>
      )}
      {subLabel && <p className="text-xs text-[#404040] mb-2">{subLabel}</p>}

      <div className="relative">
        {/* Trigger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between p-2.5 bg-gray-50 rounded-lg border transition-all text-left
            ${isOpen ? "border-kk-green ring-2 ring-kk-green/10" : "border-transparent"}
            ${error ? "border-red-500" : ""} ${className || ""}
          `}
        >
          <span className={selectedOption ? "text-gray-900" : "text-gray-400"}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <CaretDownIcon
            size={18}
            className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>

        {/* Options Menu */}
        {isOpen && (
          <ul className="absolute z-50 w-full max-h-50 overflow-y-auto mt-2 bg-[#FAFAFA] border border-gray-100 rounded-xl shadow-xl py-1 animate-in fade-in zoom-in-95 duration-100">
            {options.map((option) => (
              <li
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`px-4 py-3 text-sm cursor-pointer flex items-center justify-between hover:bg-gray-50 transition-colors
                  ${value === option.value ? "text-kk-green font-semibold bg-kk-green/5" : "text-gray-700"}
                `}
              >
                {option.label}
                {value === option.value && (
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
