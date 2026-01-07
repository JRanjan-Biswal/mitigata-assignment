"use client";

import { memo, useCallback, useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import UserCard from "./UserCard";

const ITEM_HEIGHT = 88; // Height of each user card

/**
 * VirtualizedListInner Component
 * Inner component that uses @tanstack/react-virtual for virtualization
 */
const VirtualizedListInner = memo(function VirtualizedListInner({
  users,
  selectedIds,
  onSelectUser,
  onCardClick,
  activeUserId,
}) {
  const parentRef = useRef(null);

  // Setup virtualizer
  const virtualizer = useVirtualizer({
    count: users.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ITEM_HEIGHT,
    overscan: 5,
  });

  const virtualItems = virtualizer.getVirtualItems();

  // Handle user selection
  const handleSelect = useCallback(
    (userId) => {
      onSelectUser(userId);
    },
    [onSelectUser]
  );

  // Handle card click
  const handleCardClick = useCallback(
    (user) => {
      onCardClick(user);
    },
    [onCardClick]
  );

  return (
    <div
      ref={parentRef}
      className="h-full w-full overflow-auto scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent"
    >
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          width: "100%",
          position: "relative",
        }}
      >
        {virtualItems.map((virtualItem) => {
          const user = users[virtualItem.index];
          return (
            <div
              key={virtualItem.key}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: `${virtualItem.size}px`,
                transform: `translateY(${virtualItem.start}px)`,
              }}
            >
              <UserCard
                user={user}
                isSelected={selectedIds.has(user.id)}
                onSelect={handleSelect}
                onCardClick={handleCardClick}
                isActive={activeUserId === user.id}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
});

export default VirtualizedListInner;
