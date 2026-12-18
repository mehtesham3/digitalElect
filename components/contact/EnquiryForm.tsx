'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageSquare, Send } from 'lucide-react';
import { useLanguage } from '@/components/i18n/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BUSINESS, whatsappLink } from '@/config/business';

const TOPICS = [
  'Product Enquiry',
  'Laptop / Printer Repair',
  'On-Site CCTV / Networking',
  'Custom PC Upgrade',
  'Other',
] as const;

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function EnquiryForm() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (message.trim().length < 5) {
      next.message = 'Please enter a brief message (at least 5 characters).';
    }
    return next;
  }

  function buildWhatsAppUrl(): string {
    const text = [
      `Hello ${BUSINESS.name} (${BUSINESS.hindiName}),`,
      `Topic: ${topic}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Message: ${message.trim()}`,
    ].join('\n');
    return whatsappLink(text);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmittedNotice(null);

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (BUSINESS.web3formsAccessKey) {
      setSubmitting(true);
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: BUSINESS.web3formsAccessKey,
            subject: `[${BUSINESS.name}] ${topic}`,
            name: name.trim(),
            phone: phone.trim(),
            topic,
            message: message.trim(),
          }),
        });
        if (res.ok) {
          setSubmittedNotice(
            'Your enquiry has been sent. You can also continue on WhatsApp if you need a faster reply.'
          );
          setSubmitting(false);
          return;
        }
      } catch {
        // Fall through to WhatsApp if Web3Forms request fails
      } finally {
        setSubmitting(false);
      }
    }

    window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
  }

  return (
    <Card className="bg-white">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl text-navy-900">{t.forms.enquiryTitle}</CardTitle>
        <p className="text-sm text-muted-foreground">
          Fill in your details to send a pre-filled WhatsApp message to{' '}
          {BUSINESS.name}.
        </p>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-navy-900"
              >
                {t.forms.yourName} <span className="text-destructive">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Your full name"
                className="h-11 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {errors.name && (
                <p className="text-xs font-medium text-destructive" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-phone"
                className="block text-sm font-medium text-navy-900"
              >
                {t.forms.phoneLabel} <span className="text-destructive">*</span>
              </label>
              <input
                id="contact-phone"
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="10-digit mobile number"
                className="h-11 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {errors.phone && (
                <p className="text-xs font-medium text-destructive" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-topic"
              className="block text-sm font-medium text-navy-900"
            >
              {t.forms.topic}
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="h-11 w-full rounded-lg border border-input bg-surface-muted px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {TOPICS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-navy-900"
            >
              {t.forms.message} <span className="text-destructive">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              placeholder="Tell us what product or service you are looking for..."
              className="w-full rounded-lg border border-input bg-surface-muted p-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {errors.message && (
              <p className="text-xs font-medium text-destructive" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          {submittedNotice && (
            <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{submittedNotice}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <Button type="submit" size="lg" disabled={submitting}>
              {BUSINESS.web3formsAccessKey ? (
                <Send className="h-4 w-4" />
              ) : (
                <MessageSquare className="h-4 w-4" />
              )}
              <span>
                {submitting
                  ? 'Sending...'
                  : BUSINESS.web3formsAccessKey
                    ? 'Send Enquiry'
                    : t.forms.sendWhatsapp}
              </span>
            </Button>

            {BUSINESS.web3formsAccessKey && (
              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={() => {
                  const nextErrors = validate();
                  if (Object.keys(nextErrors).length > 0) {
                    setErrors(nextErrors);
                    return;
                  }
                  window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
                }}
              >
                <MessageSquare className="h-4 w-4 text-emerald-600" />
                <span>Open in WhatsApp</span>
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
