"use client";

import { memo, useCallback, useState } from "react";
import Image from "next/image";
import { Checkbox } from "./ui";

const DEFAULT_AVATAR = "/images/default-avatar.svg";

/**
 * UserCard Component
 * Displays user information in a card format
 * Optimized with memo to prevent unnecessary re-renders in virtualized list
 */
export const UserCard = memo(function UserCard({
  user,
  isSelected,
  onSelect,
  onCardClick,
  isActive,
}) {
  const [imgError, setImgError] = useState(false);

  const handleCheckboxChange = useCallback((checked) => {
    onSelect(user.id, checked);
  }, [user.id, onSelect]);

  const handleCardClick = useCallback(() => {
    onCardClick(user);
  }, [user, onCardClick]);

  return (
    <div
      className={`
        flex items-center gap-3 px-4 py-3 cursor-pointer
        transition-all duration-200 border-b border-slate-100
        hover:bg-teal-50/50
        ${isActive ? "bg-teal-100 border-l-4 border-l-teal-600" : ""}
        ${isSelected ? "bg-teal-50" : ""}
      `}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      aria-selected={isActive}
    >
      {/* Checkbox */}
      <Checkbox
        checked={isSelected}
        onChange={handleCheckboxChange}
        id={`user-${user.id}`}
      />

      {/* Avatar */}
      <div className="relative flex-shrink-0">
        <div className="w-11 h-11 rounded-full overflow-hidden bg-slate-200 ring-2 ring-white shadow-sm">
          <Image
            src={imgError || !user.image || user.image === "" ? DEFAULT_AVATAR : user.image}
            onError={() => setImgError(true)}
            alt={`${user.firstName} ${user.lastName}`}
            width={44}
            height={44}
            className="object-cover"
            loading="lazy"
            unoptimized={imgError}
          />
        </div>
        {/* Online indicator */}
        <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
      </div>

      {/* User Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-slate-800 text-sm truncate">
          {user.firstName} {user.lastName}
        </h3>
        <p className="text-xs text-slate-500 truncate">{user.email}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-slate-400">Age: {user.age}</span>
          <span className="text-xs text-slate-300">•</span>
          <span className="text-xs text-slate-400 truncate">{user.company?.name || "N/A"}</span>
        </div>
      </div>

      {/* ID Badge */}
      <div className="flex-shrink-0">
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
          #{user.id}
        </span>
      </div>
    </div>
  );
});

export default UserCard;

