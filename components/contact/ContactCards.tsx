'use client';

import { useEffect, useState } from 'react';
import { Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BUSINESS, isOpenNow, telLink, whatsappLink } from '@/config/business';
import { cn } from '@/lib/utils';

export function ContactCards() {
  const [openStatus, setOpenStatus] = useState<boolean | null>(null);

  useEffect(() => {
    setOpenStatus(isOpenNow());
  }, []);

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {/* Phones & WhatsApp */}
      <Card className="bg-white md:col-span-2">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg text-navy-900">
            <Phone className="h-4 w-4 text-electric-600" />
            <span>Phone &amp; WhatsApp</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          {BUSINESS.phones.map((phone) => (
            <div
              key={phone}
              className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-surface-muted p-4"
            >
              <p className="text-base font-semibold tracking-tight text-navy-900">
                {phone}
              </p>
              <div className="flex gap-2">
                <Button asChild size="sm" className="flex-1">
                  <a href={telLink(phone)}>
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call</span>
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline" className="flex-1">
                  <a
                    href={whatsappLink(undefined, phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-emerald-600" />
                    <span>WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Address & Email */}
      <Card className="bg-white">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg text-navy-900">
            <MapPin className="h-4 w-4 text-electric-600" />
            <span>Store Address &amp; Email</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="space-y-1">
            <p className="font-medium text-navy-900">{BUSINESS.address}</p>
            <p className="text-xs text-muted-foreground">
              Plus Code: {BUSINESS.plusCode}
            </p>
          </div>
          <div className="flex items-center gap-2 border-t border-border pt-3 text-muted-foreground">
            <Mail className="h-4 w-4 shrink-0 text-electric-600" />
            <span>{BUSINESS.email}</span>
          </div>
        </CardContent>
      </Card>

      {/* Opening Hours */}
      <Card className="bg-white">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg text-navy-900">
            <Clock className="h-4 w-4 text-electric-600" />
            <span>Store Hours</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p className="text-base font-medium text-navy-900">
            {BUSINESS.hours.display}
          </p>
          <p className="text-xs text-muted-foreground">
            Timezone: {BUSINESS.hours.timezone}
          </p>
          {openStatus !== null && (
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold',
                openStatus
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-slate-100 text-slate-700'
              )}
            >
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  openStatus ? 'bg-emerald-500' : 'bg-slate-400'
                )}
              />
              {openStatus ? 'Open now' : 'Closed now'}
            </span>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
