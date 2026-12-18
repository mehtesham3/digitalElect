'use client';

import type {
  ProductsRepositoryResult,
  ServicesRepositoryResult,
} from '@/lib/repository';
import { useHydrated, useStorageWarning } from './useHydrated';
import { useProductsStore } from './useProductsStore';
import { useServicesStore } from './useServicesStore';

export function useProducts(): ProductsRepositoryResult {
  const hydrated = useHydrated();
  const storageWarning = useStorageWarning();
  const items = useProductsStore((s) => s.items);
  const list = useProductsStore((s) => s.list);
  const add = useProductsStore((s) => s.add);
  const remove = useProductsStore((s) => s.remove);
  const replaceAll = useProductsStore((s) => s.replaceAll);

  return {
    items,
    hydrated,
    storageWarning,
    list,
    add,
    remove,
    replaceAll,
  };
}

export function useServices(): ServicesRepositoryResult {
  const hydrated = useHydrated();
  const storageWarning = useStorageWarning();
  const items = useServicesStore((s) => s.items);
  const list = useServicesStore((s) => s.list);
  const add = useServicesStore((s) => s.add);
  const remove = useServicesStore((s) => s.remove);
  const replaceAll = useServicesStore((s) => s.replaceAll);

  return {
    items,
    hydrated,
    storageWarning,
    list,
    add,
    remove,
    replaceAll,
  };
}
