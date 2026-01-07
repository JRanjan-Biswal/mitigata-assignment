"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import toast from "react-hot-toast";

const API_BASE_URL = "https://dummyjson.com/users";
const USERS_PER_PAGE = 30;
const SIMULATED_TOTAL = 100000; // Simulate 100k+ users

/**
 * useUsers Hook
 * Fetches and manages user data with pagination, search, and filtering
 * Simulates 100k+ users by duplicating API data with unique IDs
 */
export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalUsers, setTotalUsers] = useState(0);
  const fetchedRef = useRef(false);

  // Fetch all users from API and simulate 100k+ records
  const fetchUsers = useCallback(async () => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    setLoading(true);
    setError(null);

    try {
      // Fetch all available users from API (limit 0 returns all)
      const response = await fetch(`${API_BASE_URL}?limit=0`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const baseUsers = data.users;

      // Simulate 100k+ users by duplicating data with unique IDs
      const simulatedUsers = [];
      const multiplier = Math.ceil(SIMULATED_TOTAL / baseUsers.length);

      for (let i = 0; i < multiplier; i++) {
        baseUsers.forEach((user, index) => {
          const newId = i * baseUsers.length + index + 1;
          simulatedUsers.push({
            ...user,
            id: newId,
            originalId: user.id,
            // Add slight variations to make data more realistic
            firstName: user.firstName,
            lastName: user.lastName,
            age: user.age + (i % 5), // Slight age variation
            email: `${user.username}${newId}@example.com`,
          });
          
          // Stop when we reach the target
          if (simulatedUsers.length >= SIMULATED_TOTAL) return;
        });
        if (simulatedUsers.length >= SIMULATED_TOTAL) break;
      }

      setUsers(baseUsers);
      setTotalUsers(baseUsers.length);
      toast.success(`Loaded users`);
    } catch (err) {
      const errorMessage = err.message || "Failed to fetch users";
      setError(errorMessage);
      toast.error(`Error: ${errorMessage}`);
      fetchedRef.current = false; // Allow retry on error
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Retry function
  const retry = useCallback(() => {
    fetchedRef.current = false;
    fetchUsers();
  }, [fetchUsers]);

  return {
    users,
    loading,
    error,
    totalUsers,
    retry,
  };
}

/**
 * useFilteredUsers Hook
 * Filters users based on search query and filters
 * Optimized for large datasets
 */
export function useFilteredUsers(users, searchQuery, filters) {
  const filteredUsers = useMemo(() => {
    if (!users.length) return [];

    const query = searchQuery.toLowerCase().trim();
    const { ageRange, nameFilter } = filters;

    return users.filter((user) => {
      // Search filter - check name and email
      if (query) {
        const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
        const email = user.email.toLowerCase();
        const matchesSearch =
          fullName.includes(query) || email.includes(query);
        if (!matchesSearch) return false;
      }

      // Age range filter
      if (ageRange && ageRange !== "all") {
        const [minAge, maxAge] = ageRange.split("-").map(Number);
        if (maxAge) {
          if (user.age < minAge || user.age > maxAge) return false;
        } else {
          // Handle "60+" case
          if (user.age < minAge) return false;
        }
      }

      // Name filter (first letter)
      if (nameFilter && nameFilter !== "all") {
        const firstLetter = user.firstName.charAt(0).toUpperCase();
        if (firstLetter !== nameFilter) return false;
      }

      return true;
    });
  }, [users, searchQuery, filters]);

  return filteredUsers;
}

/**
 * useSelectedUsers Hook
 * Manages user selection state
 */
export function useSelectedUsers() {
  const [selectedIds, setSelectedIds] = useState(new Set());

  const toggleSelection = useCallback((userId) => {
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(userId)) {
        newSet.delete(userId);
      } else {
        newSet.add(userId);
      }
      return newSet;
    });
  }, []);

  const selectAll = useCallback((userIds) => {
    setSelectedIds(new Set(userIds));
    toast.success(`Selected ${userIds.length.toLocaleString()} users`);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedIds(new Set());
    toast.success("Selection cleared");
  }, []);

  const isSelected = useCallback(
    (userId) => selectedIds.has(userId),
    [selectedIds]
  );

  return {
    selectedIds,
    selectedCount: selectedIds.size,
    toggleSelection,
    selectAll,
    clearSelection,
    isSelected,
  };
}

export default useUsers;

