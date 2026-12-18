import { Suspense } from 'react';
import type { Metadata } from 'next';
import {
  ProductsCatalog,
  ProductsGridSkeleton,
} from '@/components/products/ProductsCatalog';
import { BUSINESS } from '@/config/business';

export const metadata: Metadata = {
  title: 'Products',
  description: `Browse laptops, printers, CCTV cameras, PC components, peripherals, and consumables at ${BUSINESS.name}, ${BUSINESS.city}.`,
};

export default function ProductsPage() {
  return (
    <section className="container py-10 sm:py-14">
      <div className="mb-8 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-electric-600">
          {BUSINESS.name} · {BUSINESS.city}
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Products &amp; Accessories
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Explore systems, peripherals, and consumables. Tap any item for
          details or message us directly on WhatsApp for current stock and
          pricing.
        </p>
      </div>

      <Suspense fallback={<ProductsGridSkeleton />}>
        <ProductsCatalog />
      </Suspense>
    </section>
  );
}
