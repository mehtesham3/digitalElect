import type { Metadata } from 'next';
import { ServicesDirectory } from '@/components/services/ServicesDirectory';
import { Card, CardContent } from '@/components/ui/card';
import { BUSINESS } from '@/config/business';

export const metadata: Metadata = {
  title: 'Services',
  description: `Laptop & printer repair, on-site CCTV & networking installation, and custom PC upgrades at ${BUSINESS.name}, ${BUSINESS.city}.`,
};

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Your Issue or Visit Store',
    description:
      'Use "Request this service" to send details via WhatsApp, call us, or bring your device directly to our Singrauli store.',
  },
  {
    step: '02',
    title: 'Inspection & Scope',
    description:
      'We inspect the laptop, printer, PC, or installation site and confirm what parts or work are required before proceeding.',
  },
  {
    step: '03',
    title: 'Service & Testing',
    description:
      'Repairs, upgrades, or on-site installations are completed and tested before handover.',
  },
] as const;

const SERVICE_FAQS = [
  {
    q: 'Do you offer on-site visits for CCTV and networking?',
    a: 'Yes. On-site CCTV and networking installation is available. Toggle "Home/office visit needed?" in the request drawer when messaging us.',
  },
  {
    q: 'Can I request a custom PC build or RAM/SSD upgrade?',
    a: 'Yes. We assemble custom CPUs and perform RAM and SSD upgrades for laptops and desktops.',
  },
  {
    q: 'How do I get a repair estimate?',
    a: 'Call or WhatsApp us with your device model and problem note, or bring the device to the store for diagnostics.',
  },
  {
    q: 'When can I drop off or pick up my device?',
    a: `Our store is open ${BUSINESS.hours.display} (${BUSINESS.hours.timezone}) in ${BUSINESS.city}, ${BUSINESS.stateShort}.`,
  },
] as const;

export default function ServicesPage() {
  return (
    <div className="space-y-14 py-10 sm:py-14">
      <section className="container space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-electric-600">
            {BUSINESS.name} · {BUSINESS.city}
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Repair, Installation &amp; Upgrade Services
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            Select any service below to pre-fill a WhatsApp request, or use the
            Request Repair button in the header.
          </p>
        </div>

        <ServicesDirectory />
      </section>

      {/* Process Section */}
      <section className="border-y border-border bg-white py-12 sm:py-16">
        <div className="container space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-electric-600">
              Service Process
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              From Request to Completion
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <Card key={item.step} className="bg-surface-muted">
                <CardContent className="space-y-2.5 p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-electric-600">
                    Step {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQ */}
      <section className="container">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="space-y-1.5 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-electric-600">
              Service FAQ
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-navy-900">
              Common Service Questions
            </h2>
          </div>

          <div className="divide-y divide-border rounded-2xl border border-border bg-white">
            {SERVICE_FAQS.map((item) => (
              <details key={item.q} className="group p-5">
                <summary className="cursor-pointer list-none text-base font-semibold text-navy-900 marker:content-none">
                  <div className="flex items-center justify-between gap-4">
                    <span>{item.q}</span>
                    <span className="text-lg font-normal text-slate-400 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </div>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
