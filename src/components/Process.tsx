import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/siteData';

export const Process: React.FC = () => {
  return (
    <section id="process" className="relative py-20 sm:py-24 border-t border-white/6 bg-[#07090e]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
            How It Works
          </span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            From Idea to Live Website in 4 Simple Steps
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            No complicated technical process. We guide you clearly at every stage so you always know what is happening next.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.stepNumber}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="relative rounded-2xl border border-white/8 bg-[#0b0d14] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/25 to-violet-600/25 border border-blue-500/30 font-mono text-sm font-bold text-blue-300">
                  {step.stepNumber}
                </span>
                {index < PROCESS_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:block h-px flex-1 ml-4 bg-gradient-to-r from-blue-500/40 to-transparent"
                  />
                )}
              </div>

              <h3 className="mt-5 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {step.description}
              </p>
              <p className="mt-4 text-xs font-medium text-blue-400/90">{step.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
