import type { Product, Service } from '@/types';

/**
 * Generic data repository contract.
 * UI components interact only with hooks backed by this interface,
 * allowing a future API implementation to replace localStorage/Zustand
 * without changing component code.
 */
export interface Repository<T extends { id: string }> {
  list: () => T[];
  add: (item: T) => void;
  remove: (id: string) => void;
  replaceAll: (items: T[]) => void;
}

export interface RepositoryHookResult<T extends { id: string }>
  extends Repository<T> {
  items: T[];
  hydrated: boolean;
  storageWarning: string | null;
}

export type ProductsRepositoryResult = RepositoryHookResult<Product>;
export type ServicesRepositoryResult = RepositoryHookResult<Service>;
