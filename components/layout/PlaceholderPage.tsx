import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BUSINESS } from '@/config/business';

interface PlaceholderPageProps {
  route: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
}

export function PlaceholderPage({
  route,
  title,
  description,
  backHref = '/',
  backLabel = 'Back to Home',
}: PlaceholderPageProps) {
  return (
    <section className="container py-14 sm:py-20">
      <Card className="mx-auto max-w-2xl">
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{route}</Badge>
            <Badge variant="secondary">{BUSINESS.name}</Badge>
          </div>
          <CardTitle className="text-2xl font-bold text-navy-900 sm:text-3xl">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href={backHref}>{backLabel}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Contact Store</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
