import Link from 'next/link';
import { ArrowRight, Camera, Cpu, Laptop } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const SERVICE_PILLARS = [
  {
    title: 'Laptop & Printer Repair',
    icon: Laptop,
    description:
      'Screen replacement, chip-level diagnostics, tune-ups, and printer servicing & ink refill.',
  },
  {
    title: 'On-Site Installation',
    icon: Camera,
    description:
      'On-site CCTV camera and home or office networking installation across Singrauli.',
  },
  {
    title: 'Custom PC Upgrades',
    icon: Cpu,
    description:
      'Custom CPU assembly along with RAM and SSD upgrades tailored to your workload.',
  },
] as const;

export function ServicesShowcase() {
  return (
    <section className="container py-14 sm:py-20">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-electric-600">
            What We Do
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            Repair, Installation &amp; Upgrade Services
          </h2>
        </div>

        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 hover:underline"
        >
          <span>View all services</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {SERVICE_PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.title}
              className="flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <CardHeader className="space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric-50 text-electric-600">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-xl text-navy-900">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-electric-600 hover:underline"
                >
                  <span>Explore service details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
