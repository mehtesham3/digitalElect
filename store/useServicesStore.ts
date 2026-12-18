import seedData from '@/data/seed.json';
import type { Service } from '@/types';
import { createCatalogStore } from './createCatalogStore';
import { STORAGE_KEYS } from './storage';

const initialServices = seedData.services as Service[];

export const useServicesStore = createCatalogStore<Service>({
  storageKey: STORAGE_KEYS.services,
  seedItems: initialServices,
  version: 1,
});
