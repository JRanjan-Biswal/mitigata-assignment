"use client";

/**
 * Reusable Skeleton Loading Component
 * Creates a shimmer effect for loading states
 */
export function Skeleton({ className = "", variant = "rectangular", width, height }) {
  const baseClasses = "skeleton animate-shimmer bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 bg-[length:200%_100%]";

  const variantClasses = {
    rectangular: "rounded-md",
    circular: "rounded-full",
    text: "rounded h-4",
  };

  const style = {
    width: width || "100%",
    height: height || (variant === "text" ? "1rem" : "100%"),
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={style}
      role="status"
      aria-label="Loading..."
    />
  );
}

/**
 * UserCard Skeleton - Specific skeleton for user cards
 */
export function UserCardSkeleton() {
  return (
    <div className="flex items-center gap-3 p-4 border-b border-slate-100 animate-pulse">
      {/* Checkbox skeleton */}
      <Skeleton variant="rectangular" width={18} height={18} className="flex-shrink-0" />

      {/* Avatar skeleton */}
      <Skeleton variant="circular" width={44} height={44} className="flex-shrink-0" />

      {/* Content skeleton */}
      <div className="flex-1 min-w-0 space-y-2">
        <Skeleton variant="text" width="70%" height={16} />
        <Skeleton variant="text" width="50%" height={12} />
      </div>
    </div>
  );
}

/**
 * UserCard Skeleton List
 */
export function UserCardSkeletonList() {
  return (
    <div className="h-full overflow-hidden">
      <div className="animate-pulse">
        {Array.from({ length: 10 }).map((_, index) => (
          <UserCardSkeleton key={index} />
        ))}
      </div>
    </div>
  )
}

export default Skeleton;

