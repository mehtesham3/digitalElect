'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Home, MessageSquare, Phone, Wrench, X } from 'lucide-react';
import { useLanguage } from '@/components/i18n/LanguageContext';
import { Button } from '@/components/ui/button';
import { BUSINESS, telLink, whatsappLink } from '@/config/business';
import { cn } from '@/lib/utils';
import { useServices } from '@/store';
import { useRequestDrawer } from './RequestDrawerContext';

interface FormErrors {
  name?: string;
  phone?: string;
  services?: string;
}

export function RequestDrawer() {
  const { open, preselectedService, closeDrawer } = useRequestDrawer();
  const { items: services, hydrated } = useServices();
  const { t } = useLanguage();

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [visitNeeded, setVisitNeeded] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    if (preselectedService) {
      setSelectedServices((prev) =>
        prev.includes(preselectedService) ? prev : [...prev, preselectedService]
      );
    }
    setErrors({});
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, preselectedService, closeDrawer]);

  if (!open) return null;

  const primaryPhone = BUSINESS.phones[0];

  function toggleService(serviceName: string) {
    setSelectedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
    setErrors((prev) => ({ ...prev, services: undefined }));
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (selectedServices.length === 0 && note.trim().length === 0) {
      next.services = 'Select at least one service or describe your issue below.';
    }
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const lines = [
      `Hello ${BUSINESS.name} (${BUSINESS.hindiName}),`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      selectedServices.length > 0
        ? `Services: ${selectedServices.join(', ')}`
        : null,
      `Home/office visit needed: ${visitNeeded ? 'Yes' : 'No'}`,
      note.trim() ? `Problem note: ${note.trim()}` : null,
    ].filter(Boolean);

    const url = whatsappLink(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-navy-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-drawer-title"
      onClick={closeDrawer}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-electric-50 text-electric-600">
              <Wrench className="h-4 w-4" />
            </span>
            <div>
              <h2
                id="request-drawer-title"
                className="text-base font-semibold text-navy-900"
              >
                {t.forms.drawerTitle}
              </h2>
              <p className="text-xs text-muted-foreground">{BUSINESS.name}</p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeDrawer}
            aria-label="Close request drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-slate-600 hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4 sm:px-5">
            {/* Services Checkboxes */}
            <fieldset className="space-y-2.5">
              <legend className="text-sm font-semibold text-navy-900">
                {t.forms.selectServices}
              </legend>

              {!hydrated ? (
                <div className="space-y-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-10 animate-pulse rounded-lg bg-surface-subtle"
                    />
                  ))}
                </div>
              ) : services.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  No services listed yet. Describe your requirement below.
                </p>
              ) : (
                <div className="grid gap-2">
                  {services.map((service) => {
                    const checked = selectedServices.includes(service.name);
                    return (
                      <label
                        key={service.id}
                        className={cn(
                          'flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-colors',
                          checked
                            ? 'border-electric-600 bg-electric-50/70 text-navy-900'
                            : 'border-border bg-white text-slate-700 hover:bg-surface-muted'
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleService(service.name)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={cn(
                            'flex h-4 w-4 shrink-0 items-center justify-center rounded border',
                            checked
                              ? 'border-electric-600 bg-electric-600 text-white'
                              : 'border-slate-300 bg-white'
                          )}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                        <span className="font-medium">{service.name}</span>
                      </label>
                    );
                  })}
                </div>
              )}

              {errors.services && (
                <p className="text-xs font-medium text-destructive" role="alert">
                  {errors.services}
                </p>
              )}
            </fieldset>

            {/* Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="req-name"
                className="block text-sm font-medium text-navy-900"
              >
                {t.forms.yourName} <span className="text-destructive">*</span>
              </label>
              <input
                id="req-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Enter your name"
                className="h-11 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {errors.name && (
                <p className="text-xs font-medium text-destructive" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label
                htmlFor="req-phone"
                className="block text-sm font-medium text-navy-900"
              >
                {t.forms.phoneLabel} <span className="text-destructive">*</span>
              </label>
              <input
                id="req-phone"
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="10-digit mobile number"
                className="h-11 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {errors.phone && (
                <p className="text-xs font-medium text-destructive" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Home / Office Visit Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={visitNeeded}
              onClick={() => setVisitNeeded((prev) => !prev)}
              className={cn(
                'flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                visitNeeded
                  ? 'border-electric-600 bg-electric-50/60 text-navy-900'
                  : 'border-border bg-white text-slate-700'
              )}
            >
              <span className="flex items-center gap-2.5 font-medium">
                <Home className="h-4 w-4 text-electric-600" />
                <span>{t.forms.visitNeeded}</span>
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  'inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors',
                  visitNeeded ? 'bg-electric-600' : 'bg-slate-300'
                )}
              >
                <span
                  className={cn(
                    'h-5 w-5 rounded-full bg-white shadow transition-transform',
                    visitNeeded ? 'translate-x-5' : 'translate-x-0'
                  )}
                />
              </span>
            </button>

            {/* Problem Note */}
            <div className="space-y-1.5">
              <label
                htmlFor="req-note"
                className="block text-sm font-medium text-navy-900"
              >
                {t.forms.problemNote}
              </label>
              <textarea
                id="req-note"
                rows={3}
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  setErrors((prev) => ({ ...prev, services: undefined }));
                }}
                placeholder="Describe device model, issue, or location (English or हिन्दी)"
                className="w-full rounded-lg border border-input bg-surface-muted p-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="space-y-2 border-t border-border bg-surface-muted p-4 sm:px-5">
            <Button type="submit" size="lg" className="w-full">
              <MessageSquare className="h-4 w-4" />
              <span>{t.forms.sendWhatsapp}</span>
            </Button>

            {primaryPhone && (
              <Button
                asChild
                type="button"
                size="sm"
                variant="ghost"
                className="w-full text-slate-600"
              >
                <a href={telLink(primaryPhone)}>
                  <Phone className="h-3.5 w-3.5" />
                  <span>Or call {primaryPhone}</span>
                </a>
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
