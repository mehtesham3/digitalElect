'use client';

import { backupPayloadSchema } from '@/lib/schemas';
import { useProductsStore } from './useProductsStore';
import { useServicesStore } from './useServicesStore';

export interface ImportResult {
  imported: boolean;
  productsCount: number;
  servicesCount: number;
}

/**
 * Downloads the current products and services catalog as a JSON backup file.
 */
export function exportData(): void {
  if (typeof window === 'undefined') return;

  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    products: useProductsStore.getState().list(),
    services: useServicesStore.getState().list(),
  };

  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const dateStamp = new Date().toISOString().slice(0, 10);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `digital-enterprises-backup-${dateStamp}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

/**
 * Validates an uploaded JSON backup file with Zod and replaces store data
 * after user confirmation.
 */
export async function importData(
  file: File,
  confirmFn?: (summary: { products: number; services: number }) => boolean
): Promise<ImportResult> {
  const text = await file.text();

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(text);
  } catch {
    throw new Error('Invalid JSON file. Could not parse backup.');
  }

  const result = backupPayloadSchema.safeParse(parsedJson);
  if (!result.success) {
    throw new Error('Backup file failed schema validation.');
  }

  const { products, services } = result.data;
  const shouldReplace = confirmFn
    ? confirmFn({ products: products.length, services: services.length })
    : typeof window !== 'undefined'
      ? window.confirm(
          `Replace current catalog with ${products.length} products and ${services.length} services?`
        )
      : false;

  if (!shouldReplace) {
    return {
      imported: false,
      productsCount: products.length,
      servicesCount: services.length,
    };
  }

  useProductsStore.getState().replaceAll(products);
  useServicesStore.getState().replaceAll(services);

  return {
    imported: true,
    productsCount: products.length,
    servicesCount: services.length,
  };
}
