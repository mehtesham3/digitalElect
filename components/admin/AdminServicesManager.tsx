'use client';

import { useState, type FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useServices } from '@/store';
import type { Service, ServiceClassification } from '@/types';

const CLASSIFICATIONS: { value: ServiceClassification; label: string }[] = [
  { value: 'repair', label: 'Repair' },
  { value: 'installation', label: 'Installation' },
  { value: 'upgrade', label: 'Upgrade' },
];

function generateServiceId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `svc-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `svc-${Date.now()}`;
}

export function AdminServicesManager() {
  const { items, hydrated, add, remove } = useServices();

  const [name, setName] = useState('');
  const [classification, setClassification] =
    useState<ServiceClassification>('repair');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    description?: string;
  }>({});

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: { name?: string; description?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Enter a service name (at least 2 characters).';
    }
    if (description.trim().length < 5) {
      nextErrors.description = 'Enter a short description (at least 5 characters).';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const newService: Service = {
      id: generateServiceId(),
      name: name.trim(),
      classification,
      description: description.trim(),
      createdAt: Date.now(),
    };

    add(newService);
    setName('');
    setClassification('repair');
    setDescription('');
    setErrors({});
  }

  function handleDelete(service: Service) {
    const confirmed = window.confirm(
      `Delete service "${service.name}"?`
    );
    if (!confirmed) return;
    remove(service.id);
  }

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-navy-900">Manage Services</h1>
        <p className="text-sm text-muted-foreground">
          Add or remove services shown on the public /services page and Request
          Drawer.
        </p>
      </div>

      {/* Add Service Form */}
      <Card className="bg-white">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg text-navy-900">
            Add New Service
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="svc-name"
                  className="block text-sm font-medium text-navy-900"
                >
                  Service Name <span className="text-destructive">*</span>
                </label>
                <input
                  id="svc-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="e.g. Laptop Keyboard Replacement"
                  className="h-11 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {errors.name && (
                  <p className="text-xs font-medium text-destructive" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="svc-class"
                  className="block text-sm font-medium text-navy-900"
                >
                  Classification
                </label>
                <select
                  id="svc-class"
                  value={classification}
                  onChange={(e) =>
                    setClassification(e.target.value as ServiceClassification)
                  }
                  className="h-11 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {CLASSIFICATIONS.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="svc-desc"
                className="block text-sm font-medium text-navy-900"
              >
                Description <span className="text-destructive">*</span>
              </label>
              <textarea
                id="svc-desc"
                rows={3}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  setErrors((prev) => ({ ...prev, description: undefined }));
                }}
                placeholder="Brief summary of what is included..."
                className="w-full rounded-lg border border-input bg-surface-muted p-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {errors.description && (
                <p className="text-xs font-medium text-destructive" role="alert">
                  {errors.description}
                </p>
              )}
            </div>

            <Button type="submit" size="lg">
              Save Service
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Services List */}
      <Card className="bg-white">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-navy-900">
            Services List ({items.length})
          </CardTitle>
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
          ) : items.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No services listed yet.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {items.map((service) => (
                <div
                  key={service.id}
                  className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="capitalize">
                        {service.classification}
                      </Badge>
                      <p className="font-semibold text-navy-900">
                        {service.name}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {service.description}
                    </p>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => handleDelete(service)}
                    aria-label={`Delete ${service.name}`}
                    className="self-start border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800 sm:self-center"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
