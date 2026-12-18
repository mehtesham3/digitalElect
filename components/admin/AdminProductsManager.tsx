'use client';

import { useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  MessageSquare,
  Pencil,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { ProductImage } from '@/components/products/ProductImage';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BUSINESS } from '@/config/business';
import { cn } from '@/lib/utils';
import { useProducts } from '@/store';
import type { Product, ProductCategory } from '@/types';

const CATEGORIES: { value: ProductCategory; label: string }[] = [
  { value: 'systems', label: 'Systems & Capture' },
  { value: 'peripherals', label: 'Peripherals' },
  { value: 'consumables', label: 'Consumables' },
];

interface FormErrors {
  title?: string;
  brand?: string;
  price?: string;
  imageUrl?: string;
}

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now()}`;
}

export function AdminProductsManager() {
  const { items, hydrated, add, remove } = useProducts();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingCreatedAt, setEditingCreatedAt] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState<string>(BUSINESS.brands[0] ?? 'HP');
  const [category, setCategory] = useState<ProductCategory>('systems');
  const [priceInput, setPriceInput] = useState('0');
  const [inStock, setInStock] = useState(true);
  const [imageUrl, setImageUrl] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [search, setSearch] = useState('');

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    const sorted = [...items].sort((a, b) => b.createdAt - a.createdAt);
    if (!q) return sorted;
    return sorted.filter(
      (p) =>
        p.title.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
    );
  }, [items, search]);

  const parsedPrice = Number(priceInput.trim() === '' ? '0' : priceInput.trim());
  const previewPriceLabel =
    Number.isFinite(parsedPrice) && parsedPrice > 0
      ? `₹${Math.floor(parsedPrice).toLocaleString('en-IN')}`
      : 'Call for price';

  function resetForm() {
    setEditingId(null);
    setEditingCreatedAt(null);
    setTitle('');
    setBrand(BUSINESS.brands[0] ?? 'HP');
    setCategory('systems');
    setPriceInput('0');
    setInStock(true);
    setImageUrl('');
    setErrors({});
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (title.trim().length < 2) {
      next.title = 'Enter a product title (at least 2 characters).';
    }
    if (!brand.trim()) {
      next.brand = 'Select a brand.';
    }
    const rawPrice = priceInput.trim() === '' ? '0' : priceInput.trim();
    const num = Number(rawPrice);
    if (!Number.isInteger(num) || num < 0) {
      next.price = 'Price must be a whole number (0 for "Call for price").';
    }
    const trimmedUrl = imageUrl.trim();
    if (
      trimmedUrl &&
      !trimmedUrl.startsWith('http://') &&
      !trimmedUrl.startsWith('https://') &&
      !trimmedUrl.startsWith('/')
    ) {
      next.imageUrl = 'Image URL must start with https://, http://, or /.';
    }
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const numericPrice = Number(priceInput.trim() === '' ? '0' : priceInput.trim());

    const product: Product = {
      id: editingId ?? generateId('prod'),
      title: title.trim(),
      brand: brand.trim(),
      category,
      price: numericPrice,
      inStock,
      imageUrl: imageUrl.trim(),
      createdAt: editingCreatedAt ?? Date.now(),
    };

    add(product);
    resetForm();
  }

  function handleEdit(product: Product) {
    setEditingId(product.id);
    setEditingCreatedAt(product.createdAt);
    setTitle(product.title);
    setBrand(product.brand);
    setCategory(product.category);
    setPriceInput(String(product.price));
    setInStock(product.inStock);
    setImageUrl(product.imageUrl);
    setErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleDelete(product: Product) {
    const confirmed = window.confirm(
      `Delete "${product.title}" from the catalog?`
    );
    if (!confirmed) return;
    remove(product.id);
    if (editingId === product.id) {
      resetForm();
    }
  }

  function handleToggleStock(product: Product) {
    add({
      ...product,
      inStock: !product.inStock,
    });
  }

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-navy-900">Manage Products</h1>
        <p className="text-sm text-muted-foreground">
          Add, edit, or toggle stock status. Changes appear immediately on the
          storefront.
        </p>
      </div>

      {/* Form + Live Storefront Card Preview */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="bg-white lg:col-span-8">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg text-navy-900">
              {editingId ? 'Edit Product' : 'Add New Product'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="prod-title"
                  className="block text-sm font-medium text-navy-900"
                >
                  Title <span className="text-destructive">*</span>
                </label>
                <input
                  id="prod-title"
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setErrors((prev) => ({ ...prev, title: undefined }));
                  }}
                  placeholder="e.g. HP 15s Core i5 Laptop"
                  className="h-11 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {errors.title && (
                  <p className="text-xs font-medium text-destructive" role="alert">
                    {errors.title}
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="prod-brand"
                    className="block text-sm font-medium text-navy-900"
                  >
                    Brand
                  </label>
                  <select
                    id="prod-brand"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="h-11 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {BUSINESS.brands.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                    {!BUSINESS.brands.includes(brand) && brand && (
                      <option value={brand}>{brand}</option>
                    )}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="prod-category"
                    className="block text-sm font-medium text-navy-900"
                  >
                    Category
                  </label>
                  <select
                    id="prod-category"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as ProductCategory)
                    }
                    className="h-11 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="prod-price"
                    className="block text-sm font-medium text-navy-900"
                  >
                    Price (₹, 0 = Call for price)
                  </label>
                  <input
                    id="prod-price"
                    type="number"
                    min={0}
                    step={1}
                    inputMode="numeric"
                    value={priceInput}
                    onChange={(e) => {
                      setPriceInput(e.target.value);
                      setErrors((prev) => ({ ...prev, price: undefined }));
                    }}
                    className="h-11 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  {errors.price && (
                    <p
                      className="text-xs font-medium text-destructive"
                      role="alert"
                    >
                      {errors.price}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-12 sm:items-end">
                <div className="space-y-1.5 sm:col-span-8">
                  <label
                    htmlFor="prod-image"
                    className="block text-sm font-medium text-navy-900"
                  >
                    Image URL (optional)
                  </label>
                  <input
                    id="prod-image"
                    type="url"
                    value={imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setErrors((prev) => ({ ...prev, imageUrl: undefined }));
                    }}
                    placeholder="https://... or /images/..."
                    className="h-11 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  {errors.imageUrl && (
                    <p
                      className="text-xs font-medium text-destructive"
                      role="alert"
                    >
                      {errors.imageUrl}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-4">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={inStock}
                    onClick={() => setInStock((prev) => !prev)}
                    className={cn(
                      'flex h-11 w-full items-center justify-between rounded-lg border px-3 text-sm font-medium transition-colors',
                      inStock
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-border bg-surface-muted text-slate-700'
                    )}
                  >
                    <span>{inStock ? 'In Stock' : 'Out of Stock'}</span>
                    <span
                      className={cn(
                        'flex h-5 w-5 items-center justify-center rounded',
                        inStock
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-300 text-white'
                      )}
                    >
                      {inStock ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <X className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button type="submit" size="lg">
                  {editingId ? 'Update Product' : 'Save Product'}
                </Button>
                {editingId && (
                  <Button
                    type="button"
                    size="lg"
                    variant="outline"
                    onClick={resetForm}
                  >
                    Cancel Edit
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Live Storefront Card Preview */}
        <div className="space-y-2 lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Storefront Card Preview
          </p>
          <Card className="overflow-hidden bg-white">
            <ProductImage src={imageUrl} alt={title || 'Product preview'} />
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {brand || 'Brand'}
                </span>
                <Badge
                  variant={inStock ? 'success' : 'outline'}
                  className="px-2 py-0 text-[10px]"
                >
                  {inStock ? 'In stock' : 'Out of stock'}
                </Badge>
              </div>
              <h3 className="line-clamp-2 text-base font-semibold text-navy-900">
                {title.trim() || 'Product Title Preview'}
              </h3>
              <p className="text-sm font-bold text-navy-900">
                {previewPriceLabel}
              </p>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="pointer-events-none w-full text-xs"
              >
                <MessageSquare className="h-3.5 w-3.5 text-emerald-600" />
                <span>Enquire on WhatsApp</span>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Inventory List */}
      <Card className="bg-white">
        <CardHeader className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-lg text-navy-900">
            Inventory ({items.length})
          </CardTitle>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search inventory..."
              aria-label="Search inventory"
              className="h-10 w-full rounded-lg border border-input bg-surface-muted pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </CardHeader>

        <CardContent>
          {!hydrated ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-16 animate-pulse rounded-lg bg-surface-subtle"
                />
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No products match your search.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {filteredItems.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold uppercase text-slate-500">
                        {product.brand}
                      </span>
                      <Badge variant="secondary" className="text-[11px]">
                        {product.category}
                      </Badge>
                    </div>
                    <p className="truncate font-semibold text-navy-900">
                      {product.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {product.price === 0
                        ? 'Call for price'
                        : `₹${product.price.toLocaleString('en-IN')}`}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={product.inStock ? 'secondary' : 'outline'}
                      onClick={() => handleToggleStock(product)}
                      className={cn(
                        'h-9 text-xs',
                        product.inStock
                          ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                          : 'text-slate-600'
                      )}
                    >
                      {product.inStock ? 'In stock' : 'Out of stock'}
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(product)}
                      aria-label={`Edit ${product.title}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(product)}
                      aria-label={`Delete ${product.title}`}
                      className="border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
