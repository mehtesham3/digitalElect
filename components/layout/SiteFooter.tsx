'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Clock, ExternalLink, MapPin, Navigation, Phone, Star } from 'lucide-react';
import { BrandMark } from '@/components/brand/BrandMark';
import { useLanguage } from '@/components/i18n/LanguageContext';
import { Button } from '@/components/ui/button';
import { BUSINESS, isOpenNow, telLink, whatsappLink } from '@/config/business';
import { cn } from '@/lib/utils';

const QUICK_LINKS = [
  { href: '/', key: 'home' as const },
  { href: '/products', key: 'products' as const },
  { href: '/services', key: 'services' as const },
  { href: '/contact', key: 'contact' as const },
] as const;

export function SiteFooter() {
  const pathname = usePathname();
  const [openStatus, setOpenStatus] = useState<boolean | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    setOpenStatus(isOpenNow());
  }, []);

  if (pathname.startsWith('/admin')) {
    return (
      <footer className="border-t border-border bg-white py-4 text-center text-xs text-muted-foreground">
        {BUSINESS.name} ({BUSINESS.hindiName}) · Admin Workspace
      </footer>
    );
  }

  const primaryPhone = BUSINESS.phones[0];

  return (
    <footer className="border-t border-navy-800 bg-navy-900 text-slate-200">
      <div className="container py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Embedded Map Card */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-navy-700 bg-navy-950 shadow-lg">
              <div className="h-72 w-full sm:h-80">
                <div className="h-full w-full [filter:invert(90%)_hue-rotate(180deg)_contrast(92%)_saturate(85%)]">
                  <iframe
                    src={BUSINESS.mapsEmbedUrl}
                    title={`${BUSINESS.name} (${BUSINESS.hindiName}) location map`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>

              {/* Overlaid Business Card */}
              <div className="relative z-10 border-t border-navy-700 bg-navy-950/95 p-4 backdrop-blur sm:absolute sm:bottom-3 sm:left-3 sm:right-3 sm:rounded-xl sm:border">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-white">
                      {BUSINESS.name}{' '}
                      <span className="font-devanagari font-medium text-slate-300">
                        / {BUSINESS.hindiName}
                      </span>
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                      <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {BUSINESS.rating.score}
                      </span>
                      <span className="text-slate-400">· {BUSINESS.rating.note}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button asChild size="sm" className="h-8 px-3 text-xs">
                      <a
                        href={BUSINESS.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        <span>{t.footer.getDirections}</span>
                      </a>
                    </Button>
                    {primaryPhone && (
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="h-8 border-navy-700 bg-navy-800 px-3 text-xs text-white hover:bg-navy-700 hover:text-white"
                      >
                        <a href={telLink(primaryPhone)}>
                          <Phone className="h-3.5 w-3.5" />
                          <span>{t.footer.call}</span>
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Store Info & Links */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6">
            <div className="space-y-4">
              <BrandMark tone="light" />

              <div className="space-y-2.5 text-sm">
                <p className="flex items-start gap-2.5 text-slate-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" />
                  <span>
                    {BUSINESS.address}
                    <br />
                    <span className="text-xs text-slate-400">
                      Plus Code: {BUSINESS.plusCode}
                    </span>
                  </span>
                </p>

                <div className="flex items-start gap-2.5 text-slate-300">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" />
                  <div className="space-y-1">
                    <p>{BUSINESS.hours.display}</p>
                    {openStatus !== null && (
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium',
                          openStatus
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-navy-800 text-slate-300'
                        )}
                      >
                        <span
                          className={cn(
                            'h-1.5 w-1.5 rounded-full',
                            openStatus ? 'bg-emerald-400' : 'bg-slate-400'
                          )}
                        />
                        {openStatus ? t.footer.openNow : t.footer.closedNow}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-5 text-sm">
              <div className="space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {t.footer.phoneWhatsapp}
                </h2>
                <ul className="space-y-1.5">
                  {BUSINESS.phones.map((phone) => (
                    <li key={phone}>
                      <a
                        href={telLink(phone)}
                        className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
                      >
                        <Phone className="h-3.5 w-3.5 text-electric-500" />
                        <span>{phone}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-electric-500 hover:underline"
                >
                  <span>{t.footer.chatWhatsapp}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="space-y-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {t.footer.quickLinks}
                </h2>
                <ul className="flex flex-wrap gap-x-4 gap-y-2 text-slate-300">
                  {QUICK_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-white"
                      >
                        {t.nav[link.key]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Brands Strip */}
        <div className="mt-10 border-t border-navy-800 pt-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-400">
            <span className="font-semibold uppercase tracking-wider text-slate-500">
              {t.footer.brands}:
            </span>
            {BUSINESS.brands.map((brand) => (
              <span
                key={brand}
                className="rounded border border-navy-800 bg-navy-950/60 px-2.5 py-1 text-slate-300"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 flex flex-col gap-2 border-t border-navy-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name} ({BUSINESS.hindiName}).{' '}
            {BUSINESS.city}, {BUSINESS.state} {BUSINESS.postalCode}.
          </p>
          <p>{BUSINESS.rating.note}</p>
        </div>
      </div>
    </footer>
  );
}
