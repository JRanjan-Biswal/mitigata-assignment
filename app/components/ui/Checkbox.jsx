"use client";

import { memo, useCallback } from "react";

/**
 * Reusable Checkbox Component
 * Optimized with memo to prevent unnecessary re-renders
 */
export const Checkbox = memo(function Checkbox({
  checked = false,
  onChange,
  id,
  label,
  disabled = false,
  className = "",
}) {
  const handleChange = useCallback(
    (e) => {
      e.stopPropagation();
      if (onChange) {
        onChange(e.target.checked);
      }
    },
    [onChange]
  );

  const handleClick = useCallback((e) => {
    e.stopPropagation();
  }, []);

  return (
    <label
      className={`
        inline-flex items-center cursor-pointer select-none
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
      onClick={handleClick}
    >
      <div className="relative">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          className="sr-only peer"
        />
        <div
          className={`
            w-[18px] h-[18px] rounded border-2 transition-all duration-200
            flex items-center justify-center
            ${
              checked
                ? "bg-teal-600 border-teal-600"
                : "bg-white border-slate-300 hover:border-teal-400"
            }
            peer-focus:ring-2 peer-focus:ring-teal-300 peer-focus:ring-offset-1
          `}
        >
          {checked && (
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </div>
      </div>
      {label && (
        <span className="ml-2 text-sm text-slate-700">{label}</span>
      )}
    </label>
  );
});

export default Checkbox;

