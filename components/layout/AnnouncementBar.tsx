'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Clock, MapPin, Phone, X } from 'lucide-react';
import { BUSINESS, isOpenNow, telLink } from '@/config/business';
import { cn } from '@/lib/utils';

const DISMISS_KEY = 'de:announcement-dismissed';

export function AnnouncementBar() {
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState(false);
  const [openStatus, setOpenStatus] = useState<boolean | null>(null);

  useEffect(() => {
    setOpenStatus(isOpenNow());
    try {
      if (window.sessionStorage.getItem(DISMISS_KEY) === '1') {
        setDismissed(true);
      }
    } catch {
      // sessionStorage unavailable; keep in-memory state
    }
  }, []);

  if (pathname.startsWith('/admin') || dismissed) {
    return null;
  }

  function handleDismiss() {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <div className="border-b border-navy-800 bg-navy-950 text-xs text-slate-200">
      <div className="container flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-2">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-medium text-white">
            <MapPin className="h-3.5 w-3.5 text-electric-500" />
            <span>
              {BUSINESS.city}, {BUSINESS.stateShort}
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-electric-500" />
            <span>{BUSINESS.hours.display}</span>
            {openStatus !== null && (
              <span
                className={cn(
                  'ml-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold',
                  openStatus
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-slate-700 text-slate-300'
                )}
              >
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    openStatus ? 'bg-emerald-400' : 'bg-slate-400'
                  )}
                />
                {openStatus ? 'Open' : 'Closed'}
              </span>
            )}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {BUSINESS.phones.map((phone) => (
              <a
                key={phone}
                href={telLink(phone)}
                className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-white"
              >
                <Phone className="h-3 w-3 text-electric-500" />
                <span>{phone}</span>
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss announcement bar"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-slate-400 transition-colors hover:bg-navy-800 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
