'use client';

import { usePathname } from 'next/navigation';
import { MessageSquare, Navigation, Phone } from 'lucide-react';
import { BUSINESS, telLink, whatsappLink } from '@/config/business';

export function MobileBottomBar() {
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) {
    return null;
  }

  const primaryPhone = BUSINESS.phones[0];

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-3 divide-x divide-border">
        {primaryPhone ? (
          <a
            href={telLink(primaryPhone)}
            className="flex h-14 flex-col items-center justify-center gap-0.5 text-xs font-semibold text-navy-900 active:bg-surface-subtle"
          >
            <Phone className="h-4 w-4 text-electric-600" />
            <span>Call</span>
          </a>
        ) : (
          <span className="flex h-14 items-center justify-center text-xs text-muted-foreground">
            Call
          </span>
        )}

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 flex-col items-center justify-center gap-0.5 text-xs font-semibold text-navy-900 active:bg-surface-subtle"
        >
          <MessageSquare className="h-4 w-4 text-emerald-600" />
          <span>WhatsApp</span>
        </a>

        <a
          href={BUSINESS.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 flex-col items-center justify-center gap-0.5 text-xs font-semibold text-navy-900 active:bg-surface-subtle"
        >
          <Navigation className="h-4 w-4 text-electric-600" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
