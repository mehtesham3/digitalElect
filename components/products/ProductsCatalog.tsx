'use client';

import { useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { MessageSquare, Search, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BUSINESS, whatsappLink } from '@/config/business';
import { cn } from '@/lib/utils';
import { useProducts } from '@/store';
import type { Product, ProductCategory } from '@/types';
import { ProductDetailModal } from './ProductDetailModal';
import { ProductImage } from './ProductImage';

type CategoryTab = 'all' | ProductCategory;
type SortOption = 'newest' | 'price-asc';

const TABS: { value: CategoryTab; label: string }[] = [
  { value: 'all', label: 'All Products' },
  { value: 'systems', label: 'Systems & Capture' },
  { value: 'peripherals', label: 'Peripherals' },
  { value: 'consumables', label: 'Consumables' },
];

function isValidCategory(value: string | null): value is ProductCategory {
  return (
    value === 'systems' || value === 'peripherals' || value === 'consumables'
  );
}

export function ProductsGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, idx) => (
        <Card key={idx} className="overflow-hidden">
          <div className="aspect-[4/3] animate-pulse bg-surface-subtle" />
          <CardContent className="space-y-3 p-3.5 sm:p-4">
            <div className="h-3.5 w-16 animate-pulse rounded bg-surface-subtle" />
            <div className="h-4 w-full animate-pulse rounded bg-surface-subtle" />
            <div className="h-4 w-24 animate-pulse rounded bg-surface-subtle" />
            <div className="h-9 w-full animate-pulse rounded-lg bg-surface-subtle" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function ProductsCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { items, hydrated } = useProducts();

  const rawCategory = searchParams.get('category');
  const activeCategory: CategoryTab = isValidCategory(rawCategory)
    ? rawCategory
    : 'all';

  const [query, setQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const brandOptions = useMemo(() => {
    const set = new Set<string>(BUSINESS.brands);
    items.forEach((item) => {
      if (item.brand.trim()) set.add(item.brand.trim());
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [items]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const filtered = items.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (
        selectedBrand !== 'all' &&
        product.brand.toLowerCase() !== selectedBrand.toLowerCase()
      ) {
        return false;
      }
      if (q) {
        const matchTitle = product.title.toLowerCase().includes(q);
        const matchBrand = product.brand.toLowerCase().includes(q);
        if (!matchTitle && !matchBrand) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') {
        // "Call for price" (price === 0) always sorts last
        if (a.price === 0 && b.price === 0) return b.createdAt - a.createdAt;
        if (a.price === 0) return 1;
        if (b.price === 0) return -1;
        return a.price - b.price;
      }
      return b.createdAt - a.createdAt;
    });
  }, [items, activeCategory, selectedBrand, query, sortBy]);

  function handleTabChange(nextCategory: CategoryTab) {
    const params = new URLSearchParams(searchParams.toString());
    if (nextCategory === 'all') {
      params.delete('category');
    } else {
      params.set('category', nextCategory);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function resetFilters() {
    setQuery('');
    setSelectedBrand('all');
    setSortBy('newest');
    handleTabChange('all');
  }

  return (
    <div className="space-y-6">
      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Product categories"
        className="flex gap-2 overflow-x-auto pb-1"
      >
        {TABS.map((tab) => {
          const isActive = activeCategory === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.value)}
              className={cn(
                'shrink-0 rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'border-electric-600 bg-electric-600 text-white'
                  : 'border-border bg-white text-slate-700 hover:bg-surface-subtle'
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Search, Brand & Sort Controls */}
      <div className="grid gap-3 rounded-xl border border-border bg-white p-3.5 sm:grid-cols-12 sm:p-4">
        <div className="relative sm:col-span-6">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search laptops, printers, CCTV, brands..."
            aria-label="Search products"
            className="h-10 w-full rounded-lg border border-input bg-surface-muted pl-9 pr-8 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="sm:col-span-3">
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            aria-label="Filter by brand"
            className="h-10 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">All Brands</option>
            {brandOptions.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="h-10 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {!hydrated ? (
        <ProductsGridSkeleton />
      ) : filteredProducts.length === 0 ? (
        <Card className="p-10 text-center">
          <div className="mx-auto max-w-md space-y-4">
            <h2 className="text-lg font-semibold text-navy-900">
              No matching products found
            </h2>
            <p className="text-sm text-muted-foreground">
              Try clearing your search or switching category and brand filters.
            </p>
            <Button variant="outline" onClick={resetFilters}>
              Reset filters
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const priceLabel =
              product.price === 0
                ? 'Call for price'
                : `₹${product.price.toLocaleString('en-IN')}`;

            return (
              <Card
                key={product.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveProduct(product)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveProduct(product);
                  }
                }}
                className="group flex cursor-pointer flex-col overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ProductImage src={product.imageUrl} alt={product.title} />

                <CardContent className="flex flex-1 flex-col justify-between gap-3 p-3.5 sm:p-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        {product.brand}
                      </span>
                      <Badge
                        variant={product.inStock ? 'success' : 'outline'}
                        className="px-2 py-0 text-[10px]"
                      >
                        {product.inStock ? 'In stock' : 'Out of stock'}
                      </Badge>
                    </div>

                    <h2 className="line-clamp-2 text-sm font-semibold leading-snug text-navy-900 group-hover:text-electric-600 sm:text-base">
                      {product.title}
                    </h2>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <p className="text-sm font-bold text-navy-900">
                      {priceLabel}
                    </p>

                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="w-full text-xs"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={whatsappLink(
                          `Hello ${BUSINESS.name}, I would like to enquire about: ${product.title}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageSquare className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="truncate">Enquire on WhatsApp</span>
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </div>
  );
}
