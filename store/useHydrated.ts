'use client';

import { useEffect, useSyncExternalStore } from 'react';
import {
  getStorageWarning,
  STORAGE_KEYS,
  subscribeStorageWarning,
} from './storage';
import { useProductsStore } from './useProductsStore';
import { useServicesStore } from './useServicesStore';

let hydratedFlag = false;
let hydrationPromise: Promise<void> | null = null;
const hydrationListeners = new Set<() => void>();

function notifyHydrated() {
  hydratedFlag = true;
  hydrationListeners.forEach((listener) => listener());
}

function subscribeHydrated(listener: () => void): () => void {
  hydrationListeners.add(listener);
  return () => {
    hydrationListeners.delete(listener);
  };
}

function getHydratedSnapshot(): boolean {
  return hydratedFlag;
}

function getServerHydratedSnapshot(): boolean {
  return false;
}

async function ensureHydrated() {
  if (hydratedFlag) return;
  if (!hydrationPromise) {
    hydrationPromise = (async () => {
      await Promise.all([
        useProductsStore.persist.rehydrate(),
        useServicesStore.persist.rehydrate(),
      ]);
      useProductsStore.getState().seedIfAbsent();
      useServicesStore.getState().seedIfAbsent();
      notifyHydrated();
    })();
  }
  await hydrationPromise;
}

let storageListenerCount = 0;

function handleStorageEvent(event: StorageEvent) {
  if (event.key === STORAGE_KEYS.products) {
    void useProductsStore.persist.rehydrate();
  } else if (event.key === STORAGE_KEYS.services) {
    void useServicesStore.persist.rehydrate();
  } else if (event.key === null) {
    void useProductsStore.persist.rehydrate();
    void useServicesStore.persist.rehydrate();
  }
}

/**
 * Triggers client-side Zustand rehydration + first-run seeding,
 * and keeps tabs synchronized via the window 'storage' event.
 */
export function useHydrated(): boolean {
  const hydrated = useSyncExternalStore(
    subscribeHydrated,
    getHydratedSnapshot,
    getServerHydratedSnapshot
  );

  useEffect(() => {
    void ensureHydrated();

    if (storageListenerCount === 0) {
      window.addEventListener('storage', handleStorageEvent);
    }
    storageListenerCount += 1;

    return () => {
      storageListenerCount -= 1;
      if (storageListenerCount === 0) {
        window.removeEventListener('storage', handleStorageEvent);
      }
    };
  }, []);

  return hydrated;
}

export function useStorageWarning(): string | null {
  return useSyncExternalStore(
    subscribeStorageWarning,
    getStorageWarning,
    () => null
  );
}
