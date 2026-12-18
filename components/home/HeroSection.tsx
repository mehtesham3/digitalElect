'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Star, Wrench } from 'lucide-react';
import { useLanguage } from '@/components/i18n/LanguageContext';
import { useRequestDrawer } from '@/components/layout/RequestDrawerContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BUSINESS } from '@/config/business';

const HERO_BRAND_COUNT = 5;

export function HeroSection() {
  const { openDrawer } = useRequestDrawer();
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const heroBrands = BUSINESS.brands.slice(0, HERO_BRAND_COUNT);

  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      {/* Subtle grid and electric-blue radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-electric-600/20 blur-3xl"
      />

      <div className="container relative py-16 sm:py-24 lg:py-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
          className="max-w-3xl space-y-6"
        >
          <div className="flex flex-wrap items-center gap-2">
            {heroBrands.map((brand) => (
              <Badge
                key={brand}
                className="border border-navy-700 bg-navy-800/90 text-slate-200"
              >
                {brand}
              </Badge>
            ))}
            <Badge className="border border-navy-700 bg-navy-950/90 text-amber-300">
              <Star className="mr-1 h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {BUSINESS.rating.score} · {BUSINESS.rating.note}
            </Badge>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              {t.hero.headline}
            </h1>
            <p className="font-devanagari text-base font-medium text-electric-500 sm:text-lg">
              {BUSINESS.hindiName} · {BUSINESS.city}, {BUSINESS.stateShort}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {t.hero.subheadline}
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg" className="h-12 px-6 text-base">
              <Link href="/products">
                <span>{t.hero.ctaProducts}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => openDrawer()}
              className="h-12 border-navy-700 bg-navy-800 px-6 text-base text-white hover:bg-navy-700 hover:text-white"
            >
              <Wrench className="h-4 w-4" />
              <span>{t.hero.ctaRepair}</span>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
