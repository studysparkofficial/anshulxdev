import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/siteData';

interface ThankYouPageProps {
  customerName?: string;
  onBackHome: () => void;
}

export const ThankYouPage: React.FC<ThankYouPageProps> = ({ customerName, onBackHome }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="min-h-[75vh] flex items-center justify-center px-4 pt-28 pb-20"
    >
      <div className="max-w-xl w-full rounded-3xl border border-white/12 bg-[#0b0d14] p-8 sm:p-10 text-center shadow-2xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
          Thank You{customerName ? `, ${customerName}` : ''}!
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-300">
          Your website enquiry has been delivered to{' '}
          <strong className="text-white">{CONTACT_EMAIL}</strong>. We will review your project requirements and get back to you shortly to discuss design, features, and pricing.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 text-sm font-semibold text-white hover:from-blue-500 hover:to-indigo-500 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Homepage
          </button>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/5 px-6 text-sm font-semibold text-zinc-200 hover:bg-white/10"
          >
            <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
            Email Us Directly
          </a>
        </div>
      </div>
    </motion.section>
  );
};
