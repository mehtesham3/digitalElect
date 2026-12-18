import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BUSINESS } from '@/config/business';

export default function NotFound() {
  return (
    <section className="container py-20 text-center">
      <div className="mx-auto max-w-md space-y-5">
        <p className="text-sm font-semibold uppercase tracking-wider text-electric-600">
          404 · Page Not Found
        </p>
        <h1 className="text-3xl font-bold text-navy-900">
          This page could not be found
        </h1>
        <p className="text-base text-muted-foreground">
          Return to {BUSINESS.name} home or browse our products and services.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/products">View Products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
