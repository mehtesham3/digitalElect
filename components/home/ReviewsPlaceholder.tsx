import { ExternalLink, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BUSINESS } from '@/config/business';

export function ReviewsPlaceholder() {
  return (
    <section className="border-y border-border bg-white py-14 sm:py-16">
      <div className="container">
        <Card className="border-dashed border-slate-300 bg-surface-muted">
          <CardContent className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="secondary">
                  Placeholder — replace with real Google reviews
                </Badge>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {BUSINESS.rating.score} · {BUSINESS.rating.note}
                </span>
              </div>

              <h2 className="text-xl font-bold text-navy-900 sm:text-2xl">
                Customer Reviews on {BUSINESS.rating.source}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Verified customer reviews from {BUSINESS.rating.source} will be
                added here. Visit our Google Maps listing to read feedback or
                share your experience with {BUSINESS.name}.
              </p>
            </div>

            <div className="shrink-0">
              <Button asChild size="lg">
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Review us on Google</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
