'use client';

import { ArrowUpCircle, Camera, Wrench } from 'lucide-react';
import { useRequestDrawer } from '@/components/layout/RequestDrawerContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useServices } from '@/store';
import type { ServiceClassification } from '@/types';

const CLASSIFICATION_GROUPS: {
  key: ServiceClassification;
  label: string;
  subtitle: string;
  icon: typeof Wrench;
}[] = [
  {
    key: 'repair',
    label: 'Repair',
    subtitle: 'Laptop, desktop, and printer diagnostics & servicing.',
    icon: Wrench,
  },
  {
    key: 'installation',
    label: 'Installation',
    subtitle: 'On-site CCTV camera and networking setup.',
    icon: Camera,
  },
  {
    key: 'upgrade',
    label: 'Upgrade',
    subtitle: 'Custom PC assembly, RAM, and SSD performance upgrades.',
    icon: ArrowUpCircle,
  },
];

function ServicesSkeleton() {
  return (
    <div className="space-y-10">
      {Array.from({ length: 3 }).map((_, groupIdx) => (
        <div key={groupIdx} className="space-y-4">
          <div className="h-7 w-40 animate-pulse rounded bg-surface-subtle" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 2 }).map((__, cardIdx) => (
              <Card key={cardIdx} className="h-48 animate-pulse bg-white" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ServicesDirectory() {
  const { items, hydrated } = useServices();
  const { openDrawer } = useRequestDrawer();

  if (!hydrated) {
    return <ServicesSkeleton />;
  }

  return (
    <div className="space-y-12">
      {CLASSIFICATION_GROUPS.map((group) => {
        const Icon = group.icon;
        const groupServices = items.filter(
          (service) => service.classification === group.key
        );

        return (
          <section key={group.key} className="space-y-5">
            <div className="flex flex-col gap-1 border-b border-border pb-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-electric-50 text-electric-600">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-navy-900">
                    {group.label}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {group.subtitle}
                  </p>
                </div>
              </div>
              <Badge variant="secondary" className="self-start sm:self-center">
                {groupServices.length} service
                {groupServices.length === 1 ? '' : 's'}
              </Badge>
            </div>

            {groupServices.length === 0 ? (
              <Card className="p-6 text-sm text-muted-foreground">
                No services currently listed under {group.label}.
              </Card>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {groupServices.map((service) => (
                  <Card
                    key={service.id}
                    className="flex flex-col justify-between bg-white transition-shadow hover:shadow-md"
                  >
                    <CardHeader className="space-y-2 pb-3">
                      <Badge className="w-fit capitalize">
                        {service.classification}
                      </Badge>
                      <CardTitle className="text-lg text-navy-900">
                        {service.name}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="flex flex-1 flex-col justify-between gap-5">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>

                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => openDrawer(service.name)}
                      >
                        Request this service
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
