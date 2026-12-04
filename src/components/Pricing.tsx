import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Info, Sparkles } from 'lucide-react';
import { PRICING_TIERS } from '../data/siteData';
import type { PricingPackageId } from '../types';

interface PricingProps {
  onSelectPackage: (pkg: PricingPackageId) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPackage }) => {
  return (
    <section id="pricing" className="relative py-20 sm:py-24 border-t border-white/6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
            Transparent Pricing
          </span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Simple, Honest Packages for Every Stage
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Choose a package that matches your business needs. Every option includes responsive mobile-first design and direct communication with the developer.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 items-stretch">
          {PRICING_TIERS.map((tier, index) => {
            const isPopular = Boolean(tier.recommended);
            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-8 transition-all ${
                  isPopular
                    ? 'border-2 border-blue-500/70 bg-gradient-to-b from-blue-950/35 via-[#0c101d] to-[#0a0c13] shadow-[0_0_50px_rgba(37,99,235,0.22)] lg:-translate-y-2'
                    : 'border border-white/10 bg-[#0b0d14] hover:border-white/20'
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-3.5 py-1 text-xs font-semibold text-white shadow-lg">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {tier.badge}
                    </span>
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                      {tier.priceLabel}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {tier.description}
                  </p>

                  <div className="my-6 h-px bg-white/8" />

                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isPopular
                              ? 'bg-blue-500/20 text-blue-400'
                              : 'bg-white/8 text-zinc-300'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(tier.id)}
                  className={`mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all cursor-pointer ${
                    isPopular
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_0_28px_rgba(37,99,235,0.45)] hover:from-blue-500 hover:to-indigo-500'
                      : 'border border-white/12 bg-white/[0.05] text-white hover:bg-white/[0.1]'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Clear Transparency Note */}
        <div className="mt-8 mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#0b0d14] p-4 sm:p-5 flex items-start gap-3">
          <Info className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm leading-relaxed text-zinc-300">
            <strong className="text-white font-semibold">Important Note:</strong> Domain registration, web hosting, ongoing maintenance, and additional custom functionality outside the selected package scope may cost extra. All costs are discussed and agreed upon clearly before starting work.
          </p>
        </div>
      </div>
    </section>
  );
};
