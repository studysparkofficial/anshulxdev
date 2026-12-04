import React from 'react';
import { motion } from 'framer-motion';
import {
  BadgeIndianRupee,
  Cpu,
  Gauge,
  Layers,
  MessageSquare,
  Smartphone,
  User,
} from 'lucide-react';
import { TRUST_POINTS } from '../data/siteData';
import type { TrustPoint } from '../types';

const ICON_MAP: Record<TrustPoint['iconName'], React.ComponentType<{ className?: string }>> = {
  BadgeIndianRupee,
  Layers,
  Smartphone,
  MessageSquare,
  Cpu,
  Gauge,
  User,
};

export const TrustSection: React.FC = () => {
  return (
    <section id="about" className="relative py-20 sm:py-24 border-t border-white/6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
              Why AnshulXDev
            </span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Built on Craft, Clarity &amp; Direct Communication
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Many agencies charge inflated retainers and pass your project to junior layers. At AnshulXDev, you work directly with the developer building your website—with honest pricing, clean engineering, and full transparency from day one.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#0b0d14] p-5">
              <p className="text-sm font-semibold text-white">Our Commitment</p>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                No hidden fees, no bloated templates, and no misleading promises—just well-engineered, mobile-first websites tailored to help your business earn trust online.
              </p>
            </div>
          </div>

          {/* Right Grid of 7 Trust Points */}
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {TRUST_POINTS.map((point, index) => {
              const Icon = ICON_MAP[point.iconName];
              return (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className={`rounded-2xl border border-white/8 bg-[#0b0d14] p-5 transition-colors hover:border-blue-500/35 ${
                    index === TRUST_POINTS.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white capitalize">{point.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
