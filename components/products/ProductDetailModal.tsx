'use client';

import { useEffect } from 'react';
import { MessageSquare, Phone, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BUSINESS, telLink, whatsappLink } from '@/config/business';
import type { Product, ProductCategory } from '@/types';
import { ProductImage } from './ProductImage';

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  systems: 'Systems & Capture',
  peripherals: 'Peripherals',
  consumables: 'Consumables',
};

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const primaryPhone = BUSINESS.phones[0];
  const priceLabel =
    product.price === 0
      ? 'Call for price'
      : `₹${product.price.toLocaleString('en-IN')}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <ProductImage
            src={product.imageUrl}
            alt={product.title}
            className="aspect-[16/10]"
            iconClassName="h-12 w-12"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white/90 text-slate-700 shadow-sm hover:bg-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{product.brand}</Badge>
            <Badge>{CATEGORY_LABELS[product.category]}</Badge>
            <Badge variant={product.inStock ? 'success' : 'outline'}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </Badge>
          </div>

          <div className="space-y-1">
            <h2
              id="product-modal-title"
              className="text-xl font-bold text-navy-900"
            >
              {product.title}
            </h2>
            <p className="text-lg font-semibold text-electric-700">
              {priceLabel}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
            <Button asChild size="lg" className="flex-1">
              <a
                href={whatsappLink(
                  `Hello ${BUSINESS.name}, I would like to enquire about: ${product.title}`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Enquire on WhatsApp</span>
              </a>
            </Button>

            {primaryPhone && (
              <Button asChild size="lg" variant="outline">
                <a href={telLink(primaryPhone)}>
                  <Phone className="h-4 w-4" />
                  <span>Call</span>
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
