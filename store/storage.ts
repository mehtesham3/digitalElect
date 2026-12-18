import type { StateStorage } from 'zustand/middleware';

export const STORAGE_KEYS = {
  products: 'de:v1:products',
  services: 'de:v1:services',
} as const;

const memoryFallback = new Map<string, string>();
let storageWarning: string | null = null;
const warningListeners = new Set<() => void>();

function setStorageWarning(message: string | null) {
  if (storageWarning === message) return;
  storageWarning = message;
  warningListeners.forEach((listener) => listener());
}

export function getStorageWarning(): string | null {
  return storageWarning;
}

export function subscribeStorageWarning(listener: () => void): () => void {
  warningListeners.add(listener);
  return () => {
    warningListeners.delete(listener);
  };
}

function getLocalStorageSafe(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    setStorageWarning(
      'Browser storage is unavailable. Changes are kept in memory for this session only.'
    );
    return null;
  }
}

export function hasStorageKey(key: string): boolean {
  const ls = getLocalStorageSafe();
  if (ls) {
    try {
      return ls.getItem(key) !== null;
    } catch {
      setStorageWarning(
        'Could not read browser storage. Using temporary in-memory storage.'
      );
    }
  }
  return memoryFallback.has(key);
}

export const resilientStorage: StateStorage = {
  getItem: (name: string): string | null => {
    const ls = getLocalStorageSafe();
    if (ls) {
      try {
        const value = ls.getItem(name);
        if (value !== null) {
          memoryFallback.set(name, value);
        }
        return value;
      } catch {
        setStorageWarning(
          'Browser storage read failed (private mode or restricted storage). Using temporary in-memory storage.'
        );
      }
    }
    return memoryFallback.get(name) ?? null;
  },

  setItem: (name: string, value: string): void => {
    memoryFallback.set(name, value);
    const ls = getLocalStorageSafe();
    if (ls) {
      try {
        ls.setItem(name, value);
        setStorageWarning(null);
        return;
      } catch {
        setStorageWarning(
          'Browser storage is full or blocked. Changes are saved in memory for this session only.'
        );
      }
    }
  },

  removeItem: (name: string): void => {
    memoryFallback.delete(name);
    const ls = getLocalStorageSafe();
    if (ls) {
      try {
        ls.removeItem(name);
      } catch {
        setStorageWarning(
          'Could not clear browser storage. In-memory state was updated.'
        );
      }
    }
  },
};
