import { PhoneCall, SearchCheck, Wrench } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const STEPS = [
  {
    step: '01',
    title: 'Bring or Call',
    icon: PhoneCall,
    description:
      'Visit our Singrauli store with your device, or call/WhatsApp us to share what you need.',
  },
  {
    step: '02',
    title: 'Diagnose',
    icon: SearchCheck,
    description:
      'We inspect the laptop, printer, PC, or site requirement and explain the repair or setup scope.',
  },
  {
    step: '03',
    title: 'Repair & Pick-up',
    icon: Wrench,
    description:
      'Once completed and tested, pick up your device at the store or wrap up your on-site installation.',
  },
] as const;

export function HowItWorks() {
  return (
    <section className="container py-12 sm:py-16">
      <div className="mb-10 max-w-2xl space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-electric-600">
          Simple Process
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
          How It Works
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.step} className="bg-white">
              <CardContent className="space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-electric-50 text-electric-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold text-slate-300">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
