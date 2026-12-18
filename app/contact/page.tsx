import type { Metadata } from 'next';
import { ContactCards } from '@/components/contact/ContactCards';
import { ContactMapSection } from '@/components/contact/ContactMapSection';
import { EnquiryForm } from '@/components/contact/EnquiryForm';
import { BUSINESS } from '@/config/business';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Contact ${BUSINESS.name} in ${BUSINESS.city}, ${BUSINESS.state}. Call, WhatsApp, or get directions.`,
};

export default function ContactPage() {
  return (
    <section className="container space-y-10 py-10 sm:py-14">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-electric-600">
          {BUSINESS.name} · {BUSINESS.city}
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Contact &amp; Store Location
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Call or WhatsApp us directly, send an enquiry below, or open Google
          Maps directions to visit our Singrauli store.
        </p>
      </div>

      <ContactCards />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <EnquiryForm />
        </div>
        <div className="lg:col-span-6">
          <ContactMapSection />
        </div>
      </div>
    </section>
  );
}
