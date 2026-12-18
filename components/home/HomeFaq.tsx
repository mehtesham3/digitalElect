import { BUSINESS } from '@/config/business';

const FAQS = [
  {
    q: 'What are your store hours?',
    a: `${BUSINESS.name} is open ${BUSINESS.hours.display} (${BUSINESS.hours.timezone}).`,
  },
  {
    q: 'Do you provide on-site CCTV and networking installation?',
    a: 'Yes, we handle on-site CCTV camera and networking installation in addition to in-store laptop, PC, and printer repairs.',
  },
  {
    q: 'Why do some products say "Call for price"?',
    a: 'Hardware availability and configurations change frequently. Call or WhatsApp us for current pricing and stock.',
  },
  {
    q: 'Where are you located in Singrauli?',
    a: `We are in ${BUSINESS.city}, ${BUSINESS.state} ${BUSINESS.postalCode} (Plus Code: ${BUSINESS.plusCode}). Use the Directions link for exact navigation.`,
  },
] as const;

export function HomeFaq() {
  return (
    <section className="container py-14 sm:py-16">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-2 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-electric-600">
            Quick Answers
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-border rounded-2xl border border-border bg-white">
          {FAQS.map((item) => (
            <details key={item.q} className="group p-5 sm:p-6">
              <summary className="cursor-pointer list-none text-base font-semibold text-navy-900 marker:content-none">
                <div className="flex items-center justify-between gap-4">
                  <span>{item.q}</span>
                  <span className="text-lg font-normal text-slate-400 transition-transform group-open:rotate-45">
                    +
                  </span>
                </div>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
