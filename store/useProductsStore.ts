import seedData from '@/data/seed.json';
import type { Product } from '@/types';
import { createCatalogStore } from './createCatalogStore';
import { STORAGE_KEYS } from './storage';

const initialProducts = seedData.products as Product[];

export const useProductsStore = createCatalogStore<Product>({
  storageKey: STORAGE_KEYS.products,
  seedItems: initialProducts,
  version: 1,
});
