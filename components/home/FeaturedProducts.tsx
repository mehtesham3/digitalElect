'use client';

import Link from 'next/link';
import { ArrowRight, Package } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useProducts } from '@/store';
import type { ProductCategory } from '@/types';

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  systems: 'Systems',
  peripherals: 'Peripherals',
  consumables: 'Consumables',
};

const SKELETON_COUNT = 6;

function ProductCardSkeleton() {
  return (
    <Card className="h-[232px] overflow-hidden">
      <div className="h-24 animate-pulse bg-surface-subtle" />
      <CardContent className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="h-4 w-16 animate-pulse rounded bg-surface-subtle" />
          <div className="h-5 w-20 animate-pulse rounded-full bg-surface-subtle" />
        </div>
        <div className="h-5 w-3/4 animate-pulse rounded bg-surface-subtle" />
        <div className="h-4 w-28 animate-pulse rounded bg-surface-subtle" />
      </CardContent>
    </Card>
  );
}

export function FeaturedProducts() {
  const { items, hydrated } = useProducts();
  const featured = items.filter((p) => p.inStock).slice(0, 6);

  return (
    <section className="border-y border-border bg-white py-14 sm:py-20">
      <div className="container">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-electric-600">
              In-Store Catalog
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Featured Products
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 hover:underline"
          >
            <span>Browse all products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {!hydrated ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        ) : featured.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No in-stock products are currently listed. Visit our store or check
              the full catalog.
            </p>
          </Card>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <Link
                key={product.id}
                href="/products"
                className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Card className="flex h-[232px] flex-col overflow-hidden transition-all group-hover:-translate-y-0.5 group-hover:shadow-md">
                  <div className="flex h-24 items-center justify-center bg-surface-subtle px-4">
                    {product.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        loading="lazy"
                        className="h-full w-full object-contain py-2"
                      />
                    ) : (
                      <Package className="h-8 w-8 text-slate-400" />
                    )}
                  </div>

                  <CardContent className="flex flex-1 flex-col justify-between p-5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          {product.brand}
                        </span>
                        <Badge variant="secondary">
                          {CATEGORY_LABELS[product.category]}
                        </Badge>
                      </div>
                      <h3 className="line-clamp-1 text-base font-semibold text-navy-900 group-hover:text-electric-600">
                        {product.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between pt-2 text-sm">
                      <span className="font-semibold text-navy-900">
                        {product.price === 0
                          ? 'Call for price'
                          : `₹${product.price.toLocaleString('en-IN')}`}
                      </span>
                      <Badge variant="success">In Stock</Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
