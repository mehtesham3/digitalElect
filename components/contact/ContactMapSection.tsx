import { MapPin, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BUSINESS } from '@/config/business';

export function ContactMapSection() {
  return (
    <div className="space-y-5">
      <Card className="overflow-hidden bg-white">
        <div className="h-80 w-full bg-navy-950 sm:h-96">
          <div className="h-full w-full [filter:invert(90%)_hue-rotate(180deg)_contrast(92%)_saturate(85%)]">
            <iframe
              src={BUSINESS.mapsEmbedUrl}
              title={`${BUSINESS.name} (${BUSINESS.hindiName}) map`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </div>

        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-navy-900">
              {BUSINESS.name} ({BUSINESS.hindiName})
            </p>
            <p className="text-muted-foreground">
              Plus Code: {BUSINESS.plusCode} · {BUSINESS.city},{' '}
              {BUSINESS.stateShort} {BUSINESS.postalCode}
            </p>
          </div>

          <Button asChild size="lg" className="shrink-0">
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation className="h-4 w-4" />
              <span>Get Directions</span>
            </a>
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base text-navy-900">
            <MapPin className="h-4 w-4 text-electric-600" />
            <span>How to Find Us</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm leading-relaxed text-muted-foreground">
          {BUSINESS.directionsNote}
        </CardContent>
      </Card>
    </div>
  );
}
