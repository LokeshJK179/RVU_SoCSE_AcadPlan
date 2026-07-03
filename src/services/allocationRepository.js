/**
 * Persistence adapter for allocation cycles and subject locks.
 * localStorage today; swap implementation for Firestore without changing callers.
 */
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "../utils/storage";

const COLLECTION_KEYS = {
  cycles: STORAGE_KEYS.ALLOCATION_CYCLES,
  allocations: STORAGE_KEYS.SUBJECT_ALLOCATIONS,
  conflicts: STORAGE_KEYS.ALLOCATION_CONFLICTS,
};

export function loadCycles(defaultValue = []) {
  return loadFromStorage(COLLECTION_KEYS.cycles, defaultValue);
}

export function saveCycles(cycles) {
  saveToStorage(COLLECTION_KEYS.cycles, cycles);
}

export function loadSubjectAllocations(defaultValue = []) {
  return loadFromStorage(COLLECTION_KEYS.allocations, defaultValue);
}

export function saveSubjectAllocations(allocations) {
  saveToStorage(COLLECTION_KEYS.allocations, allocations);
}

export function loadAllocationConflicts(defaultValue = []) {
  return loadFromStorage(COLLECTION_KEYS.conflicts, defaultValue);
}

export function saveAllocationConflicts(conflicts) {
  saveToStorage(COLLECTION_KEYS.conflicts, conflicts);
}

/** Subscribe to changes (storage event bus used across the app). */
export function subscribe(callback) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  return () => window.removeEventListener("storage", handler);
}

export function notifyChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("storage"));
  }
}

export function generateId(prefix = "id") {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
