import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  Code2,
  GraduationCap,
  RefreshCw,
  ShoppingBag,
  Smartphone,
  UserCheck,
  UtensilsCrossed,
} from 'lucide-react';
import { SERVICES } from '../data/siteData';
import type { ServiceItem, WebsiteCategory } from '../types';

interface ServicesProps {
  onSelectService: (category: WebsiteCategory) => void;
}

const ICON_MAP: Record<ServiceItem['iconName'], React.ComponentType<{ className?: string }>> = {
  Building2,
  ShoppingBag,
  UserCheck,
  UtensilsCrossed,
  GraduationCap,
  Code2,
  RefreshCw,
  Smartphone,
};

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="relative py-20 sm:py-24 border-t border-white/6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
            Services
          </span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Websites Engineered for Real Business Growth
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            From high-converting landing pages to custom web applications, every project is built mobile-first with clean code and transparent pricing.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/8 bg-[#0b0d14] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-[0_16px_40px_rgba(37,99,235,0.12)]"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20 group-hover:text-blue-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-white">{service.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-zinc-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-400/80 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service.category)}
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm font-medium text-zinc-200 transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white cursor-pointer"
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="h-4 w-4 text-blue-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
