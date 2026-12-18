'use client';

import { useRef, useState, type ChangeEvent } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Download,
  Package,
  RotateCcw,
  Upload,
  Wrench,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import seedData from '@/data/seed.json';
import { exportData, importData, useProducts, useServices } from '@/store';
import type { Product, Service } from '@/types';

export function AdminOverview() {
  const products = useProducts();
  const services = useServices();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const hydrated = products.hydrated && services.hydrated;
  const inStockCount = products.items.filter((p) => p.inStock).length;

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setStatusMessage(null);
    try {
      const result = await importData(file);
      if (result.imported) {
        setStatusMessage({
          type: 'success',
          text: `Imported ${result.productsCount} products and ${result.servicesCount} services.`,
        });
      }
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to import JSON file.',
      });
    }
  }

  function handleResetToSeed() {
    const confirmed = window.confirm(
      'Reset all products and services back to the original sample seed data? Current changes will be replaced.'
    );
    if (!confirmed) return;

    products.replaceAll(seedData.products as Product[]);
    services.replaceAll(seedData.services as Service[]);
    setStatusMessage({
      type: 'success',
      text: 'Catalog reset to sample seed data.',
    });
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-navy-900">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Manage your store inventory, repair services, and JSON backups.
        </p>
      </div>

      {/* Counts */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base text-navy-900">Products</CardTitle>
            <Package className="h-5 w-5 text-electric-600" />
          </CardHeader>
          <CardContent className="space-y-3">
            {!hydrated ? (
              <div className="h-9 w-24 animate-pulse rounded bg-surface-subtle" />
            ) : (
              <div>
                <p className="text-3xl font-bold text-navy-900">
                  {products.items.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {inStockCount} in stock · {products.items.length - inStockCount}{' '}
                  out of stock
                </p>
              </div>
            )}
            <Link
              href="/admin/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-electric-600 hover:underline"
            >
              <span>Manage products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base text-navy-900">Services</CardTitle>
            <Wrench className="h-5 w-5 text-electric-600" />
          </CardHeader>
          <CardContent className="space-y-3">
            {!hydrated ? (
              <div className="h-9 w-24 animate-pulse rounded bg-surface-subtle" />
            ) : (
              <div>
                <p className="text-3xl font-bold text-navy-900">
                  {services.items.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  Repair, installation &amp; upgrade offerings
                </p>
              </div>
            )}
            <Link
              href="/admin/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-electric-600 hover:underline"
            >
              <span>Manage services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Backup & Reset */}
      <Card className="bg-white">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-navy-900">
            Backup &amp; Restore
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Export a JSON backup of your catalog or restore from a saved file.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {statusMessage && (
            <div
              role="status"
              className={
                statusMessage.type === 'error'
                  ? 'rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800'
                  : 'rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-900'
              }
            >
              {statusMessage.text}
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <Button onClick={exportData} disabled={!hydrated}>
              <Download className="h-4 w-4" />
              <span>Export JSON</span>
            </Button>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              disabled={!hydrated}
            >
              <Upload className="h-4 w-4" />
              <span>Import JSON</span>
            </Button>

            <Button
              variant="outline"
              onClick={handleResetToSeed}
              disabled={!hydrated}
              className="border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset to sample data</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
