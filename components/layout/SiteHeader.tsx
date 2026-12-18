'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Languages, Menu, Phone, Wrench, X } from 'lucide-react';
import { BrandMark } from '@/components/brand/BrandMark';
import { useLanguage } from '@/components/i18n/LanguageContext';
import { Button } from '@/components/ui/button';
import { BUSINESS, telLink } from '@/config/business';
import { cn } from '@/lib/utils';
import { useRequestDrawer } from './RequestDrawerContext';

const NAV_LINKS = [
  { href: '/', key: 'home' as const },
  { href: '/products', key: 'products' as const },
  { href: '/services', key: 'services' as const },
  { href: '/contact', key: 'contact' as const },
] as const;

function isRouteActive(pathname: string, href: string): boolean {
  const normalized = pathname.endsWith('/') && pathname.length > 1
    ? pathname.slice(0, -1)
    : pathname;
  if (href === '/') return normalized === '/';
  return normalized === href || normalized.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openDrawer } = useRequestDrawer();
  const { locale, t, toggleLocale } = useLanguage();

  const primaryPhone = BUSINESS.phones[0];

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/85 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandMark tone="dark" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-electric-50 text-electric-700'
                    : 'text-slate-700 hover:bg-surface-subtle hover:text-navy-900'
                )}
              >
                {t.nav[item.key]}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={toggleLocale}
            aria-label="Switch language between English and Hindi"
            className="font-devanagari text-xs font-semibold text-slate-700"
          >
            <Languages className="h-4 w-4 text-electric-600" />
            <span>{locale === 'en' ? 'हिंदी' : 'EN'}</span>
          </Button>
          {primaryPhone && (
            <Button asChild size="sm" variant="outline">
              <a href={telLink(primaryPhone)}>
                <Phone className="h-4 w-4" />
                <span>{t.nav.call}</span>
              </a>
            </Button>
          )}
          <Button size="sm" onClick={() => openDrawer()}>
            <Wrench className="h-4 w-4" />
            <span>{t.nav.requestRepair}</span>
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language between English and Hindi"
            className="inline-flex h-10 items-center gap-1 rounded-lg border border-border px-2.5 font-devanagari text-xs font-semibold text-slate-700"
          >
            <Languages className="h-3.5 w-3.5 text-electric-600" />
            <span>{locale === 'en' ? 'हिंदी' : 'EN'}</span>
          </button>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-slate-700"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-lg px-3 py-2.5 text-base font-medium transition-colors',
                    active
                      ? 'bg-electric-50 text-electric-700'
                      : 'text-slate-700 hover:bg-surface-subtle'
                  )}
                >
                  {t.nav[item.key]}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid gap-2.5 border-t border-border pt-4">
            <Button
              className="w-full"
              size="lg"
              onClick={() => {
                setMobileOpen(false);
                openDrawer();
              }}
            >
              <Wrench className="h-4 w-4" />
              <span>{t.nav.requestRepair}</span>
            </Button>
            {primaryPhone && (
              <Button asChild className="w-full" size="lg" variant="outline">
                <a href={telLink(primaryPhone)}>
                  <Phone className="h-4 w-4" />
                  <span>
                    {t.nav.call} {primaryPhone}
                  </span>
                </a>
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
