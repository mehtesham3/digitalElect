import { z } from 'zod';

export const productCategorySchema = z.enum([
  'systems',
  'peripherals',
  'consumables',
]);

export const productSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  brand: z.string().min(1),
  category: productCategorySchema,
  price: z.number().min(0),
  inStock: z.boolean(),
  imageUrl: z.string(),
  createdAt: z.number().finite(),
});

export const serviceClassificationSchema = z.enum([
  'repair',
  'installation',
  'upgrade',
]);

export const serviceSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  classification: serviceClassificationSchema,
  description: z.string().min(1),
  createdAt: z.number().finite(),
});

export const backupPayloadSchema = z.object({
  version: z.number().int().min(1).optional(),
  exportedAt: z.string().optional(),
  products: z.array(productSchema),
  services: z.array(serviceSchema),
});

export type BackupPayload = z.infer<typeof backupPayloadSchema>;
