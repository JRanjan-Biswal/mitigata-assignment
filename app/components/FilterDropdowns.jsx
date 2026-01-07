"use client";

import { memo, useCallback, useState, useRef, useEffect } from "react";
import Image from "next/image";

// Age range options
const AGE_RANGES = [
  { value: "all", label: "All Ages" },
  { value: "18-25", label: "18-25" },
  { value: "26-35", label: "26-35" },
  { value: "36-45", label: "36-45" },
  { value: "46-60", label: "46-60" },
  { value: "60-999", label: "60+" },
];

// Name filter options (A-Z)
const NAME_FILTERS = [
  { value: "all", label: "All Names" },
  ...Array.from({ length: 26 }, (_, i) => ({
    value: String.fromCharCode(65 + i),
    label: String.fromCharCode(65 + i),
  })),
];

/**
 * Select Component - Custom dropdown with max height and scroll
 */
const Select = memo(function Select({ value, onChange, options, label, id }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = useCallback(
    (optionValue) => {
      onChange(optionValue);
      setIsOpen(false);
    },
    [onChange]
  );

  const toggleDropdown = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {label && (
        <label
          htmlFor={id}
          className="block text-xs font-medium text-slate-500 mb-1"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {/* Dropdown trigger button */}
        <button
          type="button"
          id={id}
          onClick={toggleDropdown}
          className="
            appearance-none w-full px-3 py-2 pr-8 text-left
            bg-white border border-slate-200 rounded-lg
            text-sm text-slate-700
            focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500
            cursor-pointer transition-all duration-200
          "
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          {selectedOption?.label || "Select..."}
        </button>
        {/* Custom dropdown arrow */}
        <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
          <Image
            src="/images/chevron-down.svg"
            alt=""
            width={16}
            height={16}
            className={`opacity-40 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </div>
        {/* Dropdown options */}
        {isOpen && (
          <ul
            role="listbox"
            className="
              absolute z-50 mt-1 w-full
              bg-white border border-slate-200 rounded-lg shadow-lg
              max-h-[450px] overflow-y-auto
            "
          >
            {options.map((option) => (
              <li
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                onClick={() => handleSelect(option.value)}
                className={`
                  px-3 py-2 text-sm cursor-pointer transition-colors
                  ${option.value === value
                    ? "bg-teal-50 text-teal-700 font-medium"
                    : "text-slate-700 hover:bg-slate-50"
                  }
                `}
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
});

/**
 * FilterDropdowns Component
 * Contains age range and name-based filters
 */
export const FilterDropdowns = memo(function FilterDropdowns({
  ageRange,
  nameFilter,
  onAgeRangeChange,
  onNameFilterChange,
  onClearAll,
  hasActiveFilters,
}) {
  return (
    <div className="flex gap-3 items-end">
      <Select
        id="age-filter"
        label="Age Range"
        value={ageRange}
        onChange={onAgeRangeChange}
        options={AGE_RANGES}
      />
      <Select
        id="name-filter"
        label="Name Starts With"
        value={nameFilter}
        onChange={onNameFilterChange}
        options={NAME_FILTERS}
      />
      {hasActiveFilters && (
        <button
          type="button"
          onClick={onClearAll}
          className="
            px-3 py-2 text-[10px] font-medium
            text-teal-600 hover:text-teal-700
            whitespace-nowrap cursor-pointer
            hover:bg-teal-50 rounded-lg
            transition-all duration-200
          "
          aria-label="Clear all filters"
        >
          Clear All
        </button>
      )}
    </div>
  );
});

export default FilterDropdowns;

