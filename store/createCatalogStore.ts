import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { hasStorageKey, resilientStorage } from './storage';

export interface CatalogState<T extends { id: string }> {
  items: T[];
  list: () => T[];
  add: (item: T) => void;
  remove: (id: string) => void;
  replaceAll: (items: T[]) => void;
  seedIfAbsent: () => void;
}

interface CreateCatalogStoreOptions<T extends { id: string }> {
  storageKey: string;
  seedItems: T[];
  version?: number;
  migrate?: (persistedState: unknown, version: number) => { items: T[] };
}

export function createCatalogStore<T extends { id: string }>({
  storageKey,
  seedItems,
  version = 1,
  migrate,
}: CreateCatalogStoreOptions<T>) {
  return create<CatalogState<T>>()(
    persist(
      (set, get) => ({
        items: [],
        list: () => get().items,
        add: (item) =>
          set((state) => ({
            items: [item, ...state.items.filter((existing) => existing.id !== item.id)],
          })),
        remove: (id) =>
          set((state) => ({
            items: state.items.filter((item) => item.id !== id),
          })),
        replaceAll: (items) => set({ items }),
        seedIfAbsent: () => {
          // Seed ONLY when the storage key is absent, never when it exists (even if empty).
          if (!hasStorageKey(storageKey)) {
            set({ items: seedItems });
          }
        },
      }),
      {
        name: storageKey,
        version,
        skipHydration: true,
        storage: createJSONStorage(() => resilientStorage),
        partialize: (state) => ({ items: state.items }),
        migrate:
          migrate ??
          ((persistedState: unknown) => {
            if (
              persistedState &&
              typeof persistedState === 'object' &&
              'items' in persistedState &&
              Array.isArray((persistedState as { items: unknown }).items)
            ) {
              return { items: (persistedState as { items: T[] }).items };
            }
            return { items: [] };
          }),
      }
    )
  );
}
