"use client";

import { useState, useCallback, useMemo } from "react";
import { Toaster } from "react-hot-toast";
import {
  VirtualizedList,
  SearchBar,
  FilterDropdowns,
  UserDetailPane,
  SelectionBubble,
  Spinner,
} from "./components";
import { useUsers, useFilteredUsers, useSelectedUsers } from "./hooks";

export default function Home() {
  // User data management
  const { users, loading, error, totalUsers, retry } = useUsers();

  // Selection management
  const {
    selectedIds,
    selectedCount,
    toggleSelection,
    selectAll,
    clearSelection,
    isSelected,
  } = useSelectedUsers();

  // Active user for detail pane
  const [activeUser, setActiveUser] = useState(null);

  // Search and filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    ageRange: "all",
    nameFilter: "all",
  });

  // Filter users based on search and filters
  const filteredUsers = useFilteredUsers(users, searchQuery, filters);

  // Handle search input
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  // Handle age range filter
  const handleAgeRangeChange = useCallback((value) => {
    setFilters((prev) => ({ ...prev, ageRange: value }));
  }, []);

  // Handle name filter
  const handleNameFilterChange = useCallback((value) => {
    setFilters((prev) => ({ ...prev, nameFilter: value }));
  }, []);

  // Clear all filters at once
  const handleClearAllFilters = useCallback(() => {
    setSearchQuery("");
    setFilters({ ageRange: "all", nameFilter: "all" });
  }, []);

  // Check if any filters are active
  const hasActiveFilters = searchQuery !== "" || filters.ageRange !== "all" || filters.nameFilter !== "all";

  // Handle user card click
  const handleCardClick = useCallback((user) => {
    setActiveUser(user);
  }, []);

  // Handle select all filtered users
  const handleSelectAll = useCallback(() => {
    const ids = filteredUsers.map((user) => user.id);
    selectAll(ids);
  }, [filteredUsers, selectAll]);

  // Stats display
  const statsText = useMemo(() => {
    if (loading) return "Loading users...";
    if (error) return "Error loading users";
    
    const total = totalUsers.toLocaleString();
    const filtered = filteredUsers.length.toLocaleString();
    
    if (filteredUsers.length === totalUsers) {
      return `${total} users`;
    }
    return `${filtered} of ${total} users`;
  }, [loading, error, totalUsers, filteredUsers.length]);

  return (
    <>
      {/* Toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#1e293b",
            color: "#f1f5f9",
            borderRadius: "12px",
            padding: "12px 16px",
          },
          success: {
            iconTheme: {
              primary: "#14b8a6",
              secondary: "#f1f5f9",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#f1f5f9",
            },
          },
        }}
      />

      <div className="flex h-screen bg-slate-50 overflow-hidden">
        {/* Left Panel - User List (20%) */}
        <aside className="w-[20%] min-w-[320px] max-w-[400px] flex flex-col bg-white border-r border-slate-200 shadow-sm">
          {/* Header */}
          <header className="px-4 pt-4 pb-7 border-b border-slate-100 bg-gradient-to-r from-teal-600 to-cyan-600">
            <h1 className="text-xl font-bold text-white mb-1">User Directory</h1>
            <p className="text-sm text-teal-100">{statsText}</p>
          </header>

          {/* Search and Filters */}
          <div className="p-4 space-y-4 border-b border-slate-100 bg-slate-50/50">
            <SearchBar onSearch={handleSearch} placeholder="Search by name or email..." value={searchQuery} />
            <FilterDropdowns
              ageRange={filters.ageRange}
              nameFilter={filters.nameFilter}
              onAgeRangeChange={handleAgeRangeChange}
              onNameFilterChange={handleNameFilterChange}
              onClearAll={handleClearAllFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </div>

          {/* Selection Bubble */}
          <div className="px-4 py-3 border-b border-slate-100">
            <SelectionBubble
              count={selectedCount}
              totalFiltered={filteredUsers.length}
              onClear={clearSelection}
              onSelectAll={handleSelectAll}
            />
          </div>

          {/* Virtualized User List */}
          <div className="flex-1 overflow-hidden">
            <VirtualizedList
              users={filteredUsers}
              loading={loading}
              error={error}
              selectedIds={selectedIds}
              onSelectUser={toggleSelection}
              onCardClick={handleCardClick}
              activeUserId={activeUser?.id}
              onRetry={retry}
            />
          </div>
        </aside>

        {/* Right Panel - User Details (80%) */}
        <main className="flex-1 bg-white overflow-hidden">
          <UserDetailPane user={activeUser} />
        </main>
      </div>
    </>
  );
}
