"use client";

import { memo } from "react";
import dynamic from "next/dynamic";
import { UserCardSkeletonList } from "./ui";

// Dynamically import the inner component to avoid SSR issues with react-window
const VirtualizedListInner = dynamic(() => import("./VirtualizedListInner"), {
  ssr: false,
  loading: () => <UserCardSkeletonList />,
});

/**
 * VirtualizedList Component
 * Renders a virtualized list of users for optimal performance with large datasets
 * Uses react-window for efficient rendering of only visible items
 */
export const VirtualizedList = memo(function VirtualizedList({
  users,
  loading,
  error,
  selectedIds,
  onSelectUser,
  onCardClick,
  activeUserId,
  onRetry,
}) {
  // Loading state with skeleton
  if (loading) {
    return <UserCardSkeletonList />;
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center">
        <div className="w-16 h-16 mb-4 rounded-full bg-red-100 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-2">
          Failed to load users
        </h3>
        <p className="text-sm text-slate-500 mb-4">{error}</p>
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium text-sm"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Empty state
  if (users.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center">
        <div className="w-16 h-16 mb-4 rounded-full bg-slate-100 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-2">
          No users found
        </h3>
        <p className="text-sm text-slate-500">
          Try adjusting your search or filters
        </p>
      </div>
    );
  }

  return (
    <div className="h-full w-full">
      <VirtualizedListInner
        users={users}
        selectedIds={selectedIds}
        onSelectUser={onSelectUser}
        onCardClick={onCardClick}
        activeUserId={activeUserId}
      />
    </div>
  );
});

export default VirtualizedList;
