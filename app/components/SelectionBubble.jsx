"use client";

import { memo, useCallback } from "react";

/**
 * SelectionBubble Component
 * Displays the count of selected users with actions
 */
export const SelectionBubble = memo(function SelectionBubble({
  count,
  onClear,
  totalFiltered,
  onSelectAll,
}) {
  const handleSelectAll = useCallback(() => {
    onSelectAll();
  }, [onSelectAll]);

  if (count === 0 && totalFiltered === 0) return null;

  return (
    <div
      className={`
        flex items-center gap-3 px-4 py-2.5 
        bg-gradient-to-r from-teal-600 to-cyan-600
        rounded-xl shadow-lg shadow-teal-200/50
        transition-all duration-300 ease-out
        ${count > 0 ? "scale-100 opacity-100" : "scale-95 opacity-70"}
      `}
    >
      {/* Selection count */}
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-7 h-7 bg-white/20 rounded-full">
          <span className="text-sm font-bold text-white">
            {count.toLocaleString()}
          </span>
        </div>
        <span className="text-sm font-medium text-white/90">
          {count === 1 ? "user selected" : "users selected"}
        </span>
      </div>

      {/* Divider */}
      <div className="w-px h-6 bg-white/20" />

      {/* Actions */}
      <div className="flex items-center gap-2">
        {count < totalFiltered && (
          <button
            onClick={handleSelectAll}
            className="
              px-3 py-1.5 text-xs font-medium text-white
              bg-white/10 hover:bg-white/20
              rounded-lg transition-colors duration-200
            "
          >
            Select All ({totalFiltered.toLocaleString()})
          </button>
        )}
        {count > 0 && (
          <button
            onClick={onClear}
            className="
              px-3 py-1.5 text-xs font-medium text-white
              bg-white/10 hover:bg-red-500/80
              rounded-lg transition-colors duration-200
              flex items-center gap-1
            "
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            Clear
          </button>
        )}
      </div>
    </div>
  );
});

export default SelectionBubble;

