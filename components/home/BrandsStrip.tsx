import { BUSINESS } from '@/config/business';

export function BrandsStrip() {
  return (
    <section className="container py-12 sm:py-14">
      <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
        <p className="mb-5 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Brands Available at {BUSINESS.name}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {BUSINESS.brands.map((brand) => (
            <span
              key={brand}
              className="rounded-lg border border-border bg-surface-muted px-4 py-2 text-sm font-semibold tracking-tight text-navy-900"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
